#!/usr/bin/env bash
set -euo pipefail

export PATH="/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:$HOME/.local/bin"
REPO_DIR="/opt/prince-sh-seo/repo"
ENV_FILE="/opt/prince-sh-seo/secrets/seo.env"
LOCK_FILE="/tmp/prince-sh-seo.lock"

exec 9>"$LOCK_FILE"
if ! flock -n 9; then
  echo "Another SEO cycle is already running; exiting cleanly."
  exit 0
fi

if [ -f "$ENV_FILE" ]; then
  set -a
  # shellcheck disable=SC1090
  source "$ENV_FILE"
  set +a
fi

cd "$REPO_DIR"
git fetch origin main
git rebase origin/main

BEFORE_COUNT=$(find content/insights -maxdepth 1 -name '*.json' | wc -l | tr -d ' ')
node automation/generate_insight.mjs
AFTER_COUNT=$(find content/insights -maxdepth 1 -name '*.json' | wc -l | tr -d ' ')

if [ "$AFTER_COUNT" -le "$BEFORE_COUNT" ]; then
  echo "No new insight file written (queue may be complete). Skipping git push."
  exit 0
fi

NEW_FILE=$(git status --porcelain content/insights | awk '{print $2}' | head -n 1)
NEW_SLUG=$(basename "${NEW_FILE:-unknown}" .json)

git config user.name "Prince Jain"
git config user.email "princejain756@gmail.com"
git add content/insights content/editorial_queue.json src/data/insightsIndex.generated.ts
git commit -m "Add insight: ${NEW_SLUG}"

if git log -n 1 --format='%an|%ae|%cn|%ce|%b' | grep -iqE 'devin|claude|copilot|\[bot\]|generated with'; then
  echo "ABORTING: forbidden trailer detected in commit"
  exit 1
fi

git push origin main

LIVE_URL="https://www.prince.sh/insights/${NEW_SLUG}"
echo "Waiting 45s for Vercel build before polling ${LIVE_URL}..."
sleep 45

LIVE_OK=0
for attempt in 1 2 3 4 5 6; do
  STATUS=$(curl -s -o /dev/null -w '%{http_code}' "$LIVE_URL" || true)
  echo "Attempt ${attempt}: ${LIVE_URL} -> HTTP ${STATUS}"
  if [ "$STATUS" = "200" ]; then
    LIVE_OK=1
    break
  fi
  sleep 15
done

if [ "$LIVE_OK" != "1" ]; then
  echo "WARNING: ${LIVE_URL} did not return HTTP 200 within polling window."
  exit 1
fi

node automation/submit_indexing.mjs \
  --url "$LIVE_URL" \
  --url "https://www.prince.sh/insights" \
  --url "https://www.prince.sh/llms.txt"

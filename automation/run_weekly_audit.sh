#!/usr/bin/env bash
set -euo pipefail

export PATH="/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:$HOME/.local/bin"
REPO_DIR="/opt/prince-sh-seo/repo"
ENV_FILE="/opt/prince-sh-seo/secrets/seo.env"

if [ -f "$ENV_FILE" ]; then
  set -a
  # shellcheck disable=SC1090
  source "$ENV_FILE"
  set +a
fi

cd "$REPO_DIR"
git fetch origin main
git rebase origin/main
node automation/weekly_audit.mjs

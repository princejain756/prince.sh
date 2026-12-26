export interface McpToolMetric {
  name: string;
  bytes: number;
  tokens: number;
}

export interface McpFinding {
  rule: string;
  severity: string;
  client?: string;
  tool?: string;
  count?: number;
  tools?: string[];
  detail?: string;
}

export interface McpServerRecord {
  rank: number;
  id: string;
  name: string;
  repo: string;
  version: string;
  commit: string;
  probed_tokens: number;
  tool_count: number;
  schema_bytes: number;
  tokens_per_tool: number;
  root_oneof_bugs: number;
  outputschema_count: number;
  error_count: number;
  warn_count: number;
  finding_score: number;
  findings_len: number;
  has_err: boolean;
  has_warn: boolean;
  has_adv: boolean;
  archived: boolean;
  audited_at: string;
  top_tools: McpToolMetric[];
  findings: McpFinding[];
  notes: string;
}

export interface McpIndexTotals {
  servers: number;
  tools: number;
  schema_bytes: number;
  probed_tokens: number;
  root_oneof_bugs: number;
  sentry_tokens: number;
  linear_tokens: number;
  top2_tokens: number;
  top2_pct: number;
  top6_tokens: number;
  top6_pct: number;
  outputschema_tools: number;
  error_tools: number;
  warn_findings: number;
  clean_servers: number;
}

export interface McpIndexDataset {
  updated_at_ist: string;
  totals: McpIndexTotals;
  servers: McpServerRecord[];
}

export const MCP_INDEX_DATA: McpIndexDataset = {
  "updated_at_ist": "2026-11-29T09:38:30+05:30",
  "totals": {
    "servers": 25,
    "tools": 688,
    "schema_bytes": 1246594,
    "probed_tokens": 311658,
    "root_oneof_bugs": 0,
    "sentry_tokens": 72333,
    "linear_tokens": 60582,
    "top2_tokens": 132915,
    "top2_pct": 42.6,
    "top6_tokens": 250313,
    "top6_pct": 80.3,
    "outputschema_tools": 330,
    "error_tools": 9,
    "warn_findings": 4,
    "clean_servers": 16
  },
  "servers": [
    {
      "rank": 1,
      "id": "sentry",
      "name": "Sentry MCP",
      "repo": "getsentry/toolkit",
      "version": "@sentry/mcp-server@0.51.0",
      "commit": "713b680d4954",
      "probed_tokens": 72333,
      "tool_count": 76,
      "schema_bytes": 289330,
      "tokens_per_tool": 951.8,
      "root_oneof_bugs": 0,
      "outputschema_count": 69,
      "error_count": 0,
      "warn_count": 0,
      "finding_score": 69,
      "findings_len": 1,
      "has_err": false,
      "has_warn": false,
      "has_adv": true,
      "archived": false,
      "audited_at": "2026-11-25",
      "top_tools": [
        {
          "name": "get_issue_details",
          "bytes": 17194,
          "tokens": 4299
        },
        {
          "name": "get_alert_rule",
          "bytes": 10112,
          "tokens": 2528
        },
        {
          "name": "get_issue_activity",
          "bytes": 7851,
          "tokens": 1963
        },
        {
          "name": "update_alert_rule",
          "bytes": 7376,
          "tokens": 1844
        },
        {
          "name": "get_replay_details",
          "bytes": 6956,
          "tokens": 1739
        }
      ],
      "findings": [
        {
          "rule": "outputschema-fidelity",
          "severity": "advisory",
          "client": "claude-code 2.1.287",
          "count": 69,
          "tools": [
            "add_issue_note",
            "add_team_to_project",
            "create_alert_rule",
            "create_dsn",
            "create_metric_monitor",
            "create_monitor",
            "create_project",
            "create_team",
            "create_uptime_monitor",
            "delete_alert_rule",
            "delete_metric_monitor",
            "delete_monitor_environment",
            "delete_uptime_monitor",
            "find_alert_rules",
            "find_dashboards",
            "find_dropped_events",
            "find_dsns",
            "find_metric_monitors",
            "find_monitors",
            "find_organizations",
            "find_projects",
            "find_related_issues",
            "find_releases",
            "find_teams",
            "find_uptime_monitors",
            "get_agent_conversation_details",
            "get_alert_options",
            "get_alert_rule",
            "get_dashboard_details",
            "get_event_stacktrace",
            "get_issue_activity",
            "get_issue_breadcrumbs",
            "get_issue_details",
            "get_issue_tag_values",
            "get_issue_user_reports",
            "get_latest_base_snapshot",
            "get_metric_monitor_details",
            "get_monitor_details",
            "get_profile",
            "get_profile_details",
            "get_release_details",
            "get_replay_details",
            "get_sentry_mcp_info",
            "get_snapshot",
            "get_uptime_monitor_details",
            "link_issue",
            "onboarding_status_update",
            "remove_team_from_project",
            "render_issue_chart",
            "render_sentry_chart",
            "search_agent_conversations",
            "search_docs",
            "search_errors",
            "search_issue_events",
            "search_issues",
            "search_logs",
            "search_metrics",
            "search_profiles",
            "search_replays",
            "search_traces",
            "submit_feedback_to_sentry_team",
            "unlink_issue",
            "update_alert_rule",
            "update_dsn",
            "update_issue",
            "update_metric_monitor",
            "update_project",
            "update_uptime_monitor",
            "whoami"
          ],
          "detail": "69 of 76 tools declare outputSchema (150,839 combined bytes, 52.1% of server schema); ensure structuredContent is always returned alongside text."
        }
      ],
      "notes": "Probed @sentry/mcp-server@0.51.0 (`mcp` subcommand over stdio with dummy SENTRY_ACCESS_TOKEN): 76 tools, 289,330 schema bytes, 72,333 tokens (largest server audited to date). Zero root combinators. Nested combinators in 69 tools (159 hits). 69 tools declare outputSchema totaling 150,839 bytes (52.13% of entire schema), led by get_issue_details (17,194 B / 4,299 tok). canimcp 0.1.0 corpus 2026.10.16: 0 errors, 0 warnings, 69 outputschema-fidelity advisories."
    },
    {
      "rank": 2,
      "id": "linear",
      "name": "Linear MCP",
      "repo": "tacticlaunch/mcp-linear",
      "version": "@tacticlaunch/mcp-linear@1.4.6",
      "commit": "2f1d1803e3df",
      "probed_tokens": 60582,
      "tool_count": 198,
      "schema_bytes": 242328,
      "tokens_per_tool": 306.0,
      "root_oneof_bugs": 0,
      "outputschema_count": 198,
      "error_count": 0,
      "warn_count": 0,
      "finding_score": 198,
      "findings_len": 1,
      "has_err": false,
      "has_warn": false,
      "has_adv": true,
      "archived": false,
      "audited_at": "2026-11-27",
      "top_tools": [
        {
          "name": "linear_searchIssues",
          "bytes": 6955,
          "tokens": 1739
        },
        {
          "name": "linear_updateDocument",
          "bytes": 3552,
          "tokens": 888
        },
        {
          "name": "linear_createManagedOAuthApplication",
          "bytes": 3234,
          "tokens": 809
        },
        {
          "name": "linear_createDocument",
          "bytes": 3014,
          "tokens": 754
        },
        {
          "name": "linear_updateManagedOAuthApplication",
          "bytes": 2871,
          "tokens": 718
        }
      ],
      "findings": [
        {
          "rule": "outputschema-fidelity",
          "severity": "advisory",
          "client": "claude-code 2.1.287",
          "count": 198,
          "tools": [
            "linear_getViewer",
            "linear_getOrganization",
            "linear_getUsers",
            "linear_getLabels",
            "linear_getTeams",
            "linear_getWorkflowStates",
            "linear_createWorkflowState",
            "linear_updateWorkflowState",
            "linear_updateTeam",
            "linear_getTeamMemberships",
            "linear_createTeam",
            "linear_archiveTeam",
            "linear_addUserToTeam",
            "linear_removeUserFromTeam",
            "linear_updateTeamMembership",
            "linear_getTeamLabels",
            "linear_createTeamLabel",
            "linear_getProjects",
            "linear_getProjectById",
            "linear_createProject",
            "linear_updateProject",
            "linear_createProjectUpdate",
            "linear_updateProjectUpdate",
            "linear_getProjectUpdateById",
            "linear_getProjectUpdates",
            "linear_archiveProjectUpdate",
            "linear_unarchiveProjectUpdate",
            "linear_deleteProjectUpdate",
            "linear_archiveProject",
            "linear_addIssueToProject",
            "linear_removeIssueFromProject",
            "linear_getProjectIssues",
            "linear_getProjectMembers",
            "linear_addProjectMember",
            "linear_removeProjectMember",
            "linear_getRoadmaps",
            "linear_getRoadmapById",
            "linear_createRoadmap",
            "linear_updateRoadmap",
            "linear_archiveRoadmap",
            "linear_getReleasePipelines",
            "linear_getReleasePipelineById",
            "linear_createReleasePipeline",
            "linear_updateReleasePipeline",
            "linear_archiveReleasePipeline",
            "linear_unarchiveReleasePipeline",
            "linear_deleteReleasePipeline",
            "linear_getReleases",
            "linear_getReleaseById",
            "linear_searchReleases",
            "linear_getReleaseStages",
            "linear_createReleaseStage",
            "linear_updateReleaseStage",
            "linear_archiveReleaseStage",
            "linear_unarchiveReleaseStage",
            "linear_getReleaseNotes",
            "linear_getReleaseNoteById",
            "linear_createRelease",
            "linear_updateRelease",
            "linear_completeRelease",
            "linear_archiveRelease",
            "linear_unarchiveRelease",
            "linear_addIssueToRelease",
            "linear_removeIssueFromRelease",
            "linear_createReleaseNote",
            "linear_updateReleaseNote",
            "linear_deleteReleaseNote",
            "linear_getMilestones",
            "linear_getMilestoneById",
            "linear_createMilestone",
            "linear_updateMilestone",
            "linear_archiveMilestone",
            "linear_getDocuments",
            "linear_getDocumentById",
            "linear_getProjectDocuments",
            "linear_getInitiativeDocuments",
            "linear_getTeamDocuments",
            "linear_getIssueDocuments",
            "linear_getReleaseDocuments",
            "linear_getCycleDocuments",
            "linear_getTeamResources",
            "linear_searchDocuments",
            "linear_getDocumentContentHistory",
            "linear_createDocument",
            "linear_updateDocument",
            "linear_archiveDocument",
            "linear_unarchiveDocument",
            "linear_getRateLimitStatus",
            "linear_getServerStatus",
            "linear_generateOAuthApplicationSetup",
            "linear_generateOAuthAuthorizationUrl",
            "linear_createOAuthClientCredentialsToken",
            "linear_getManagedOAuthApplications",
            "linear_getManagedOAuthApplicationById",
            "linear_createManagedOAuthApplication",
            "linear_updateManagedOAuthApplication",
            "linear_archiveManagedOAuthApplication",
            "linear_rotateManagedOAuthApplicationSecret",
            "linear_rotateManagedOAuthApplicationWebhookSecret",
            "linear_getWebhookById",
            "linear_getWebhooks",
            "linear_createWebhook",
            "linear_updateWebhook",
            "linear_rotateWebhookSecret",
            "linear_deleteWebhook",
            "linear_getAttachments",
            "linear_addAttachment",
            "linear_getNotifications",
            "linear_markNotificationAsRead",
            "linear_getSubscriptions",
            "linear_markAllNotificationsAsRead",
            "linear_getUnreadNotificationCount",
            "linear_getAuthenticationSessions",
            "linear_logoutSession",
            "linear_logoutOtherSessions",
            "linear_logoutAllSessions",
            "linear_getOrganizationAuditEvents",
            "linear_getUserAuditEvents",
            "linear_getIntegrations",
            "linear_getSavedViews",
            "linear_createSavedView",
            "linear_updateSavedView",
            "linear_deleteSavedView",
            "linear_getFavoriteViews",
            "linear_addToFavorites",
            "linear_removeFromFavorites",
            "linear_getCycles",
            "linear_getCycleById",
            "linear_createCycle",
            "linear_updateCycle",
            "linear_completeCycle",
            "linear_getCycleStats",
            "linear_getActiveCycle",
            "linear_getCycleIssues",
            "linear_addIssueToCycle",
            "linear_removeIssueFromCycle",
            "linear_getInitiatives",
            "linear_getInitiativeById",
            "linear_createInitiative",
            "linear_updateInitiative",
            "linear_archiveInitiative",
            "linear_unarchiveInitiative",
            "linear_deleteInitiative",
            "linear_getInitiativeProjects",
            "linear_getInitiativeUpdateById",
            "linear_getInitiativeUpdates",
            "linear_createInitiativeUpdate",
            "linear_updateInitiativeUpdate",
            "linear_archiveInitiativeUpdate",
            "linear_unarchiveInitiativeUpdate",
            "linear_addProjectToInitiative",
            "linear_removeProjectFromInitiative",
            "linear_getCustomers",
            "linear_getCustomerById",
            "linear_createCustomer",
            "linear_updateCustomer",
            "linear_deleteCustomer",
            "linear_getCustomerNeeds",
            "linear_getCustomerNeedById",
            "linear_createCustomerNeed",
            "linear_createCustomerNeedFromAttachment",
            "linear_updateCustomerNeed",
            "linear_archiveCustomerNeed",
            "linear_unarchiveCustomerNeed",
            "linear_deleteCustomerNeed",
            "linear_getCustomerStatuses",
            "linear_getCustomerTiers",
            "linear_getIssues",
            "linear_getIssueById",
            "linear_getCustomFields",
            "linear_getIssueCustomFields",
            "linear_searchIssues",
            "linear_createIssue",
            "linear_updateIssue",
            "linear_updateIssueCustomField",
            "linear_createComment",
            "linear_updateComment",
            "linear_deleteComment",
            "linear_addIssueLabel",
            "linear_removeIssueLabel",
            "linear_getIssueTemplates",
            "linear_getIssueTemplateById",
            "linear_createIssueTemplate",
            "linear_updateIssueTemplate",
            "linear_createIssueFromTemplate",
            "linear_getTeamTemplates",
            "linear_archiveTemplate",
            "linear_assignIssue",
            "linear_subscribeToIssue",
            "linear_convertIssueToSubtask",
            "linear_createIssueRelation",
            "linear_deleteIssueRelation",
            "linear_archiveIssue",
            "linear_setIssuePriority",
            "linear_transferIssue",
            "linear_duplicateIssue",
            "linear_getIssueHistory",
            "linear_getComments"
          ],
          "detail": "All 198 tools declare outputSchema (115,763 combined bytes, 47.8% of server schema); ensure structuredContent is always returned alongside text."
        }
      ],
      "notes": "Probed @tacticlaunch/mcp-linear@1.4.6 over stdio with dummy LINEAR_API_TOKEN: 198 tools (highest tool count audited to date), 242,328 schema bytes, 60,582 tokens (2nd-largest footprint after Sentry). Zero root combinators; 1 nested combinator in linear_updateIssueCustomField. All 198 tools declare outputSchema totaling 115,763 bytes (47.77% of entire schema). canimcp 0.1.0 corpus 2026.10.16: 0 errors, 0 warnings, 198 outputschema-fidelity advisories."
    },
    {
      "rank": 3,
      "id": "firecrawl",
      "name": "Firecrawl MCP",
      "repo": "firecrawl/firecrawl-mcp-server",
      "version": "firecrawl-mcp@3.41.0",
      "commit": "d9076158ddb9",
      "probed_tokens": 35416,
      "tool_count": 34,
      "schema_bytes": 141662,
      "tokens_per_tool": 1041.6,
      "root_oneof_bugs": 0,
      "outputschema_count": 34,
      "error_count": 0,
      "warn_count": 1,
      "finding_score": 134,
      "findings_len": 2,
      "has_err": false,
      "has_warn": true,
      "has_adv": true,
      "archived": false,
      "audited_at": "2026-11-24",
      "top_tools": [
        {
          "name": "firecrawl_search",
          "bytes": 10341,
          "tokens": 2586
        },
        {
          "name": "jobs_search",
          "bytes": 10181,
          "tokens": 2546
        },
        {
          "name": "firecrawl_research_lookup_protein",
          "bytes": 9145,
          "tokens": 2287
        },
        {
          "name": "people_company_enrich",
          "bytes": 8487,
          "tokens": 2122
        },
        {
          "name": "firecrawl_scrape",
          "bytes": 8317,
          "tokens": 2080
        }
      ],
      "findings": [
        {
          "rule": "enum-in-composition",
          "severity": "warn",
          "client": "codex 0.162.0",
          "tool": "firecrawl_search",
          "detail": "enum inside anyOf/oneOf, 6.6 KB schema"
        },
        {
          "rule": "outputschema-fidelity",
          "severity": "advisory",
          "client": "claude-code 2.1.287",
          "count": 34,
          "tools": [
            "alexandria_library_read",
            "alexandria_library_search",
            "firecrawl_agent",
            "firecrawl_agent_status",
            "firecrawl_check_crawl_status",
            "firecrawl_crawl",
            "firecrawl_credit_usage",
            "firecrawl_developer_search",
            "firecrawl_feedback",
            "firecrawl_gov_search",
            "firecrawl_interact",
            "firecrawl_interact_stop",
            "firecrawl_map",
            "firecrawl_monitor_check",
            "firecrawl_monitor_checks",
            "firecrawl_monitor_create",
            "firecrawl_monitor_delete",
            "firecrawl_monitor_get",
            "firecrawl_monitor_list",
            "firecrawl_monitor_run",
            "firecrawl_monitor_update",
            "firecrawl_parse",
            "firecrawl_research_inspect_paper",
            "firecrawl_research_lookup_protein",
            "firecrawl_research_read_paper",
            "firecrawl_research_related_papers",
            "firecrawl_research_search_papers",
            "firecrawl_save_skill",
            "firecrawl_scrape",
            "firecrawl_search",
            "firecrawl_search_feedback",
            "jobs_search",
            "people_company_enrich",
            "people_company_search"
          ],
          "detail": "34 tools declare outputSchema (56,077 combined bytes); ensure structuredContent is always returned alongside text."
        }
      ],
      "notes": "Probed firecrawl-mcp@3.41.0 (serverInfo firecrawl-fastmcp) over stdio with dummy FIRECRAWL_API_KEY (34 tools, 141,662 schema bytes, 35,416 tokens). Zero root combinators. Nested anyOf in 2 tools (firecrawl_search sources.items; people_company_enrich people.items and companies.items). All 34 tools declare outputSchema totaling 56,077 bytes (39.6% of schema). canimcp 0.1.0 corpus 2026.10.16: 0 errors, 1 enum-in-composition warning (firecrawl_search, 6.6 KB, codex 0.162.0), 34 outputschema-fidelity advisories."
    },
    {
      "rank": 4,
      "id": "github",
      "name": "GitHub MCP",
      "repo": "github/github-mcp-server",
      "version": "vcs-9a72d8d38fec18c207cd924b33aa0eb3e186252c",
      "commit": "9a72d8d38fec",
      "probed_tokens": 31697,
      "tool_count": 46,
      "schema_bytes": 126788,
      "tokens_per_tool": 689.1,
      "root_oneof_bugs": 0,
      "outputschema_count": 0,
      "error_count": 0,
      "warn_count": 0,
      "finding_score": 0,
      "findings_len": 0,
      "has_err": false,
      "has_warn": false,
      "has_adv": false,
      "archived": false,
      "audited_at": "2026-11-22",
      "top_tools": [
        {
          "name": "issue_write",
          "bytes": 5768,
          "tokens": 1442
        },
        {
          "name": "pull_request_read",
          "bytes": 4518,
          "tokens": 1130
        },
        {
          "name": "list_issues",
          "bytes": 4350,
          "tokens": 1088
        },
        {
          "name": "pull_request_review_write",
          "bytes": 4346,
          "tokens": 1087
        },
        {
          "name": "search_issues",
          "bytes": 3961,
          "tokens": 991
        }
      ],
      "findings": [],
      "notes": "Default stdio startup (46 tools, 126,788 schema bytes, 31,697 tokens). With (flag) toolsets=all enabled: 94 tools, 271,637 schema bytes, 67,910 tokens (projects_write 2,090 tok, custom_properties_write 1,541 tok). Nested oneOf/anyOf in issue_write (default) plus custom_properties_write and projects_write (toolsets=all flag). canimcp 0.1.0 corpus 2026.10.16: CLEAN (0 static findings)."
    },
    {
      "rank": 5,
      "id": "brave-search",
      "name": "Brave Search MCP",
      "repo": "brave/brave-search-mcp-server",
      "version": "@brave/brave-search-mcp-server@2.2.0",
      "commit": "78f32e1d5522",
      "probed_tokens": 31231,
      "tool_count": 9,
      "schema_bytes": 124923,
      "tokens_per_tool": 3470.1,
      "root_oneof_bugs": 0,
      "outputschema_count": 3,
      "error_count": 0,
      "warn_count": 1,
      "finding_score": 103,
      "findings_len": 2,
      "has_err": false,
      "has_warn": true,
      "has_adv": true,
      "archived": false,
      "audited_at": "2026-11-24",
      "top_tools": [
        {
          "name": "brave_place_search",
          "bytes": 86181,
          "tokens": 21546
        },
        {
          "name": "brave_llm_context",
          "bytes": 11042,
          "tokens": 2761
        },
        {
          "name": "brave_local_search",
          "bytes": 5543,
          "tokens": 1386
        },
        {
          "name": "brave_web_search",
          "bytes": 5424,
          "tokens": 1356
        },
        {
          "name": "brave_answers",
          "bytes": 4463,
          "tokens": 1116
        }
      ],
      "findings": [
        {
          "rule": "enum-in-composition",
          "severity": "warn",
          "client": "codex 0.162.0",
          "tool": "brave_llm_context",
          "detail": "enum inside anyOf/oneOf, 6.0 KB schema"
        },
        {
          "rule": "outputschema-fidelity",
          "severity": "advisory",
          "client": "claude-code 2.1.287",
          "count": 3,
          "tools": [
            "brave_image_search",
            "brave_llm_context",
            "brave_place_search"
          ],
          "detail": "3 tools declare outputSchema (85,091 combined bytes); ensure structuredContent is always returned alongside text."
        }
      ],
      "notes": "Probed @brave/brave-search-mcp-server@2.2.0 over stdio with dummy BRAVE_API_KEY (9 tools, 124,923 schema bytes, 31,231 tokens). Zero root combinators. Nested anyOf in 6 tools (14 hits across freshness, goggles, units, safesearch). 3 tools declare outputSchema totaling 85,091 bytes (68.1% of entire server), dominated by brave_place_search at 86,181 bytes (21,546 tokens) alone. canimcp 0.1.0 corpus 2026.10.16: 0 errors, 1 enum-in-composition warning (brave_llm_context, 6.0 KB, codex 0.162.0), 3 outputschema-fidelity advisories."
    },
    {
      "rank": 6,
      "id": "notion",
      "name": "Notion MCP",
      "repo": "makenotion/notion-mcp-server",
      "version": "@notionhq/notion-mcp-server@2.6.1",
      "commit": "cf16e5c20bfb",
      "probed_tokens": 19054,
      "tool_count": 24,
      "schema_bytes": 76215,
      "tokens_per_tool": 793.9,
      "root_oneof_bugs": 0,
      "outputschema_count": 0,
      "error_count": 0,
      "warn_count": 2,
      "finding_score": 200,
      "findings_len": 2,
      "has_err": false,
      "has_warn": true,
      "has_adv": false,
      "archived": false,
      "audited_at": "2026-11-24",
      "top_tools": [
        {
          "name": "API-update-page-markdown",
          "bytes": 5862,
          "tokens": 1466
        },
        {
          "name": "API-post-search",
          "bytes": 4805,
          "tokens": 1202
        },
        {
          "name": "API-patch-page",
          "bytes": 3892,
          "tokens": 973
        },
        {
          "name": "API-post-page",
          "bytes": 3566,
          "tokens": 892
        },
        {
          "name": "API-query-data-source",
          "bytes": 3317,
          "tokens": 830
        }
      ],
      "findings": [
        {
          "rule": "enum-in-composition",
          "severity": "warn",
          "client": "codex 0.162.0",
          "tool": "API-post-search",
          "detail": "enum inside anyOf/oneOf, 5.7 KB schema"
        },
        {
          "rule": "enum-in-composition",
          "severity": "warn",
          "client": "codex 0.162.0",
          "tool": "API-update-page-markdown",
          "detail": "enum inside anyOf/oneOf, 6.5 KB schema"
        }
      ],
      "notes": "Probed @notionhq/notion-mcp-server@2.6.1 over stdio with dummy NOTION_TOKEN (24 tools, 76,215 schema bytes, 19,054 tokens). Zero root combinators, zero outputSchemas. Every single one of the 24 tools carries nested $defs (parentRequest oneOf, movePageParentRequest oneOf, blockObjectRequest anyOf) plus per-tool property anyOfs. canimcp 0.1.0 corpus 2026.10.16: 0 errors, 2 enum-in-composition warnings (codex 0.162.0) on API-post-search (5.7 KB) and API-update-page-markdown (6.5 KB)."
    },
    {
      "rank": 7,
      "id": "neon",
      "name": "Neon MCP",
      "repo": "neondatabase/mcp-server-neon",
      "version": "@neondatabase/mcp-server-neon@0.6.5",
      "commit": "347fad1e785d",
      "probed_tokens": 9710,
      "tool_count": 23,
      "schema_bytes": 38837,
      "tokens_per_tool": 422.2,
      "root_oneof_bugs": 0,
      "outputschema_count": 0,
      "error_count": 0,
      "warn_count": 0,
      "finding_score": 0,
      "findings_len": 0,
      "has_err": false,
      "has_warn": false,
      "has_adv": false,
      "archived": false,
      "audited_at": "2026-11-28",
      "top_tools": [
        {
          "name": "prepare_query_tuning",
          "bytes": 7522,
          "tokens": 1881
        },
        {
          "name": "provision_neon_auth",
          "bytes": 7140,
          "tokens": 1785
        },
        {
          "name": "prepare_database_migration",
          "bytes": 5734,
          "tokens": 1434
        },
        {
          "name": "complete_query_tuning",
          "bytes": 3469,
          "tokens": 868
        },
        {
          "name": "list_slow_queries",
          "bytes": 1397,
          "tokens": 350
        }
      ],
      "findings": [],
      "notes": "Probed @neondatabase/mcp-server-neon@0.6.5 via createMcpServer + startStdio (23 tools, 38,837 schema bytes, 9,710 tokens; CLI entrypoint calls neonClient.getAuthDetails() before starting stdio). Zero root or nested combinators, zero outputSchema. canimcp 0.1.0 corpus 2026.10.16: CLEAN (0 static findings). Package deprecated on npm in favor of remote mcp.neon.tech."
    },
    {
      "rank": 8,
      "id": "supabase",
      "name": "Supabase MCP",
      "repo": "supabase/mcp",
      "version": "@supabase/mcp-server-supabase@0.19.0",
      "commit": "efe189fe02eb",
      "probed_tokens": 8583,
      "tool_count": 36,
      "schema_bytes": 34330,
      "tokens_per_tool": 238.4,
      "root_oneof_bugs": 0,
      "outputschema_count": 0,
      "error_count": 0,
      "warn_count": 0,
      "finding_score": 0,
      "findings_len": 0,
      "has_err": false,
      "has_warn": false,
      "has_adv": false,
      "archived": false,
      "audited_at": "2026-11-23",
      "top_tools": [
        {
          "name": "create_notebook",
          "bytes": 4537,
          "tokens": 1135
        },
        {
          "name": "query_logs",
          "bytes": 2792,
          "tokens": 698
        },
        {
          "name": "run_notebook",
          "bytes": 2529,
          "tokens": 633
        },
        {
          "name": "search_docs",
          "bytes": 2404,
          "tokens": 601
        },
        {
          "name": "deploy_edge_function",
          "bytes": 1906,
          "tokens": 477
        }
      ],
      "findings": [],
      "notes": "Probed @supabase/mcp-server-supabase@0.19.0 over stdio (36 tools, 34,330 schema bytes, 8,583 tokens). Zero root combinators. Nested combinators in 3 tools: create_notebook (2 nested oneOf blocks on cells.items and time_range), submit_feedback (anyOf on project_id), delete_feedback (anyOf on project_id). canimcp 0.1.0 corpus 2026.10.16: CLEAN (0 static findings)."
    },
    {
      "rank": 9,
      "id": "chrome-devtools",
      "name": "Chrome DevTools MCP",
      "repo": "ChromeDevTools/chrome-devtools-mcp",
      "version": "chrome-devtools-mcp@1.13.0",
      "commit": "ab911a6dd71e",
      "probed_tokens": 8076,
      "tool_count": 33,
      "schema_bytes": 32302,
      "tokens_per_tool": 244.7,
      "root_oneof_bugs": 0,
      "outputschema_count": 0,
      "error_count": 0,
      "warn_count": 0,
      "finding_score": 0,
      "findings_len": 0,
      "has_err": false,
      "has_warn": false,
      "has_adv": false,
      "archived": false,
      "audited_at": "2026-11-22",
      "top_tools": [
        {
          "name": "emulate",
          "bytes": 2482,
          "tokens": 621
        },
        {
          "name": "set_logpoints",
          "bytes": 2196,
          "tokens": 549
        },
        {
          "name": "evaluate_script",
          "bytes": 2108,
          "tokens": 527
        },
        {
          "name": "list_console_messages",
          "bytes": 1593,
          "tokens": 399
        },
        {
          "name": "get_css_styles",
          "bytes": 1411,
          "tokens": 353
        }
      ],
      "findings": [],
      "notes": "Probed chrome-devtools-mcp@1.13.0 over stdio (33 tools, 32,302 schema bytes, 8,076 tokens). Zero root or nested oneOf/anyOf/allOf combinators. canimcp 0.1.0 corpus 2026.10.16: CLEAN (0 static findings)."
    },
    {
      "rank": 10,
      "id": "cloudflare",
      "name": "Cloudflare MCP",
      "repo": "cloudflare/mcp-server-cloudflare",
      "version": "@cloudflare/mcp-server-cloudflare@0.2.0 (serverInfo cloudflare@1.0.0)",
      "commit": "d4b871f6a3ab",
      "probed_tokens": 7838,
      "tool_count": 89,
      "schema_bytes": 31349,
      "tokens_per_tool": 88.1,
      "root_oneof_bugs": 0,
      "outputschema_count": 0,
      "error_count": 0,
      "warn_count": 0,
      "finding_score": 0,
      "findings_len": 0,
      "has_err": false,
      "has_warn": false,
      "has_adv": false,
      "archived": false,
      "audited_at": "2026-11-27",
      "top_tools": [
        {
          "name": "worker_put",
          "bytes": 3418,
          "tokens": 855
        },
        {
          "name": "worker_deploy",
          "bytes": 2272,
          "tokens": 568
        },
        {
          "name": "workers_analytics_search",
          "bytes": 716,
          "tokens": 179
        },
        {
          "name": "queue_update_visibility",
          "bytes": 538,
          "tokens": 135
        },
        {
          "name": "service_binding_update",
          "bytes": 533,
          "tokens": 134
        }
      ],
      "findings": [],
      "notes": "Probed @cloudflare/mcp-server-cloudflare@0.2.0 (`run` subcommand over stdio with dummy CLOUDFLARE_API_TOKEN and account ID): 89 tools, 31,349 schema bytes, 7,838 tokens. Zero root or nested oneOf/anyOf/allOf combinators, zero outputSchema. canimcp 0.1.0 corpus 2026.10.16: CLEAN (0 static findings)."
    },
    {
      "rank": 11,
      "id": "stripe",
      "name": "Stripe Agent Toolkit / MCP",
      "repo": "stripe/ai",
      "version": "@stripe/agent-toolkit@0.7.12 (serverInfo Stripe@0.4.0; v0.9.1 / @stripe/mcp@0.3.4 proxy mcp.stripe.com)",
      "commit": "a3196df99255",
      "probed_tokens": 5403,
      "tool_count": 22,
      "schema_bytes": 21612,
      "tokens_per_tool": 245.6,
      "root_oneof_bugs": 0,
      "outputschema_count": 0,
      "error_count": 0,
      "warn_count": 0,
      "finding_score": 0,
      "findings_len": 0,
      "has_err": false,
      "has_warn": false,
      "has_adv": false,
      "archived": false,
      "audited_at": "2026-11-29",
      "top_tools": [
        {
          "name": "create_coupon",
          "bytes": 2079,
          "tokens": 520
        },
        {
          "name": "update_subscription",
          "bytes": 2055,
          "tokens": 514
        },
        {
          "name": "update_dispute",
          "bytes": 1975,
          "tokens": 494
        },
        {
          "name": "list_subscriptions",
          "bytes": 1238,
          "tokens": 310
        },
        {
          "name": "list_disputes",
          "bytes": 1106,
          "tokens": 277
        }
      ],
      "findings": [],
      "notes": "Stripe deprecated local stdio schemas in @stripe/agent-toolkit@0.9.0+ and @stripe/mcp@0.3.4 to proxy remote https://mcp.stripe.com (which returns HTTP 401 Bearer OAuth challenge without a live Stripe secret/OAuth token). Probed the final standalone local stdio toolset in @stripe/agent-toolkit@0.7.12 (tag ai-packages-final, commit a3196df9925589ec7dd96c90692d13ea1c453cae, all 13 action domains enabled with dummy key): 22 tools, 21,612 schema bytes, 5,403 tokens. Zero root or nested oneOf/anyOf/allOf combinators, zero outputSchema. canimcp 0.1.0 corpus 2026.10.16: CLEAN (0 static findings)."
    },
    {
      "rank": 12,
      "id": "playwright",
      "name": "Playwright MCP",
      "repo": "microsoft/playwright-mcp",
      "version": "@playwright/mcp@0.0.86 (serverInfo 1.66.0-alpha-2026-11-18)",
      "commit": "2337aff0213d",
      "probed_tokens": 5300,
      "tool_count": 25,
      "schema_bytes": 21199,
      "tokens_per_tool": 212.0,
      "root_oneof_bugs": 0,
      "outputschema_count": 0,
      "error_count": 0,
      "warn_count": 0,
      "finding_score": 0,
      "findings_len": 0,
      "has_err": false,
      "has_warn": false,
      "has_adv": false,
      "archived": false,
      "audited_at": "2026-11-22",
      "top_tools": [
        {
          "name": "browser_take_screenshot",
          "bytes": 1746,
          "tokens": 437
        },
        {
          "name": "browser_find",
          "bytes": 1345,
          "tokens": 337
        },
        {
          "name": "browser_emulate_media",
          "bytes": 1197,
          "tokens": 300
        },
        {
          "name": "browser_fill_form",
          "bytes": 1154,
          "tokens": 289
        },
        {
          "name": "browser_network_requests",
          "bytes": 1087,
          "tokens": 272
        }
      ],
      "findings": [],
      "notes": "Probed @playwright/mcp@0.0.86 over stdio (25 tools, 21,199 schema bytes, 5,300 tokens). Nested anyOf present in browser_emulate_media. canimcp 0.1.0 corpus 2026.10.16: CLEAN (0 static findings)."
    },
    {
      "rank": 13,
      "id": "filesystem",
      "name": "Filesystem Reference MCP",
      "repo": "modelcontextprotocol/servers",
      "version": "@modelcontextprotocol/server-filesystem@2.4.0",
      "commit": "c799c8552b0f",
      "probed_tokens": 4843,
      "tool_count": 16,
      "schema_bytes": 19369,
      "tokens_per_tool": 302.7,
      "root_oneof_bugs": 0,
      "outputschema_count": 16,
      "error_count": 0,
      "warn_count": 0,
      "finding_score": 16,
      "findings_len": 1,
      "has_err": false,
      "has_warn": false,
      "has_adv": true,
      "archived": false,
      "audited_at": "2026-11-23",
      "top_tools": [
        {
          "name": "edit_file",
          "bytes": 1827,
          "tokens": 457
        },
        {
          "name": "directory_tree",
          "bytes": 1792,
          "tokens": 448
        },
        {
          "name": "search_files",
          "bytes": 1728,
          "tokens": 432
        },
        {
          "name": "read_media_file",
          "bytes": 1439,
          "tokens": 360
        },
        {
          "name": "read_text_file",
          "bytes": 1372,
          "tokens": 343
        }
      ],
      "findings": [
        {
          "rule": "outputschema-fidelity",
          "severity": "advisory",
          "client": "claude-code 2.1.287",
          "count": 16,
          "detail": "All 16 tools declare outputSchema (3,471 combined bytes); ensure structuredContent is always returned alongside text."
        }
      ],
      "notes": "Probed @modelcontextprotocol/server-filesystem@2.4.0 over stdio (16 tools, 19,369 schema bytes, 4,843 tokens). Zero root or nested oneOf/anyOf/allOf combinators. canimcp 0.1.0 corpus 2026.10.16: 0 errors, 0 warnings, 16 outputschema-fidelity advisories (all 16 tools declare outputSchema)."
    },
    {
      "rank": 14,
      "id": "memory",
      "name": "Memory Reference MCP",
      "repo": "modelcontextprotocol/servers",
      "version": "@modelcontextprotocol/server-memory@2.2.1",
      "commit": "c799c8552b0f",
      "probed_tokens": 3734,
      "tool_count": 9,
      "schema_bytes": 14934,
      "tokens_per_tool": 414.9,
      "root_oneof_bugs": 0,
      "outputschema_count": 9,
      "error_count": 0,
      "warn_count": 0,
      "finding_score": 9,
      "findings_len": 1,
      "has_err": false,
      "has_warn": false,
      "has_adv": true,
      "archived": false,
      "audited_at": "2026-11-23",
      "top_tools": [
        {
          "name": "search_nodes",
          "bytes": 2613,
          "tokens": 654
        },
        {
          "name": "open_nodes",
          "bytes": 2332,
          "tokens": 583
        },
        {
          "name": "read_graph",
          "bytes": 2331,
          "tokens": 583
        },
        {
          "name": "create_entities",
          "bytes": 1685,
          "tokens": 422
        },
        {
          "name": "create_relations",
          "bytes": 1450,
          "tokens": 363
        }
      ],
      "findings": [
        {
          "rule": "outputschema-fidelity",
          "severity": "advisory",
          "client": "claude-code 2.1.287",
          "count": 9,
          "detail": "All 9 tools declare outputSchema (5,961 combined bytes, ~39.9% of total schema footprint); ensure structuredContent is always returned alongside text."
        }
      ],
      "notes": "Probed @modelcontextprotocol/server-memory@2.2.1 over stdio (9 tools, 14,934 schema bytes, 3,734 tokens). Zero root or nested oneOf/anyOf/allOf combinators. canimcp 0.1.0 corpus 2026.10.16: 0 errors, 0 warnings, 9 outputschema-fidelity advisories (outputSchema accounts for 5,961 bytes across the 9 tools)."
    },
    {
      "rank": 15,
      "id": "vercel",
      "name": "Vercel MCP",
      "repo": "vercel/next-devtools-mcp",
      "version": "next-devtools-mcp@0.4.2",
      "commit": "1b212fcfcdcb",
      "probed_tokens": 1744,
      "tool_count": 4,
      "schema_bytes": 6975,
      "tokens_per_tool": 436.0,
      "root_oneof_bugs": 0,
      "outputschema_count": 0,
      "error_count": 0,
      "warn_count": 0,
      "finding_score": 0,
      "findings_len": 0,
      "has_err": false,
      "has_warn": false,
      "has_adv": false,
      "archived": false,
      "audited_at": "2026-11-29",
      "top_tools": [
        {
          "name": "nextjs_index",
          "bytes": 2989,
          "tokens": 748
        },
        {
          "name": "nextjs_call",
          "bytes": 1954,
          "tokens": 489
        },
        {
          "name": "nextjs_docs",
          "bytes": 1128,
          "tokens": 282
        },
        {
          "name": "browser_eval",
          "bytes": 899,
          "tokens": 225
        }
      ],
      "findings": [],
      "notes": "Hosted https://mcp.vercel.com requires OAuth Bearer auth (HTTP 401 WWW-Authenticate Bearer resource_metadata). Probed Vercel's official open-source stdio MCP server next-devtools-mcp@0.4.2 over stdio: 4 tools, 6,975 schema bytes, 1,744 tokens (dominated by nextjs_index long prompt instructions at 2,989 bytes / 748 tokens). Zero root or nested oneOf/anyOf/allOf combinators, zero outputSchema. canimcp 0.1.0 corpus 2026.10.16: CLEAN (0 static findings)."
    },
    {
      "rank": 16,
      "id": "context7",
      "name": "Context7 MCP",
      "repo": "upstash/context7",
      "version": "@upstash/context7-mcp@4.7.3",
      "commit": "b1e3611e32a8",
      "probed_tokens": 1306,
      "tool_count": 2,
      "schema_bytes": 5221,
      "tokens_per_tool": 653.0,
      "root_oneof_bugs": 0,
      "outputschema_count": 0,
      "error_count": 0,
      "warn_count": 0,
      "finding_score": 0,
      "findings_len": 0,
      "has_err": false,
      "has_warn": false,
      "has_adv": false,
      "archived": false,
      "audited_at": "2026-11-23",
      "top_tools": [
        {
          "name": "resolve-library-id",
          "bytes": 3038,
          "tokens": 760
        },
        {
          "name": "query-docs",
          "bytes": 2180,
          "tokens": 545
        }
      ],
      "findings": [],
      "notes": "Probed @upstash/context7-mcp@4.7.3 over stdio (2 tools, 5,221 schema bytes, 1,306 tokens). Zero root or nested oneOf/anyOf/allOf combinators. canimcp 0.1.0 corpus 2026.10.16: CLEAN (0 findings). resolve-library-id alone takes 3,038 bytes (760 tokens), 58.2% of total server schema."
    },
    {
      "rank": 17,
      "id": "figma",
      "name": "Figma MCP",
      "repo": "GLips/Figma-Context-MCP",
      "version": "figma-developer-mcp@0.13.2",
      "commit": "c083d65c7e00",
      "probed_tokens": 983,
      "tool_count": 2,
      "schema_bytes": 3930,
      "tokens_per_tool": 491.5,
      "root_oneof_bugs": 0,
      "outputschema_count": 0,
      "error_count": 0,
      "warn_count": 0,
      "finding_score": 0,
      "findings_len": 0,
      "has_err": false,
      "has_warn": false,
      "has_adv": false,
      "archived": false,
      "audited_at": "2026-11-25",
      "top_tools": [
        {
          "name": "download_figma_images",
          "bytes": 2773,
          "tokens": 694
        },
        {
          "name": "get_figma_data",
          "bytes": 1154,
          "tokens": 289
        }
      ],
      "findings": [],
      "notes": "Probed figma-developer-mcp@0.13.2 (Framelink Figma-Context-MCP stdio community standard; official Figma MCP is remote OAuth HTTP) over stdio with dummy API key (2 tools: download_figma_images 2,773 B / 694 tok, get_figma_data 1,154 B / 289 tok; 3,930 schema bytes, 983 tokens). Zero root or nested combinators, zero outputSchema. canimcp 0.1.0 corpus 2026.10.16: CLEAN (0 static findings)."
    },
    {
      "rank": 18,
      "id": "slack",
      "name": "Slack MCP",
      "repo": "modelcontextprotocol/servers-archived",
      "version": "@modelcontextprotocol/server-slack@2025.4.25 (serverInfo Slack MCP Server@1.0.0)",
      "commit": "9be4674d1ddf",
      "probed_tokens": 779,
      "tool_count": 8,
      "schema_bytes": 3116,
      "tokens_per_tool": 97.4,
      "root_oneof_bugs": 0,
      "outputschema_count": 0,
      "error_count": 0,
      "warn_count": 0,
      "finding_score": 0,
      "findings_len": 0,
      "has_err": false,
      "has_warn": false,
      "has_adv": false,
      "archived": true,
      "audited_at": "2026-11-26",
      "top_tools": [
        {
          "name": "slack_reply_to_thread",
          "bytes": 565,
          "tokens": 142
        },
        {
          "name": "slack_get_thread_replies",
          "bytes": 497,
          "tokens": 125
        },
        {
          "name": "slack_add_reaction",
          "bytes": 443,
          "tokens": 111
        },
        {
          "name": "slack_get_users",
          "bytes": 366,
          "tokens": 92
        },
        {
          "name": "slack_list_channels",
          "bytes": 364,
          "tokens": 91
        }
      ],
      "findings": [],
      "notes": "Probed @modelcontextprotocol/server-slack@2025.4.25 over stdio with dummy SLACK_BOT_TOKEN and SLACK_TEAM_ID (8 tools, 3116 schema bytes, 779 tokens). Zero root or nested combinators, zero outputSchema. canimcp 0.1.0 corpus: CLEAN (0 findings). Package archived in modelcontextprotocol/servers-archived."
    },
    {
      "rank": 19,
      "id": "sequential-thinking",
      "name": "Sequential Thinking MCP",
      "repo": "modelcontextprotocol/servers",
      "version": "@modelcontextprotocol/server-sequential-thinking@2.2.0",
      "commit": "c799c8552b0f",
      "probed_tokens": 701,
      "tool_count": 1,
      "schema_bytes": 2801,
      "tokens_per_tool": 701.0,
      "root_oneof_bugs": 0,
      "outputschema_count": 1,
      "error_count": 0,
      "warn_count": 0,
      "finding_score": 1,
      "findings_len": 1,
      "has_err": false,
      "has_warn": false,
      "has_adv": true,
      "archived": false,
      "audited_at": "2026-11-24",
      "top_tools": [
        {
          "name": "sequentialthinking",
          "bytes": 2799,
          "tokens": 700
        }
      ],
      "findings": [
        {
          "rule": "outputschema-fidelity",
          "severity": "advisory",
          "client": "claude-code 2.1.287",
          "count": 1,
          "tools": [
            "sequentialthinking"
          ],
          "detail": "Tool sequentialthinking declares outputSchema (419 bytes); ensure structuredContent is always returned alongside text."
        }
      ],
      "notes": "Probed @modelcontextprotocol/server-sequential-thinking@2.2.0 over stdio (1 tool, 2,801 schema bytes, 701 tokens). Zero root or nested oneOf/anyOf/allOf combinators. outputSchema takes 419 bytes (15.0% of schema). canimcp 0.1.0 corpus 2026.10.16: 0 errors, 0 warnings, 1 outputschema-fidelity advisory."
    },
    {
      "rank": 20,
      "id": "google-maps",
      "name": "Google Maps MCP",
      "repo": "modelcontextprotocol/servers-archived",
      "version": "@modelcontextprotocol/server-google-maps@0.6.2 (serverInfo mcp-server/google-maps@0.1.0)",
      "commit": "9be4674d1ddf",
      "probed_tokens": 660,
      "tool_count": 7,
      "schema_bytes": 2640,
      "tokens_per_tool": 94.3,
      "root_oneof_bugs": 0,
      "outputschema_count": 0,
      "error_count": 0,
      "warn_count": 0,
      "finding_score": 0,
      "findings_len": 0,
      "has_err": false,
      "has_warn": false,
      "has_adv": false,
      "archived": true,
      "audited_at": "2026-11-26",
      "top_tools": [
        {
          "name": "maps_distance_matrix",
          "bytes": 578,
          "tokens": 145
        },
        {
          "name": "maps_directions",
          "bytes": 467,
          "tokens": 117
        },
        {
          "name": "maps_search_places",
          "bytes": 445,
          "tokens": 112
        },
        {
          "name": "maps_elevation",
          "bytes": 380,
          "tokens": 95
        },
        {
          "name": "maps_reverse_geocode",
          "bytes": 298,
          "tokens": 75
        }
      ],
      "findings": [],
      "notes": "Probed @modelcontextprotocol/server-google-maps@0.6.2 over stdio with dummy GOOGLE_MAPS_API_KEY (7 tools, 2640 schema bytes, 660 tokens). Zero root or nested combinators, zero outputSchema. canimcp 0.1.0 corpus: CLEAN (0 findings). Package deprecated/archived in modelcontextprotocol/servers-archived."
    },
    {
      "rank": 21,
      "id": "puppeteer",
      "name": "Puppeteer MCP",
      "repo": "modelcontextprotocol/servers-archived",
      "version": "@modelcontextprotocol/server-puppeteer@2025.5.12 (serverInfo example-servers/puppeteer@0.1.0)",
      "commit": "9be4674d1ddf",
      "probed_tokens": 612,
      "tool_count": 7,
      "schema_bytes": 2448,
      "tokens_per_tool": 87.4,
      "root_oneof_bugs": 0,
      "outputschema_count": 0,
      "error_count": 0,
      "warn_count": 0,
      "finding_score": 0,
      "findings_len": 0,
      "has_err": false,
      "has_warn": false,
      "has_adv": false,
      "archived": true,
      "audited_at": "2026-11-28",
      "top_tools": [
        {
          "name": "puppeteer_screenshot",
          "bytes": 635,
          "tokens": 159
        },
        {
          "name": "puppeteer_navigate",
          "bytes": 557,
          "tokens": 140
        },
        {
          "name": "puppeteer_select",
          "bytes": 306,
          "tokens": 77
        },
        {
          "name": "puppeteer_fill",
          "bytes": 274,
          "tokens": 69
        },
        {
          "name": "puppeteer_evaluate",
          "bytes": 226,
          "tokens": 57
        }
      ],
      "findings": [],
      "notes": "Probed @modelcontextprotocol/server-puppeteer@2025.5.12 over stdio with PUPPETEER_SKIP_DOWNLOAD=true (7 tools, 2,448 schema bytes, 612 tokens). Zero root or nested combinators, zero outputSchema. canimcp 0.1.0 corpus 2026.10.16: CLEAN (0 static findings). Package archived in modelcontextprotocol/servers-archived."
    },
    {
      "rank": 22,
      "id": "fetch",
      "name": "Fetch Reference MCP",
      "repo": "modelcontextprotocol/servers",
      "version": "mcp-server-fetch@2026.11.18",
      "commit": "c799c8552b0f",
      "probed_tokens": 363,
      "tool_count": 1,
      "schema_bytes": 1449,
      "tokens_per_tool": 363.0,
      "root_oneof_bugs": 0,
      "outputschema_count": 0,
      "error_count": 0,
      "warn_count": 0,
      "finding_score": 0,
      "findings_len": 0,
      "has_err": false,
      "has_warn": false,
      "has_adv": false,
      "archived": false,
      "audited_at": "2026-11-25",
      "top_tools": [
        {
          "name": "fetch",
          "bytes": 1447,
          "tokens": 362
        }
      ],
      "findings": [],
      "notes": "Probed mcp-server-fetch@2026.11.18 over stdio via uvx (1 tool, 1,449 schema bytes, 363 tokens). Zero root or nested combinators, zero outputSchema. canimcp 0.1.0 corpus 2026.10.16: CLEAN (0 static findings)."
    },
    {
      "rank": 23,
      "id": "gitlab",
      "name": "GitLab MCP",
      "repo": "modelcontextprotocol/servers-archived",
      "version": "@modelcontextprotocol/server-gitlab@2025.4.25 (serverInfo gitlab-mcp-server@0.5.1)",
      "commit": "9be4674d1ddf",
      "probed_tokens": 356,
      "tool_count": 9,
      "schema_bytes": 1423,
      "tokens_per_tool": 39.6,
      "root_oneof_bugs": 0,
      "outputschema_count": 0,
      "error_count": 9,
      "warn_count": 0,
      "finding_score": 9000,
      "findings_len": 1,
      "has_err": true,
      "has_warn": false,
      "has_adv": false,
      "archived": true,
      "audited_at": "2026-11-26",
      "top_tools": [
        {
          "name": "get_file_contents",
          "bytes": 174,
          "tokens": 44
        },
        {
          "name": "fork_repository",
          "bytes": 171,
          "tokens": 43
        },
        {
          "name": "create_or_update_file",
          "bytes": 167,
          "tokens": 42
        },
        {
          "name": "push_files",
          "bytes": 164,
          "tokens": 41
        },
        {
          "name": "create_merge_request",
          "bytes": 162,
          "tokens": 41
        }
      ],
      "findings": [
        {
          "rule": "missing-root-type",
          "severity": "error",
          "client": "claude-code 2.1.295",
          "count": 9,
          "tools": [
            "create_branch",
            "create_issue",
            "create_merge_request",
            "create_or_update_file",
            "create_repository",
            "fork_repository",
            "get_file_contents",
            "push_files",
            "search_repositories"
          ],
          "detail": "All 9 tools emit inputSchema without a root \"type\": \"object\" (causing Claude Code 2.1.295 to drop the entire server tool list)."
        }
      ],
      "notes": "Probed @modelcontextprotocol/server-gitlab@2025.4.25 over stdio with dummy GITLAB_PERSONAL_ACCESS_TOKEN (9 tools, 1423 schema bytes, 356 tokens). Zero outputSchema. canimcp 0.1.0 corpus: 9 missing-root-type ERRORS on claude-code 2.1.295 (broken zod-to-json-schema output omitting root type/properties on all 9 tools). Package archived in modelcontextprotocol/servers-archived."
    },
    {
      "rank": 24,
      "id": "sqlite",
      "name": "SQLite MCP",
      "repo": "modelcontextprotocol/servers-archived",
      "version": "mcp-server-sqlite@2025.4.25 (serverInfo sqlite@0.1.0)",
      "commit": "9be4674d1ddf",
      "probed_tokens": 321,
      "tool_count": 6,
      "schema_bytes": 1282,
      "tokens_per_tool": 53.5,
      "root_oneof_bugs": 0,
      "outputschema_count": 0,
      "error_count": 0,
      "warn_count": 0,
      "finding_score": 0,
      "findings_len": 0,
      "has_err": false,
      "has_warn": false,
      "has_adv": false,
      "archived": true,
      "audited_at": "2026-11-28",
      "top_tools": [
        {
          "name": "describe_table",
          "bytes": 239,
          "tokens": 60
        },
        {
          "name": "append_insight",
          "bytes": 237,
          "tokens": 60
        },
        {
          "name": "write_query",
          "bytes": 235,
          "tokens": 59
        },
        {
          "name": "read_query",
          "bytes": 221,
          "tokens": 56
        },
        {
          "name": "create_table",
          "bytes": 218,
          "tokens": 55
        }
      ],
      "findings": [],
      "notes": "Bare uvx mcp-server-sqlite@2025.4.25 crashes on startup (AttributeError: Server object has no attribute list_resources) because PyPI metadata specifies unpinned mcp[cli]>=1.6.0 and pulls mcp 2.x; probed cleanly with uvx (flag) with mcp>=1.6.0,<2.0.0 (6 tools, 1,282 schema bytes, 321 tokens, 0 nested combinators, zero outputSchema). canimcp 0.1.0 corpus 2026.10.16: CLEAN (0 static findings). Package archived in modelcontextprotocol/servers-archived."
    },
    {
      "rank": 25,
      "id": "postgres",
      "name": "Postgres MCP",
      "repo": "modelcontextprotocol/servers-archived",
      "version": "@modelcontextprotocol/server-postgres@0.6.2 (serverInfo example-servers/postgres@0.1.0)",
      "commit": "94a36286d2ea",
      "probed_tokens": 33,
      "tool_count": 1,
      "schema_bytes": 131,
      "tokens_per_tool": 33.0,
      "root_oneof_bugs": 0,
      "outputschema_count": 0,
      "error_count": 0,
      "warn_count": 0,
      "finding_score": 0,
      "findings_len": 0,
      "has_err": false,
      "has_warn": false,
      "has_adv": false,
      "archived": true,
      "audited_at": "2026-11-27",
      "top_tools": [
        {
          "name": "query",
          "bytes": 129,
          "tokens": 33
        }
      ],
      "findings": [],
      "notes": "Probed @modelcontextprotocol/server-postgres@0.6.2 over stdio with dummy postgresql URL: 1 tool (query), 131 schema bytes, 33 tokens. Zero root or nested combinators, zero outputSchema. canimcp 0.1.0 corpus 2026.10.16: CLEAN (0 static findings). Package archived in modelcontextprotocol/servers-archived."
    }
  ]
};

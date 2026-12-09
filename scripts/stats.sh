#!/usr/bin/env bash
# Prints Pinbook usage counters (from the Workers Analytics Engine dataset `pinbook_events`).
# Usage:  scripts/stats.sh [days]        (default: last 7 days)
# Needs a gitignored .stats.env in the repo root with CF_ACCOUNT_ID and CF_API_TOKEN
# (token permission: Account › Account Analytics › Read). See README "Usage stats".
set -euo pipefail
cd "$(dirname "$0")/.."
[ -f .stats.env ] || { echo "Missing .stats.env — see README 'Usage stats'." >&2; exit 1; }
set -a; . ./.stats.env; set +a
DAYS="${1:-7}"
case "$DAYS" in ''|*[!0-9]*) echo "days must be a number" >&2; exit 1;; esac

SQL="SELECT blob1 AS event, SUM(_sample_interval) AS count, SUM(_sample_interval * double1) AS total
FROM pinbook_events WHERE timestamp > NOW() - INTERVAL '${DAYS}' DAY
GROUP BY event ORDER BY count DESC FORMAT JSON"

curl -sS "https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/analytics_engine/sql" \
  -H "Authorization: Bearer ${CF_API_TOKEN}" --data-binary "$SQL" \
| python3 -c '
import json, sys
raw = sys.stdin.read()
try: d = json.loads(raw)
except Exception: print(raw); sys.exit(1)
rows = d.get("data", [])
print(f"Pinbook events, last '"$DAYS"' days\n")
print(f"{\"event\":<24}{\"count\":>8}{\"total n\":>10}")
for r in rows: print(f"{r[\"event\"]:<24}{int(float(r[\"count\"])):>8}{int(float(r[\"total\"])):>10}")
if not rows: print("(no events yet)")
'

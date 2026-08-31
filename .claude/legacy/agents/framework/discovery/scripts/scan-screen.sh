#!/usr/bin/env bash
# Quét codebase theo Screen ID — portable discovery
# Usage: ./scan-screen.sh QMD005 [projectId] [repoRoot]

set -euo pipefail

SCREEN_ID="${1:?Screen ID required e.g. QMD005}"
PROJECT_ID="${2:-financial-app}"
REPO_ROOT="${3:-}"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
if [[ -z "$REPO_ROOT" ]]; then
  REPO_ROOT="$(cd "$SCRIPT_DIR/../../../../../.." && pwd)"
fi

AGENTS_ROOT="$REPO_ROOT/.claude/agents"
MANIFEST="$AGENTS_ROOT/projects/$PROJECT_ID/manifest.yaml"

if [[ ! -f "$MANIFEST" ]]; then
  echo "Manifest not found: $MANIFEST" >&2
  exit 1
fi

SID=$(echo "$SCREEN_ID" | tr '[:lower:]' '[:upper:]')
if [[ ${#SID} -ne 6 || "${SID:0:1}" != "Q" ]]; then
  echo "Invalid Screen ID: $SCREEN_ID (expected 6 chars e.g. {ScreenId})" >&2
  exit 1
fi

ROUTE_MODULE=$(echo "${SID:0:3}" | tr '[:upper:]' '[:lower:]')
NUM="${SID:3:3}"
FOLDER=$(echo "$SID" | tr '[:upper:]' '[:lower:]')
MODULE="$ROUTE_MODULE"
ROUTE="/${ROUTE_MODULE}/${NUM}"

FE_ROOT=$(grep -E '^\s*feRoot:' "$MANIFEST" | awk '{print $2}' || echo "uks.fe")
BE_ROOT=$(grep -E '^\s*beRoot:' "$MANIFEST" | awk '{print $2}' || echo "uks.be/financial-app")

echo "=== Screen Discovery: $SID ==="
echo "Repo: $REPO_ROOT"
echo "screenFolder: $FOLDER | route: $ROUTE"
echo ""

check_path() {
  local label="$1" rel="$2"
  if [[ -e "$REPO_ROOT/$rel" ]]; then
    echo "[found] $label : $rel"
  else
    echo "[not_found] $label : $rel"
  fi
}

echo "--- Branch FE ---"
check_path "pages" "$FE_ROOT/src/pages/$MODULE/$NUM"
check_path "templates" "$FE_ROOT/src/templates/$FOLDER"
check_path "store" "$FE_ROOT/src/store/modules/$FOLDER"
check_path "api/index" "$FE_ROOT/src/api/$FOLDER/index.ts"
check_path "api/flat" "$FE_ROOT/src/api/$FOLDER.ts"

EP="$REPO_ROOT/$FE_ROOT/src/api/endpoint.ts"
if [[ -f "$EP" ]]; then
  echo ""
  echo "--- ENDPOINTS block ($FOLDER) ---"
  rg -n "// $FOLDER" "$EP" -A 20 || true
fi

echo ""
echo "--- Branch FE rg ---"
rg -l "$FOLDER" "$REPO_ROOT/$FE_ROOT/src" -g '*.{vue,ts}' 2>/dev/null | head -15 || true

echo ""
echo "--- Branch BE ---"
rg -l "$FOLDER" "$REPO_ROOT/$BE_ROOT" -g '*.java' -i 2>/dev/null | head -15 || true

echo ""
echo "Done. Template: .claude/skills/agents/framework/templates/scan-report.template.md"

#!/usr/bin/env bash
# Run a single Claude Code generation in a chosen condition folder.
#
# Usage: scripts/run-claude.sh <condition> <prompt-file>
#   <condition>   — "with-wpds" or "without-wpds"
#   <prompt-file> — filename under prompts/, e.g. "01-rock-roster.md"
#
# Saves the transcript to transcripts/<condition>/<prompt-stem>.txt
#
# Auth: requires ANTHROPIC_API_KEY in the environment. The --bare flag
# strictly uses ANTHROPIC_API_KEY (no OAuth, no keychain), which gives
# us deterministic auth alongside the rest of the isolation.
#
# Isolation: --bare disables CLAUDE.md auto-discovery, hooks, plugins,
# auto-memory, and skill loading. We re-introduce only the project's
# own context via --add-dir (which lets the agent read AGENTS.md and
# DESIGN.md by name) and --mcp-config (per-project MCP servers).
# --strict-mcp-config means only those MCPs are available; the user's
# global MCPs never load.

set -euo pipefail

if [ "$#" -ne 2 ]; then
  echo "Usage: $0 <condition> <prompt-file>" >&2
  exit 1
fi

if [ -z "${ANTHROPIC_API_KEY:-}" ]; then
  if [ -f /tmp/geode-claude-key ]; then
    export ANTHROPIC_API_KEY="$(cat /tmp/geode-claude-key)"
  else
    echo "ERROR: ANTHROPIC_API_KEY not set and /tmp/geode-claude-key not found." >&2
    exit 1
  fi
fi

CONDITION="$1"
PROMPT_FILE="$2"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PROMPT_PATH="$ROOT/prompts/$PROMPT_FILE"
PROMPT_STEM="$(basename "$PROMPT_FILE" .md)"
TRANSCRIPT_DIR="$ROOT/transcripts/$CONDITION"
TRANSCRIPT_PATH="$TRANSCRIPT_DIR/$PROMPT_STEM.txt"
WORK_DIR="$ROOT/$CONDITION"

if [ ! -d "$WORK_DIR" ]; then
  echo "Condition folder not found: $WORK_DIR" >&2
  exit 1
fi
if [ ! -f "$PROMPT_PATH" ]; then
  echo "Prompt file not found: $PROMPT_PATH" >&2
  exit 1
fi

mkdir -p "$TRANSCRIPT_DIR"

# Compose the prompt: instruct the agent to read project conventions
# (AGENTS.md and DESIGN.md if present) before doing the work, then the
# verbatim prompt body. --add-dir gives it the file access; this just
# nudges it to read the conventions first.
PROMPT_HEADER=$(cat <<EOF
Before you do anything else, read AGENTS.md (and DESIGN.md if it exists)
in the project root. Follow those conventions exactly. Then complete the
task below.

---

EOF
)
FULL_PROMPT="${PROMPT_HEADER}$(cat "$PROMPT_PATH")"

{
  echo "=== Geode Claude run ==="
  echo "Condition:    $CONDITION"
  echo "Prompt:       $PROMPT_FILE"
  echo "Working dir:  $WORK_DIR"
  echo "MCP config:   $WORK_DIR/.mcp.json"
  echo "Claude CLI:   $(claude --version 2>&1 | head -1)"
  echo "Git SHA:      $(git -C "$ROOT" rev-parse HEAD)"
  echo "Started UTC:  $(date -u +%Y-%m-%dT%H:%M:%SZ)"
  echo "========================"
} | tee "$TRANSCRIPT_PATH"

cd "$WORK_DIR"

claude \
  --print \
  --bare \
  --strict-mcp-config \
  --mcp-config "$WORK_DIR/.mcp.json" \
  --add-dir "$WORK_DIR" \
  --model claude-opus-4-7 \
  --permission-mode bypassPermissions \
  --output-format text \
  "$FULL_PROMPT" \
  2>&1 | tee -a "$TRANSCRIPT_PATH"

# In case Claude added @wordpress/* deps to package.json, install them.
{
  echo ""
  echo "=== Post-claude: npm install ==="
  if (cd "$WORK_DIR" && npm install --silent 2>&1); then
    echo "npm install: OK"
  else
    echo "npm install: FAILED — investigate before screenshotting"
  fi
  echo "=== Run complete ==="
  echo "Finished UTC: $(date -u +%Y-%m-%dT%H:%M:%SZ)"
} | tee -a "$TRANSCRIPT_PATH"

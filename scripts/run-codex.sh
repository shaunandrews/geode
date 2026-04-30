#!/usr/bin/env bash
# Run a single Codex generation in a chosen condition folder.
#
# Usage: scripts/run-codex.sh <condition> <prompt-file>
#   <condition>   — "with-wpds" or "without-wpds"
#   <prompt-file> — filename under prompts/, e.g. "01-rock-roster.md"
#
# Saves the transcript to transcripts/<condition>/<prompt-stem>.txt
# Saves a metadata header (codex version, model, started/finished timestamps,
# git sha) above the transcript so the run is fully auditable.

set -euo pipefail

if [ "$#" -ne 2 ]; then
  echo "Usage: $0 <condition> <prompt-file>" >&2
  exit 1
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

# Bring auth into the scoped CODEX_HOME without inheriting anything else from
# ~/.codex (no rules, plugins, memories, history, or user MCP config).
SCOPED_HOME="$WORK_DIR/.codex"
if [ ! -e "$SCOPED_HOME/auth.json" ]; then
  if [ -f "$HOME/.codex/auth.json" ]; then
    ln -sf "$HOME/.codex/auth.json" "$SCOPED_HOME/auth.json"
  else
    echo "ERROR: $HOME/.codex/auth.json not found. Run 'codex login' first." >&2
    exit 1
  fi
fi

{
  echo "=== Geode Codex run ==="
  echo "Condition:    $CONDITION"
  echo "Prompt:       $PROMPT_FILE"
  echo "Working dir:  $WORK_DIR"
  echo "CODEX_HOME:   $WORK_DIR/.codex"
  echo "Codex CLI:    $(codex --version)"
  echo "Git SHA:      $(git -C "$ROOT" rev-parse HEAD)"
  echo "Started UTC:  $(date -u +%Y-%m-%dT%H:%M:%SZ)"
  echo "========================"
} | tee "$TRANSCRIPT_PATH"

CODEX_HOME="$WORK_DIR/.codex" \
  codex exec \
    --skip-git-repo-check \
    --sandbox workspace-write \
    -C "$WORK_DIR" \
    --add-dir "$WORK_DIR" \
    "$(cat "$PROMPT_PATH")" \
    2>&1 | tee -a "$TRANSCRIPT_PATH"

# Note on isolation: setting CODEX_HOME to the project-scoped .codex/ folder
# means Codex reads only our config.toml (with or without WPDS MCP) and never
# touches the user's ~/.codex. We do NOT pass --ignore-user-config — that flag
# would skip OUR scoped config.toml as well, defeating the WPDS MCP wiring.

# Codex's workspace-write sandbox blocks network access, so any
# `npm install` it tries to run inside the sandbox fails. If Codex modified
# package.json, install the new dependencies here, outside the sandbox.
{
  echo ""
  echo "=== Post-codex: npm install ==="
  if (cd "$WORK_DIR" && npm install --silent 2>&1); then
    echo "npm install: OK"
  else
    echo "npm install: FAILED — investigate before screenshotting"
  fi
  echo "=== Run complete ==="
  echo "Finished UTC: $(date -u +%Y-%m-%dT%H:%M:%SZ)"
} | tee -a "$TRANSCRIPT_PATH"

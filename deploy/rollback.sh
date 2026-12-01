#!/usr/bin/env bash
# Runs ON THE VPS. Instantly points the live `current` symlink at an already-built release and
# restarts PM2 — no git fetch, no npm ci, no build, so this is seconds, not minutes.
#
# Usage:
#   rollback.sh                 roll back to the release just before the current one
#   rollback.sh <release-name>  roll back to a specific one, e.g. 20261016_143022_abc1234
#   rollback.sh --list          show available releases (newest first) without changing anything
set -euo pipefail

APP_ROOT="/var/www/eit-faridabad-web"
PM2_NAME="eit-faridabad-web"

cd "$APP_ROOT/releases"

if [ "${1:-}" = "--list" ]; then
  echo "Available releases (newest first):"
  ls -1t | sed "s|^|  |"
  CURRENT_TARGET="$(readlink -f "$APP_ROOT/current" 2>/dev/null | xargs -r basename)"
  echo "Currently live: ${CURRENT_TARGET:-none}"
  exit 0
fi

CURRENT_TARGET="$(readlink -f "$APP_ROOT/current" 2>/dev/null | xargs -r basename || true)"

if [ -n "${1:-}" ]; then
  TARGET="$1"
else
  TARGET="$(ls -1t | grep -v -x "${CURRENT_TARGET:-__none__}" | head -n 1)"
fi

if [ -z "$TARGET" ] || [ ! -d "$TARGET" ]; then
  echo "No such release: '${TARGET:-<none found>}'. Run 'rollback.sh --list' to see what's available." >&2
  exit 1
fi

if [ "$TARGET" = "$CURRENT_TARGET" ]; then
  echo "Release '$TARGET' is already live — nothing to do." >&2
  exit 1
fi

echo "==> Rolling back: $CURRENT_TARGET -> $TARGET"
ln -sfn "$APP_ROOT/releases/$TARGET" "$APP_ROOT/current"
pm2 restart "$PM2_NAME"
echo "==> Live release is now $TARGET"

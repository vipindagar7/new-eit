#!/usr/bin/env bash
# Runs ON THE VPS (never in CI). GitHub Actions SSHes in and calls this with one argument: the
# git commit SHA to deploy. It builds that commit into a fresh, isolated release directory and
# only swaps it in once the build succeeds — a failed build never touches the live site, and
# every release it ever built stays on disk (until pruned) for rollback.sh to switch back to.
#
# This app is stateless (no database, no uploads of its own — everything comes from
# eit-cms-portal's API), so "shared" here is just the one env file.
#
# Layout this script maintains under APP_ROOT:
#   repo-cache/        a persistent clone used only to fetch new commits (never run from directly)
#   releases/<ts>_<sha>/   one full checkout + npm ci + npm build per deploy
#   shared/.env.local  — persistent, never recreated by a deploy
#   current -> releases/<ts>_<sha>   the symlink PM2 actually runs from
set -euo pipefail

APP_ROOT="/var/www/eit-faridabad-web"
PM2_NAME="eit-faridabad-web"
KEEP_RELEASES=5
SHA="${1:?Usage: deploy.sh <git-sha-or-ref>}"
# Written once by the provisioning/bootstrap script (it checks what's free on the box — this
# server may already be running other things on the usual Next.js ports) and read on every
# deploy from then on, so a port chosen at setup time never silently drifts. Falls back to 3000
# only for a bare repo-cache that predates that file.
PORT="$(cat "$APP_ROOT/.port" 2>/dev/null || echo 3000)"

cd "$APP_ROOT"

if [ ! -d repo-cache ]; then
  echo "No repo-cache yet — run bootstrap-releases.sh once before using deploy.sh." >&2
  exit 1
fi

echo "==> Fetching $SHA"
git -C repo-cache fetch --all --tags
RESOLVED_SHA="$(git -C repo-cache rev-parse "$SHA")"
SHORT_SHA="${RESOLVED_SHA:0:7}"
RELEASE_NAME="$(date +%Y%m%d_%H%M%S)_${SHORT_SHA}"
RELEASE_DIR="$APP_ROOT/releases/$RELEASE_NAME"

echo "==> Checking out into $RELEASE_DIR"
git -C repo-cache worktree prune
git -C repo-cache worktree add -f --detach "$RELEASE_DIR" "$RESOLVED_SHA"

echo "==> Linking the shared env file into the new release"
ln -sfn "$APP_ROOT/shared/.env.local" "$RELEASE_DIR/.env.local"

echo "==> Installing dependencies"
cd "$RELEASE_DIR"
npm ci

echo "==> Building"
npm run build

echo "==> Switching the live symlink"
cd "$APP_ROOT"
ln -sfn "$RELEASE_DIR" current

echo "==> Restarting the app"
if pm2 describe "$PM2_NAME" >/dev/null 2>&1; then
  pm2 restart "$PM2_NAME"
else
  # -H 127.0.0.1: bound to localhost only, never directly reachable from the internet even if
  # the firewall is ever misconfigured — nginx is the only thing allowed to talk to this port
  # (defense in depth on top of ufw denying it already).
  pm2 start npm --name "$PM2_NAME" --cwd "$APP_ROOT/current" -- start -- -p "$PORT" -H 127.0.0.1
  pm2 save
fi

echo "==> Pruning old releases (keeping last $KEEP_RELEASES)"
cd "$APP_ROOT/releases"
# shellcheck disable=SC2012
ls -1t | tail -n "+$((KEEP_RELEASES + 1))" | while read -r old; do
  echo "    removing $old"
  git -C "$APP_ROOT/repo-cache" worktree remove -f "$old" 2>/dev/null || rm -rf "$old"
done

echo "==> Deployed $RELEASE_NAME ($RESOLVED_SHA)"

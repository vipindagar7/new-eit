#!/usr/bin/env bash
# Run ONCE on a fresh VPS, by hand, before CI ever deploys anything. Sets up the releases/shared
# layout that deploy.sh and rollback.sh depend on, then performs the very first deploy itself.
#
# Usage: ./bootstrap-releases.sh <git-repo-url> [git-ref]
#   e.g. ./bootstrap-releases.sh git@github.com:vipindagar7/eit-faridabad-web.git main
set -euo pipefail

APP_ROOT="/var/www/eit-faridabad-web"
REPO_URL="${1:?Usage: bootstrap-releases.sh <git-repo-url> [git-ref]}"
REF="${2:-main}"

sudo mkdir -p "$APP_ROOT"
sudo chown "$(whoami)":"$(whoami)" "$APP_ROOT"
cd "$APP_ROOT"

mkdir -p releases shared

if [ ! -f "$APP_ROOT/.port" ]; then
  # Picks whatever's actually free on this box rather than assuming 3000 — on a server that
  # already runs other things (an ERP, say) that port may already be taken. deploy.sh reads
  # this same file on every deploy from now on, so the choice never silently drifts.
  PORT=3000
  while ss -ltn 2>/dev/null | awk '{print $4}' | grep -q ":$PORT$"; do
    echo "Port $PORT is already in use on this box — trying $((PORT + 1))."
    PORT=$((PORT + 1))
  done
  echo "$PORT" > "$APP_ROOT/.port"
  echo "==> This app will run on port $PORT (saved to $APP_ROOT/.port)"
fi

if [ ! -f shared/.env.local ]; then
  echo "==> Writing shared/.env.local"
  cat > shared/.env.local <<EOF
NEXT_PUBLIC_SITE_URL=https://REPLACE-WITH-YOUR-DOMAIN
NEXT_PUBLIC_SITE_NAME=Echelon Institute of Technology
NEXT_PUBLIC_ALLOW_INDEXING=false
NEXT_PUBLIC_SAMPLE_CONTENT=false

# Localhost, not the public CMS domain — both apps run on this same VPS. See
# PRODUCTION-DEPLOYMENT.md for why. If eit-cms-portal's own bootstrap already picked its port,
# this reuses that value instead of assuming 3001 — update it by hand if the CMS is bootstrapped
# after this file is written.
CMS_API_URL=http://127.0.0.1:$(cat /var/www/eit-cms-portal/.port 2>/dev/null || echo 3001)/api/public
EOF
  echo
  echo "!! shared/.env.local was just created with placeholder values."
  echo "!! Edit $APP_ROOT/shared/.env.local now — at minimum set NEXT_PUBLIC_SITE_URL to your real"
  echo "!! domain — then re-run this script to continue."
  exit 0
fi

if grep -q "REPLACE-WITH-YOUR-DOMAIN" shared/.env.local; then
  echo "shared/.env.local still has a placeholder NEXT_PUBLIC_SITE_URL — edit it before continuing." >&2
  exit 1
fi

if [ ! -d repo-cache ]; then
  echo "==> Cloning $REPO_URL"
  git clone "$REPO_URL" repo-cache
fi

cp "$APP_ROOT/repo-cache/deploy/deploy.sh" "$APP_ROOT/deploy.sh"
cp "$APP_ROOT/repo-cache/deploy/rollback.sh" "$APP_ROOT/rollback.sh"
chmod +x "$APP_ROOT/deploy.sh" "$APP_ROOT/rollback.sh"

echo "==> Running the first deploy ($REF)"
"$APP_ROOT/deploy.sh" "$REF"

echo
echo "==> Done. Next steps:"
echo "  1. Make sure eit-cms-portal is already deployed and running on 127.0.0.1:3001"
echo "  2. pm2 save && pm2 startup   (so it survives a reboot)"
echo "  3. Point nginx at 127.0.0.1:3000 for this app (see PRODUCTION-DEPLOYMENT.md)"
echo "  4. Flip NEXT_PUBLIC_ALLOW_INDEXING=true in shared/.env.local once the site is ready to be found"
echo "  5. Add VPS_HOST / VPS_USER / VPS_SSH_KEY secrets to the GitHub repo so CI can deploy.sh from now on"

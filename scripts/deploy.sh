#!/usr/bin/env bash
set -euo pipefail
if [ -z "${RENDER_DEPLOY_HOOK:-}" ]; then
  echo "RENDER_DEPLOY_HOOK not set, skipping deployment"
  exit 0
fi
curl -fsS -X POST "$RENDER_DEPLOY_HOOK"
echo "Deployment triggered"

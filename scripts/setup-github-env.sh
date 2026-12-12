#!/usr/bin/env bash
# Sets the GitHub Actions secrets and variables the CI/CD workflows need.
#
# WARNING: the default passwords below are simple, NOT secure, and for a
# first test only. Change them (and re-run this script) before real use.
#
# Needs the GitHub CLI logged in:  gh auth login
#
# Usage:
#   ./scripts/setup-github-env.sh            # set everything
#   DRY_RUN=1 ./scripts/setup-github-env.sh  # only print what would be set
#
#   SERVER_HOST=1.2.3.4 POSTGRES_PASSWORD=mypass ./scripts/setup-github-env.sh
set -euo pipefail

REPO="${REPO:-TaronPotoyan/poti-shop}"

# ---------- GitHub variables (not secret) ----------
SERVER_HOST="${SERVER_HOST:-207.180.204.62}"
K8S_DEPLOY_ENABLED="${K8S_DEPLOY_ENABLED:-true}"
SHOP_DOCKER_DEPLOY="${SHOP_DOCKER_DEPLOY:-false}" # "true" = also run the old plain-Docker shop deploy
KUBECTL="${KUBECTL:-}"                         # e.g. "minikube -p poti kubectl --"; empty = plain kubectl

# ---------- Secrets for the Kubernetes stack (K8S_SECRETS_ENV) ----------
POSTGRES_USER="${POSTGRES_USER:-postgres}"
POSTGRES_PASSWORD="${POSTGRES_PASSWORD:-postgres123}"
RABBITMQ_USER="${RABBITMQ_USER:-poti}"
RABBITMQ_PASSWORD="${RABBITMQ_PASSWORD:-poti12345}"
S3_ACCESS_KEY="${S3_ACCESS_KEY:-poti-s3}"
S3_SECRET_KEY="${S3_SECRET_KEY:-poti-s3-secret}"   # must be at least 8 characters

# ---------- Optional secrets (left alone when empty) ----------
SERVER_USER="${SERVER_USER:-}"           # already set in GitHub; fill in to change it
GHCR_PULL_TOKEN="${GHCR_PULL_TOKEN:-}"   # only needed if the ghcr packages are private

# ---------------------------------------------------------------------------

if [ "${#S3_SECRET_KEY}" -lt 8 ]; then
  echo "S3_SECRET_KEY must be at least 8 characters" >&2
  exit 1
fi

if [ -z "${DRY_RUN:-}" ]; then
  command -v gh >/dev/null || { echo "Install the GitHub CLI: https://cli.github.com" >&2; exit 1; }
  gh auth status >/dev/null 2>&1 || { echo "Log in first: gh auth login" >&2; exit 1; }
fi

set_var() {
  local name=$1 value=$2
  [ -z "$value" ] && { echo "skip   variable $name (empty)"; return; }
  echo "set    variable $name=$value"
  [ -n "${DRY_RUN:-}" ] || gh variable set "$name" --repo "$REPO" --body "$value"
}

set_secret() {
  local name=$1 value=$2
  [ -z "$value" ] && { echo "skip   secret   $name (empty)"; return; }
  echo "set    secret   $name"
  [ -n "${DRY_RUN:-}" ] || printf '%s' "$value" | gh secret set "$name" --repo "$REPO"
}

echo "Repository: $REPO"
[ -n "${DRY_RUN:-}" ] && echo "(dry run: nothing is changed)"
echo

set_var SERVER_HOST "$SERVER_HOST"
set_var K8S_DEPLOY_ENABLED "$K8S_DEPLOY_ENABLED"
set_var SHOP_DOCKER_DEPLOY "$SHOP_DOCKER_DEPLOY"
set_var KUBECTL "$KUBECTL"

K8S_SECRETS_ENV="POSTGRES_USER=$POSTGRES_USER
POSTGRES_PASSWORD=$POSTGRES_PASSWORD
RABBITMQ_USER=$RABBITMQ_USER
RABBITMQ_PASSWORD=$RABBITMQ_PASSWORD
S3_ACCESS_KEY=$S3_ACCESS_KEY
S3_SECRET_KEY=$S3_SECRET_KEY"

set_secret K8S_SECRETS_ENV "$K8S_SECRETS_ENV"
set_secret SERVER_USER "$SERVER_USER"
set_secret GHCR_PULL_TOKEN "$GHCR_PULL_TOKEN"

echo
echo "Done. SERVER_SSH_KEY is not touched by this script."
[ -n "${DRY_RUN:-}" ] || { gh variable list --repo "$REPO"; echo; gh secret list --repo "$REPO"; }

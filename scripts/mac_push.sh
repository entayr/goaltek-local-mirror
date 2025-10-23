#!/usr/bin/env bash
set -euo pipefail

REPO_URL="${1:-https://github.com/entayr/goaltek-local-mirror.git}"

echo "→ Ensuring Git repo..."
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || git init

git add .
git commit -m "Snapshot from macOS" || true

git branch -M main || true

if git remote get-url origin >/dev/null 2>&1; then
  echo "→ Remote 'origin' exists. To change:"
  echo "   git remote set-url origin $REPO_URL"
else
  git remote add origin "$REPO_URL"
fi

echo "→ Pushing to origin/main..."
git push -u origin main
echo "✓ macOS push done."

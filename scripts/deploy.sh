#!/usr/bin/env bash
# Build the site for production, commit any changes as "update",
# upload it to ireneberezin.com, then push to GitHub.
# Run with: npm run deploy
set -euo pipefail
cd "$(dirname "$0")/.."

# Use the Ruby in .ruby-version (via chruby) even when this runs outside an interactive shell.
CHRUBY=/opt/homebrew/opt/chruby/share/chruby/chruby.sh
if [ -f "$CHRUBY" ]; then
  set +u; source "$CHRUBY"; chruby "$(cat .ruby-version)"; set -u
fi

echo "Building the site..."
JEKYLL_ENV=production bundle exec jekyll build -d _deploy --quiet

# A preview build points every link at localhost; never upload one.
if grep -rlI --exclude='*.map' localhost _deploy; then
  echo "Stopped: the files above link to localhost, so nothing was uploaded." >&2
  exit 1
fi

if [ -n "$(git status --porcelain)" ]; then
  echo "Committing your changes as \"update\"..."
  git add -A
  git commit -q -m "update"
fi

echo "Uploading to ireneberezin.com..."
npx --yes wrangler@4 deploy --message "$(git log -1 --format='%h %s')"

echo "Pushing to GitHub..."
git push -q origin HEAD
echo "Done: https://ireneberezin.com is live and GitHub is up to date."

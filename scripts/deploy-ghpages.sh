#!/usr/bin/env bash
# Publishes dist-ghpages/ to the gh-pages branch as a normal (non-force) commit.
# The branch content is replaced completely by the current build.
set -euo pipefail
cd "$(dirname "$0")/.."

SOURCE_SHA="$(git rev-parse --short HEAD)"
WORKTREE="$(mktemp -d)"
cleanup(){ git worktree remove --force "$WORKTREE" 2>/dev/null || rm -rf "$WORKTREE"; }
trap cleanup EXIT

git fetch -q origin gh-pages
git worktree add -q --detach "$WORKTREE" origin/gh-pages

# replace all tracked content with the new build
git -C "$WORKTREE" rm -q -r --ignore-unmatch .
cp -R dist-ghpages/. "$WORKTREE"
git -C "$WORKTREE" add -A

if git -C "$WORKTREE" diff --cached --quiet; then
	echo "gh-pages is already up to date"
	exit 0
fi

git -C "$WORKTREE" commit -q -m "Deploy build of ${SOURCE_SHA} to GitHub Pages"
git -C "$WORKTREE" push -q origin HEAD:gh-pages
echo "Published build of ${SOURCE_SHA} to gh-pages"

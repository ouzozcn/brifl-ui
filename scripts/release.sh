#!/bin/sh
# Publishes the version on main to npm and tags it. Run it with `pnpm release`.
set -e

fail() {
  echo "$1" >&2
  exit 1
}

git fetch --quiet origin main
[ "$(git branch --show-current)" = "main" ] || fail "Switch to main first."
[ -z "$(git status --porcelain)" ] || fail "Commit or remove your local changes first."
[ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ] || fail "main differs from GitHub. Run git pull first."
for file in .changeset/*.md; do
  [ -e "$file" ] && fail "There are unreleased changesets. Merge a release pull request first. See CONTRIBUTING.md."
done
# An expired sign-in would only show after all the checks, as "404 Not Found".
npm whoami >/dev/null || fail "You are not signed in to npm. Run npm login, and then pnpm release again."

pnpm install --frozen-lockfile
pnpm build
pnpm check
pnpm test
pnpm changeset publish
git push origin --tags

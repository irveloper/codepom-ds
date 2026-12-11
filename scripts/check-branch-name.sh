#!/usr/bin/env sh
# Branch names describe the change: <type>/<feature-name>, e.g. feat/date-picker, fix/drawer-focus.
# <type> is a Conventional Commits type; <feature-name> is lowercase kebab-case.
# Usage: scripts/check-branch-name.sh [branch]   (defaults to the current branch)
branch="${1:-$(git rev-parse --abbrev-ref HEAD)}"

case "$branch" in
  # main itself, a detached HEAD, and branches opened by bots (Changesets release PRs, Dependabot).
  main | HEAD | changeset-release/* | dependabot/*) exit 0 ;;
esac

pattern='^(feat|fix|chore|docs|refactor|perf|test|ci|build|style|revert)/[a-z0-9]+(-[a-z0-9]+)*$'
if printf '%s' "$branch" | grep -Eq "$pattern"; then
  exit 0
fi

cat >&2 <<MSG
✗ Branch "$branch" doesn't follow <type>/<feature-name>.
  type:         feat fix chore docs refactor perf test ci build style revert
  feature-name: lowercase-kebab-case, what the change is about
  examples:     feat/date-picker   fix/drawer-focus   chore/bump-tokens
Rename it with:  git branch -m <type>/<feature-name>
MSG
exit 1

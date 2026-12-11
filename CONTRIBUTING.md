# Contributing

## Branches

Name a branch after the change: `<type>/<feature-name>`.

- `type`: one of `feat` `fix` `chore` `docs` `refactor` `perf` `test` `ci` `build` `style` `revert`
- `feature-name`: lowercase kebab-case, what the change is about

Examples: `feat/date-picker`, `fix/drawer-focus`, `chore/bump-tokens`.

`main`, `changeset-release/*` and `dependabot/*` are exempt. The pre-push hook and the
**PR conventions** workflow enforce this with `scripts/check-branch-name.sh`.

## Commits

[Conventional Commits](https://www.conventionalcommits.org/), checked by commitlint on every commit:

```
<type>(<optional scope>): <summary in the imperative, ≤ 100 chars>

<optional body: what changed and why>
```

Examples: `feat(react): add DatePicker`, `fix(tokens): raise tertiary text contrast`.

## Pull requests

- One feature or fix per PR, from its own `<type>/<feature-name>` branch into `main`.
- The **PR title is a Conventional Commit**: PRs are squash-merged and the title becomes the
  commit on `main`, which Changesets and the changelog read. The workflow checks it.
- Add a changeset (`pnpm changeset`) when a published package changes.

## Git hooks (lefthook)

Installed by `pnpm install`:

| Hook | Runs |
| --- | --- |
| `commit-msg` | commitlint |
| `pre-commit` | `@codepom/react` tests, when files under `packages/` are staged |
| `pre-push` | branch name, type-check, tests, package build |

Don't skip them with `--no-verify`; fix what they report.

# Git Workflow and Conventional Commits

The source of truth for branching, commit messages, pull requests and releases
on gba.dreamspace.academy, for human developers and for Claude Code alike.
Adapted from Viyanix's `docs/git-workflow.md`, without the staging tier: this
is a static site, and a pull request's CI build plus a local `npm run preview`
stand in for a staging server.

## Branch model

- **`main`**: production. A push to it builds the site and publishes it to
  https://gba.dreamspace.academy (`.github/workflows/deploy.yml`). Receives
  merges from `develop` or `hotfix/*` only.
- **`develop`**: integration, the default branch for new work. Deploys nothing;
  CI lints and builds it.
- **Supporting branches**, short-lived, deleted after merge:

| Prefix | Purpose | Source | Target | Example |
|---|---|---|---|---|
| `feature/` | New page, section or component | `develop` | `develop` | `feature/home-hero` |
| `bugfix/` | Non-urgent fix | `develop` | `develop` | `bugfix/nav-overflow-mobile` |
| `hotfix/` | Urgent fix to the live site | `main` | `main` + `develop` | `hotfix/broken-contact-link` |
| `chore/` | Tooling, dependencies | `develop` | `develop` | `chore/deps-refresh-2026-12` |
| `docs/` | Docs only | `develop` | `develop` | `docs/git-workflow` |

Branch names are kebab-case after the prefix.

## Day-to-day flow

```bash
git checkout develop && git pull origin develop
git checkout -b feature/home-hero
# ...work, commit often with Conventional Commits...
npm run lint && npm run build && npm run preview   # check it in the browser
git push -u origin feature/home-hero
gh pr create --base develop --title "feat(home): add hero section"
```

Merge with a **merge commit** (`gh pr merge <n> --merge --delete-branch`).
**Never squash or rebase-merge**: a squash folds many commits into one and
replaces signed commits; on `develop` -> `main` either one makes the branches
diverge. If GitHub refuses a merge commit, stop and ask.

Then clean up locally:

```bash
git checkout develop && git pull origin develop
git branch -d feature/home-hero
```

## Conventional Commits

```
<type>(<scope>): <subject>

<body>

<footer>
```

| Type | Use for |
|---|---|
| `feat` | Something a visitor can see: a page, section, component |
| `fix` | A bug fix |
| `docs` | Documentation only |
| `style` | Formatting, no behaviour change |
| `refactor` | Code change that is not a feature or fix |
| `perf` | Performance (image sizes, bundle size) |
| `test` | Tests |
| `chore` | Maintenance, dependencies |
| `ci` | Workflow files |
| `build` | Vite, TypeScript, package manager config |
| `revert` | Revert a previous commit |

**Scope** is the area touched, kebab-case: the page (`home`, `about`,
`contact`), or `layout`, `theme`, `components`, `assets`, `deps`, `ci`, `docs`.

- **Subject:** imperative ("add", not "added"), lowercase first letter, no
  trailing period, at most 72 characters.
- **Body:** optional; wrap at 72, say **why**, the diff shows what.
- **Footer:** `Closes #12`, `Refs #34`, `BREAKING CHANGE: ...`, `Co-Authored-By: ...`.

### Closing issues: one keyword per number

GitHub reads `<keyword> #<number>` as one unit, from commit messages and the
pull request **description**. It never reads the pull request title.

```
Closes #41, #43          # closes #41 only
Closes #41
Closes #43               # closes both
```

An issue closes when its commit reaches `main` (the default branch for
closing), so a fix stays open until the release merge.

## Pull requests

**Title:** Conventional Commits format, e.g. `feat(home): add hero section`.

**Description:**

```
## Summary
One or two sentences.

## Why
Context, the design reference or issue.

## How to test
npm ci && npm run build && npm run preview, then the pages to look at.

## Screenshots
Desktop and mobile, for any visual change.

## Related Issues
Closes #12

## Checklist
- [ ] `npm run lint` and `npm run build` pass locally
- [ ] Checked in the browser at desktop and mobile widths
- [ ] Matches the supplied design (colours, type, spacing)
- [ ] Every image has alt text; no broken links
```

**Review:** single-developer project, so self-merge is normal. What replaces
a second reviewer is the local build plus a browser check before the pull
request opens, and the `ci` check green after it. Resolve every review comment,
including automated ones, before merging.

## Releasing to the live site

1. Open a pull request `develop` -> `main`, titled `release: <what changed>`.
2. CI green, merge with a merge commit.
3. `deploy.yml` builds and publishes. Watch it with `gh run watch`, then load
   https://gba.dreamspace.academy and check the changed pages.

Tags (`vMAJOR.MINOR.PATCH`) are cut on `main` by hand, only when asked.

## Hard rules

- Never commit directly to `main` or `develop`.
- Never force-push a shared branch. Never skip hooks (`--no-verify`).
- Never push or open a pull request without explicit approval.
- Never commit secrets (`.env*` is git-ignored).

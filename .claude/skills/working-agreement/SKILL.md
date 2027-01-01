---
name: working-agreement
description: How to work on the Karka Thamizha Pathippagam codebase - branch from Development, never commit, ask questions until requirements are clear, run checks before handing back. Use at the start of every task in this repo.
---

# Karka Thamizha Pathippagam working agreement

Follow this on every task, however small.

## 1. Understand before building

- If anything in the request is unclear, **ask**. Keep asking until you and the developer
  share an understanding of what will be built. Don't fill gaps with assumptions.
- Ask related questions together, with suggested options and a recommended default.
- Read `CLAUDE.md` and the code you will touch before proposing changes.
- For anything bigger than a small fix, play back a short plan (what changes, where, what's
  out of scope) and wait for agreement.

## 2. Branching

- `Development` is the base branch. `main` is release only.
- Always start from an up-to-date `Development` and create a new branch:
  ```bash
  git checkout Development
  git pull
  git checkout -b feature/<short-kebab-description>   # or fix/…, chore/…, refactor/…
  ```
- Confirm the branch name with the developer before creating it.
- Never work directly on `Development` or `main`.

## 3. Commits belong to the developer

- **Do not run `git commit`, `git push`, `git merge`, `git rebase` or `git tag`.**
- Leave all changes uncommitted in the working tree so the developer can review the diff.
- If files need deleting or moving and you can't do it, list the exact paths for the developer.

## 4. Code standards

Follow the "Code rules" in `CLAUDE.md` and the `component-design` skill. In short:

- `const` arrow components with named exports. No `function` components, no `React.FC`.
- All types and interfaces in `src/types/` (props in `src/types/components/`).
- Reuse `components/ui`, `book`, `common` and `layout` before creating anything new.
- Tailwind with theme tokens only. Mobile first. Accessible.
- Icons: `react-icons/lu` for UI, `react-icons/fa6` for brand logos only.
- Data through services + TanStack Query hooks; URLs from `paths`; `storage` instead of `localStorage`.
- One `<Seo />` and one `<h1>` per page.

ESLint enforces most of these. Don't disable a rule to get past it; fix the code or ask.

## 5. Before you hand back

Run these and fix everything they report:

```bash
npm run typecheck
npm run lint
npm run build
```

Then check the change in the browser at **360px, 768px and 1280px** widths (no horizontal
scroll, keyboard navigation works for interactive parts) and in **light and dark** theme.

## 6. Report

Finish with:
- what changed (files and behaviour)
- anything not done, or done differently from what was asked, and why
- new `TODO(content|api|feature)` markers you added
- the commands the developer should run, if any

Keep it short. The developer reviews the diff for details.

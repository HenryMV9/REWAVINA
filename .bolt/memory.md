# Project memory

## Product intent & audience

- Project is "REWAVINA" — a static web app (HTML/CSS/JS with images and a build setup); source lives in GitHub repo `HenryMV9/REWAVINA` (main branch).
- User works across the Bolt workspace and edits/pushes via VS Code; expects the two to stay in sync.

## Brand personality & voice

- N/A yet.

## Visual design & UX direction

- N/A yet.

## Decisions, constraints & rationale

- Bolt workspace is **not connected** to GitHub; commits pushed from VS Code don't flow back automatically.
- Established sync workflow: user shares repo URL → assistant fetches fresh copy from GitHub and compares against workspace.
- Repo URL `https://github.com/HenryMV9/REWAVINA` is fetchable (public or accessible); workspace confirmed identical to `main` latest.
- `node_modules` is excluded from sync comparisons (auto-installed, not source).

## Open questions & assumptions

- Repo is currently treated as source of truth when VS Code commits land; unclear if user wants a two-way sync path or will also push from Bolt.
- Repeat syncs expected — user will signal when new VS Code pushes need pulling.
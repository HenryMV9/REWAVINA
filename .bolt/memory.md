# Project memory

## Product intent & audience

- User works across a Bolt workspace and a GitHub repository edited via VS Code; expects code to stay in sync between the two.

## Brand personality & voice

- N/A yet.

## Visual design & UX direction

- N/A yet.

## Decisions, constraints & rationale

- Bolt workspace is **not connected** to the user's GitHub repo; commits pushed from VS Code do not flow back into Bolt automatically.
- Sync options identified: paste changed files, share a public repo URL to fetch from, or continue work in Bolt and push from that side.

## Open questions & assumptions

- Which GitHub repo corresponds to this project (URL unknown, visibility unknown).
- Whether the user will adopt Bolt as the source of truth or wants a two-way sync path.
- Nature/size of the recent VS Code commits that need to land in Bolt.
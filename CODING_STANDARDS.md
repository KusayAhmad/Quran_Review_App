# Coding Standards

## Language & Documentation
- All code comments, PR descriptions, commit messages, and generated docs **must be in English**.
- For every non-trivial function/class/module, include purpose, inputs/outputs, and edge cases.
- Add short “How to use” notes in README sections when introducing new modules.

## Dependency & Version Policy
- Use the **latest stable** versions (prefer LTS). Check updates before adopting a lib.
- Pin via lockfiles; allow semver-compatible updates for non-breaking changes.
- Record version decisions and caveats in `DEV_NOTES.md`.
- Security: run audit on CI; do not merge PRs with unaddressed high/critical advisories.

## Review & PRs
- Follow Conventional Commits (e.g., `feat:`, `fix:`, `docs:`).
- Every PR must include:
  - **English explanation** of what/why/how,
  - migration notes if schemas/contracts changed,
  - dependency changes and upgrade notes.

## Testing & Quality
- Maintain unit tests for critical logic; update snapshots/fixtures when behavior changes.
- Keep linters/formatters green; no TODOs without a linked backlog item.
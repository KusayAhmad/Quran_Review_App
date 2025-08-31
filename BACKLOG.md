# Backlog (Source of Truth)
Legend: [ ] Open | [~] In Progress | [✓] Done
Priority: High(A) / Medium(B) / Low(C)
Each task includes: ID, Description, Deliverables, Acceptance, Dependencies.

## Sprint 0 — Setup (Priority A)

- [ ] **A0 — Project Bootstrap**
  - Description: Set up Firebase projects (dev/staging/prod), Flutter app, enable Firestore offline, link Crashlytics/Analytics/FCM.
  - Deliverables: Running Flutter app; Firebase configured; separate envs.
  - Acceptance: App builds on Android/iOS; test push notification received; Crashlytics visible.

- [ ] **A1 — Repo & Minimal CI/CD**
  - Description: GitHub Actions (lint/test/build); Firebase App Distribution channel.
  - Deliverables: CI workflows; “pilot” distribution channel.
  - Acceptance: Pipeline passes on PRs; test build artifact available.
- [ ] **A1.1 — Renovate/Dependabot**
  - Description: Configure Renovate (preferred) or Dependabot for npm/dart to propose dependency updates automatically.
  - Deliverables: Config file committed; first PRs for outdated deps appear.
  - Acceptance: Automated dependency PRs open with release notes and version diffs.

- [ ] **A1.2 — CI Outdated Checks**
  - Description: Add CI steps to surface outdated libs.
  - Deliverables: 
    - For Node: `pnpm|npm run outdated` (non-blocking info step).
    - For Dart/Flutter: `dart pub outdated` in CI logs.
  - Acceptance: CI prints a summary of outdated dependencies on each run.

- [ ] **A1.3 — English Explainers Gate**
  - Description: Enforce English explanations via PR template.
  - Deliverables: `.github/PULL_REQUEST_TEMPLATE.md` created.
  - Acceptance: Every PR includes English summary, dependencies section, and testing notes.
  
- [ ] **A2 — Memory Files**
  - Description: Create and initialize PROJECT_STATE.json, CHANGELOG.md, BACKLOG.md, ARCHITECTURE.md.
  - Deliverables: Files present and referenced in README.
  - Acceptance: On session start, AI reads and summarizes them.

## Sprint 1 — MVP (Auth + Surah Manager + Daily Wird)

- [ ] **A3 — Auth & Roles**
  - Description: Firebase Auth (email/password), custom claims (student/supervisor/admin), email verification, password reset.
  - Deliverables: Auth flows; claim assignment function/admin tooling.
  - Acceptance: Role-protected routes; verified emails; secure Firestore rules.

- [ ] **A4 — Surah Catalog**
  - Description: Seed 114 surahs (AR/EN/totalPages). Read-only.
  - Deliverables: Catalog in Firestore; UI with search/filter.
  - Acceptance: Writes to catalog blocked by rules.

- [ ] **A5 — Custom Lists (CRUD + Recurrence)**
  - Description: Create/edit/delete custom lists with daysOfWeek; attach surahs.
  - Deliverables: UI + Firestore schema + indexes.
  - Acceptance: A “Saturday” list saved and restored; queries performant.

- [ ] **A6 — Generate Today’s Wird**
  - Description: Cloud Function `POST /wird/generate` builds today’s wird from active lists; manual trigger and scheduled.
  - Deliverables: Function code + tests + API_CONTRACTS.md docs.
  - Acceptance: (uid,date) unique; items ordered; idempotent generation.

- [ ] **A7 — Daily Review UI**
  - Description: Today’s list view with checkbox, partial pages, progress bar, drag-reorder, swipe delete with Undo, “manual complete”.
  - Deliverables: Flutter screens; local/offline support.
  - Acceptance: 100% completion updates streaks/badges (stub now) and logs analyticsDaily.

- [ ] **A8 — Basic Stats**
  - Description: Totals (pages, days), last reviewed.
  - Deliverables: Stats screen; queries over analyticsDaily.
  - Acceptance: Accurate for sample data.

- [ ] **A9 — Notifications (Basic)**
  - Description: One daily reminder per user; Cloud Scheduler + FCM; quiet hours.
  - Deliverables: Preference screen; function + scheduler job.
  - Acceptance: Reminders arrive at configured time; toggle on/off works.

- [ ] **A10 — i18n + RTL**
  - Description: Arabic/English, full RTL support, ICU pluralization.
  - Deliverables: Language toggle; persisted preference.
  - Acceptance: UI mirrors correctly in RTL; strings localized.

## Sprint 2 — Supervision, Gamification, Scale to ~1,000

- [ ] **B1 — Supervisor: Groups & Invites**
  - Description: Create group, join via code, manage membership.
  - Deliverables: UI + rules + functions.
  - Acceptance: Student joins by code; appears in group list.

- [ ] **B2 — Supervisor Dashboard**
  - Description: KPIs (completion %, streaks, missed days), time filters; CSV/PDF export.
  - Deliverables: React+TS dashboard (Firebase Hosting) + export function.
  - Acceptance: Valid for sample data; download works via signed URL.

- [ ] **B3 — Notes & Nudges**
  - Description: Supervisor notes on students; send nudges via FCM.
  - Deliverables: Notes collection; FCM integration; UI.
  - Acceptance: Notes are timestamped; nudges received by target students.

- [ ] **B4 — Gamification v1**
  - Description: Badges/levels + streaks; group leaderboard.
  - Deliverables: Badge criteria in `badges.criteria` (json); UI for earned badges.
  - Acceptance: Awards granted automatically; leaderboard renders correctly.

- [ ] **B5 — Offline Conflict Handling**
  - Description: Last-write-wins + server reconciliation; conflict hints in UI.
  - Deliverables: Offline tests; retry/backoff.
  - Acceptance: No hot documents; offline flows stable.

## Sprint 3 — Smart Features & Pre-Migration

- [ ] **C1 — Smart Suggestions**
  - Description: Recommend under-reviewed surahs; quick-add UX.
  - Deliverables: Heuristic function; UI chips.
  - Acceptance: Suggestions update with history; opt-out exists.

- [ ] **C2 — Adaptive Reminders**
  - Description: Reminder timing based on completion likelihood (heuristics).
  - Deliverables: Scoring function; scheduler integration.
  - Acceptance: Improved open/completion vs fixed reminder (tracked metric).

- [ ] **C3 — Pre-Migration Contracts**
  - Description: Define API facade and event bus contracts; strangler-fig plan; optional dual-write PoC.
  - Deliverables: ARCHITECTURE.md + API_CONTRACTS.md updates; PoC code.
  - Acceptance: Contracts ready for NestJS/PG/Redis migration.

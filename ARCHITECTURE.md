# Architecture Overview
- Mobile: Flutter 3.x, Riverpod/Bloc, Material 3, RTL/LTR.
- Backend (pilot): Firebase Auth (custom claims), Firestore (offline), Cloud Functions (Node/TS), Cloud Storage, FCM, Cloud Scheduler, Firebase Hosting (React+TS admin).
- Upgrade path: API Facade + Event Bus → NestJS microservices (PostgreSQL, Redis), keep client contracts stable (strangler-fig).
- Engineering standards and policies are defined in **[CODING_STANDARDS.md](./CODING_STANDARDS.md)** and are mandatory for all changes (English explanations, latest stable deps, testing, security/GDPR). CI enforces these rules.

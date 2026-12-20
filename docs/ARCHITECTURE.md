# Xenova Academia — System Architecture

Version: 1.0
Status: Approved architectural baseline

## 1. Architecture Overview

Xenova Academia uses a lightweight client-server architecture.

The React application provides the user interface and communicates with Firebase services. Netlify hosts the production application.

## 2. Application Layer

Technologies:
- React
- JavaScript
- Vite
- React Router
- CSS3

Responsibilities:
- Render application screens.
- Manage navigation.
- Validate user input.
- Maintain application state.
- Display loading, success and error states.
- Coordinate calls to application services.

## 3. Authentication Layer

Firebase Authentication provides:
- Email and password authentication.
- Google authentication.
- Email verification.
- Password recovery.
- Session management.

Protected features require an authenticated session.

## 4. Data Layer

Cloud Firestore stores:
- Student profiles.
- University records.
- Programme records.
- Admission verification records.
- Syllabus information.
- Study plans.
- Academic progress.
- Saved research.

Student-owned records must be isolated by authenticated user identity.

Curated academic reference records are read-only to ordinary students.

## 5. Application Modules

The application is divided into independent feature modules:

- Authentication.
- Onboarding.
- Dashboard.
- Study planner.
- Syllabus tracker.
- University explorer.
- Course explorer.
- Admission verification.
- Comparison.
- Saved research.
- Academic progress.
- Administration.

Each module should have clear responsibilities and avoid unnecessary dependencies on other modules.

## 6. Data Access Architecture

Components must not contain scattered direct database operations.

Use dedicated service modules for:
- Authentication operations.
- Student profile operations.
- Study plan operations.
- University and programme queries.
- Syllabus queries.
- Admission verification queries.
- Progress tracking.
- Saved research.

All database operations must be governed by Firestore security rules.

## 7. Administrative Security

Administrative privileges must never be granted through client-controlled profile fields.

Administrative authorisation must be based on a trusted provisioning process and enforced through Firestore security rules.

Ordinary users must not be able to create or modify administrator records.

## 8. Account Deletion

The MVP uses a client-driven, resumable account-deletion process.

Requirements:
- Require recent authentication.
- Maintain a predictable registry of user-owned data paths.
- Delete user-owned records in bounded batches.
- Preserve progress between batches.
- Handle network failures and quota exhaustion.
- Delete the Firebase Authentication account only after data deletion succeeds.
- Never report successful deletion prematurely.

The client must not assume it can discover arbitrary Firestore subcollections dynamically.

## 9. Offline Architecture

Offline functionality is selective.

Default:
- Firestore memory cache.

Optional:
- Persistent cache on explicitly trusted devices.
- IndexedDB for selected public reference information.
- Service worker caching for the application shell.

Account switching requires a controlled logout and full-reload lifecycle.

Cached information must display its freshness status where relevant.

## 10. Hosting and Deployment

Netlify:
- Hosts the production frontend.
- Provides HTTPS.
- Serves the built application.
- Supports deployment from GitHub.

GitHub:
- Stores source code.
- Tracks changes.
- Maintains project history.

Firebase:
- Provides authentication and database services.

The MVP must not depend on paid server infrastructure.

## 11. Environment Configuration

Frontend Firebase configuration may use Vite environment variables.

VITE-prefixed variables are exposed to the browser and must never contain private credentials.

No service-account private key may be committed to GitHub or placed in frontend environment variables.

## 12. Performance Architecture

- Load feature code only when necessary.
- Avoid unnecessary dependencies.
- Optimise Firestore queries.
- Use pagination for large datasets.
- Avoid repeatedly downloading static information.
- Keep images and assets compressed.
- Minimise unnecessary application re-renders.

## 13. Error Handling

Every major service operation must handle:
- Network failures.
- Authentication failures.
- Permission errors.
- Missing records.
- Invalid user input.
- Firestore quota exhaustion.
- Offline conditions.

Failed writes must never be presented as successfully saved.

## 14. Architectural Principles

1. Separation of concerns.
2. Least-privilege security.
3. Minimal dependencies.
4. Mobile-first performance.
5. Traceable academic information.
6. Resumable critical operations.
7. Clear service boundaries.
8. Documented technical decisions.

---

Xenova Studios
Build. Innovate. Inspire.

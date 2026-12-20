# Xenova Academia — Testing

## Per-feature test categories
1. Normal operation
2. Invalid input
3. Missing information
4. Slow internet
5. No internet
6. Authentication failures
7. Unauthorised access
8. Mobile responsiveness
9. Data persistence
10. Error recovery

## Phase-specific test matrices
- Authentication (Phase 4)
- Onboarding (Phase 5)
- Timetable generator (Phase 7)
- Offline and account switching (Phase 12)
- Account deletion (backend phase)
- Admin privilege escalation (Phase 13)

## Required outcomes
See Phase 0 addendum for the explicit test outcomes for:
- Interrupted account deletion
- Retry partial deletion
- Background job timeout
- Auth deletion failure
- Logout with pending offline writes
- Shared-device account switching
- Secret exposure during build
- Netlify credit exhaustion
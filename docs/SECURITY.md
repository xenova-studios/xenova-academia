# Xenova Academia — Security

## Authentication
- Firebase Authentication (email/password + Google)
- Email verification required before sensitive actions
- Re-authentication required for account deletion

## Authorisation
- Administrator records: `administrators/{uid}` document existence
- Collection writes: `allow write: if false` for all clients
- Bootstrap: first administrator created via Firebase Console only
- Admin provisioning/revocation via trusted backend only

## Data access rules
- Students read/write only their own documents
- Curated collections (universities, programmes, syllabuses, etc.) are read-only to students
- Covered in detail in Phase 4

## Account deletion
- Job-based async deletion with bounded batches and string-ID cursors
- Auth deletion is the last step
- Status polling authenticated with a separate single-purpose deletion-status token
- Quota-aware: pauses on `RESOURCE_EXHAUSTED`, resumes after UTC reset

## Secret handling
- No service-account key created at launch (client-driven deletion avoids it)
- No secrets in `VITE_*` variables
- See `ARCHITECTURE.md` and `DEPLOYMENT.md`
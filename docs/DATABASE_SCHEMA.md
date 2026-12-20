# Xenova Academia — Database Schema

Version: 1.0
Status: Proposed schema baseline

## 1. General Principles

- Use Firestore document IDs consistently.
- Keep student-owned data isolated by authenticated UID.
- Separate curated academic data from private student data.
- Avoid unnecessary duplication.
- Use timestamps for record creation and updates.
- Store academic sessions explicitly.
- Validate all writes through security rules.

## 2. Proposed Collections

### users/{uid}
Student profile and onboarding information.

Fields:
- uid
- displayName
- email
- educationLevel
- examinationGoals
- intendedCourseId
- preferredUniversityIds
- subjects
- studyAvailability
- createdAt
- updatedAt

### universities/{universityId}
Curated institution directory.

Fields:
- name
- institutionType
- state
- location
- officialWebsite
- recognitionStatus
- sourceReferences
- lastVerifiedAt
- createdAt
- updatedAt

### programmes/{programmeId}
Institution-specific academic programmes.

Fields:
- universityId
- programmeName
- courseCategory
- availabilityStatus
- academicSession
- sourceReferences
- lastVerifiedAt
- updatedAt

### admission_requirements/{requirementId}
Admission requirement claims.

Fields:
- universityId
- programmeId
- claimType
- claimValue
- academicSession
- sourceId
- verificationStatus
- dateChecked
- reviewerNotes
- createdAt
- updatedAt

### sources/{sourceId}
Official and supporting information sources.

Fields:
- title
- url
- sourceType
- publicationDate
- dateChecked
- reliabilityNotes

### verification_records/{recordId}
History of verification activities.

Fields:
- targetType
- targetId
- previousStatus
- newStatus
- sourceId
- reviewerId
- notes
- createdAt

### syllabuses/{syllabusId}
Curated syllabus records.

Fields:
- examinationType
- subjectId
- academicSession
- sourceId
- version
- lastVerifiedAt

### subjects/{subjectId}
Subject directory.

Fields:
- name
- examinationTypes
- description

### topics/{topicId}
Syllabus topic records.

Fields:
- syllabusId
- subjectId
- title
- description
- order
- subtopics

## 3. Student-Owned Collections

Student-owned data must be scoped to the authenticated user.

Proposed structure:

users/{uid}/study_plans/{planId}
users/{uid}/study_sessions/{sessionId}
users/{uid}/student_progress/{progressId}
users/{uid}/saved_universities/{savedId}
users/{uid}/saved_programmes/{savedId}
users/{uid}/research_history/{researchId}
users/{uid}/notifications/{notificationId}

## 4. Administrative Records

### administrators/{uid}

Fields:
- role
- assignedAt
- assignedBy
- active

Only a trusted provisioning process may create, update or remove these records.

## 5. Deletion Registry

Maintain an explicit USER_OWNED_PATHS registry in application code.

Every new student-owned collection must be added to this registry and included in account-deletion tests.

Do not assume the client can dynamically discover arbitrary subcollections.

## 6. Data Integrity

- Validate required fields.
- Reject invalid document ownership.
- Prevent ordinary users from editing curated university records.
- Prevent students from assigning themselves administrator privileges.
- Use server timestamps where supported.
- Preserve verification history.
- Avoid overwriting existing records without appropriate checks.

## 7. Indexing

Create Firestore indexes only when required by actual queries.

Document each required composite index in the project documentation.

## 8. Security

Firestore security rules must enforce:
- Authentication.
- User ownership.
- Role-based administrative access.
- Read-only student access to curated academic data.
- Validated data structures.
- Restricted deletion operations.

This schema is a starting design. Final field definitions and indexes must be validated during implementation.

---

Xenova Studios

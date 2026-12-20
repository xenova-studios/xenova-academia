# XENOVA ACADEMIA
## Product Specification

Version: 1.0
Status: Approved — Phase 0

---

## 1. Product Overview

Xenova Academia is a free Nigerian academic planning and university intelligence platform developed by Xenova Studios.

Its purpose is to help Nigerian students prepare for examinations, manage their academic progress, explore higher institutions and make informed admission decisions using reliable and traceable information.

## 2. Target Audience

- Secondary-school students.
- JAMB, WAEC and NECO candidates.
- University applicants.
- Students researching courses and institutions.

## 3. Business Model

The platform will be completely free.

There will be:
- No subscriptions.
- No premium tiers.
- No compulsory payments.
- No paid AI dependency in the MVP.

## 4. Core Modules

### 4.1 Public Landing Page
A public introduction to the platform, its features and its purpose.

### 4.2 Authentication
- Email and password registration.
- Google sign-in.
- Email verification.
- Password reset.
- Logout.
- Protected application routes.

### 4.3 Student Onboarding
Collect relevant academic information, including:
- Education level.
- Examination goals.
- Subjects.
- Academic strengths and weaknesses.
- Intended course.
- Preferred universities.
- Study availability.

### 4.4 Student Dashboard
A central overview of the student's study plan, academic progress, saved research and relevant activities.

### 4.5 Study Planner
Generate personalised study timetables using:
- Available study hours.
- Subject priorities.
- Academic weaknesses.
- Examination dates.
- Revision requirements.
- Break periods.

Students must be able to edit, regenerate, save and track their plans.

### 4.6 Syllabus Tracker
Provide subject syllabuses, topics and progress tracking using appropriately sourced academic information.

### 4.7 University Explorer
Provide nationwide coverage of recognised Nigerian higher institutions.

Institution directory coverage is a launch requirement. Programme information and verified admission claims may expand progressively with transparent coverage reporting.

### 4.8 Course Explorer
Allow students to explore university programmes and relevant academic information.

### 4.9 Admission Verification
Admission information must:
- Identify its source.
- Display its academic session.
- Include its last-checked date.
- Show its verification status.
- Distinguish official requirements from unverified information.
- Disclose conflicting information.

Never invent admission requirements, cut-off marks, fees or deadlines.

### 4.10 University Comparison
Allow students to compare institutions and programmes using available, sourced information.

### 4.11 Saved Research
Allow students to save universities, programmes and useful research.

### 4.12 Academic Progress
Track study activity, syllabus completion and relevant academic progress.

### 4.13 Administration
Provide authorised administrators with tools to manage curated academic information and verification records.

### 4.14 Offline Functionality
Support selected offline features, including saved timetables and appropriate public reference information.

Offline data must be clearly identified when it may be outdated.

## 5. Information Sources

Priority sources include:

- JAMB: https://jamb.gov.ng/
- JAMB IBASS: https://eligibility.jamb.gov.ng/
- NUC: https://enuc.nuc.gov.ng/nus
- WAEC: https://waecnigeria.org/
- NECO: https://neco.gov.ng/
- Official university publications.

Source accessibility does not automatically establish permission to scrape or redistribute information.

## 6. Verification Standards

Admission information must have:
- Institution.
- Programme.
- Claim type and value.
- Academic session.
- Source title and URL.
- Publication date, where available.
- Date checked.
- Verification status.
- Reviewer notes.
- Verification history.

Supported statuses:
- Verified.
- Cross-checked.
- Under review.
- Outdated.
- Unverified.

Institutional recognition, programme approval, JAMB eligibility and university-specific admission requirements must be treated as separate claims.

## 7. Technology Stack

- React.
- JavaScript.
- Vite.
- React Router.
- CSS3.
- Firebase Authentication.
- Cloud Firestore.
- Netlify.
- GitHub.
- Progressive Web App technologies for selected offline features.

## 8. Security and Privacy

- Authentication required for protected student features.
- Student records restricted to their authenticated account.
- Curated academic reference data is read-only to students.
- Administrative write access is restricted.
- Sensitive credentials must never be committed to GitHub.
- Firestore security rules must be tested.
- Account deletion must use a documented, resumable client-driven process for user-owned data.
- Account switching must not expose another student's cached information.

## 9. Design Direction

The interface should be:
- Professional.
- Modern.
- Mobile-first.
- Responsive.
- Accessible.
- Lightweight.

Visual direction:
- Dark charcoal and black foundations.
- Restrained purple and lavender accents.
- Clean typography.
- Clear navigation.
- Minimal unnecessary animation.

Avoid excessive neon, gaming aesthetics and graphics-heavy effects.

## 10. Performance Requirements

The platform must remain usable on modest devices and slower internet connections.

Priorities:
- Small initial bundle.
- Optimised assets.
- Minimal dependencies.
- Efficient Firestore queries.
- Responsive loading states.
- Appropriate error handling.
- Limited unnecessary network requests.

## 11. MVP Boundaries

The initial release includes the core modules described above.

Future possibilities:
- AI research assistant.
- Computer-based testing.
- Scholarship discovery.
- Application tracking.
- Advanced academic analytics.

These are not dependencies for the initial MVP.

## 12. Development Principles

1. Research before implementation.
2. Use reliable sources.
3. Do not fabricate academic information.
4. Prioritise security and privacy.
5. Avoid unnecessary paid services.
6. Test each major feature.
7. Maintain clear documentation.
8. Use Git for version control.
9. Keep implementation lightweight.
10. Obtain approval at major development checkpoints.

---

Developed by Xenova Studios.
Build. Innovate. Inspire.

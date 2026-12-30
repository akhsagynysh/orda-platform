# ORDA Platform — Product Specification v1

## Product vision
ORDA is a multilingual, multi-organization education operating platform. It connects learners, parents, teachers and school teams in one secure environment. The product manages the complete learning cycle from diagnostic assessment to measurable outcomes.

## Product principles
- One identity, role-aware workspaces and a consistent design system.
- Learning outcomes and operational transparency are first-class data.
- Kazakh, Russian and English are supported from the data and interface layers.
- Mobile-first responsive web application; PWA capability before native apps.
- Minors' data is protected through least-privilege access and parent/guardian relationships.
- AI assists learning and staff workflows; it does not silently make high-impact decisions.
- Multi-tenancy is designed in from the beginning.

## User roles
Learner, Parent/Guardian, Teacher, Administrator, Director, HR/Staff, Superadmin. A user may hold more than one role, scoped to an organization, branch, cohort or learner relationship.

## Core MVP scope
1. Identity: sign in, sign out, password reset, session management, invitations.
2. Organizations: organization, branch, academic year, groups and membership.
3. Learning catalogue: subjects, courses, programs, modules, lessons and resources.
4. Learning delivery: enrollments, lesson completion, assignments, submissions, tests and attempts.
5. Scheduling: timetable, lesson events, teacher and room allocation.
6. Attendance: present, absent, late, excused; correction history.
7. Progress: topic mastery, assessment results, activity timeline and learner reports.
8. Parent link: verified guardian-to-learner relationship and scoped visibility.
9. Administration: learner/teacher records, group membership, schedules and basic operational dashboard.
10. Notifications: in-app notification centre and email-ready event model.
11. Audit: record sensitive changes and administrative actions.

## Later releases
- Billing, invoices, payment gateway and reconciliation.
- HRM: staff files, onboarding, leave, performance and payroll exports.
- Advanced analytics, KPI and retention cohorts.
- Live video integrations and classroom tools.
- AI tutor with curated ORDA knowledge, safety policies and teacher oversight.
- Content authoring studio, certificates, external integrations and native mobile apps.

## Learning lifecycle
1. Learner is enrolled in a program and assigned to a group.
2. Teacher or platform assigns a diagnostic assessment.
3. Diagnostic results identify strengths and gaps.
4. Teacher confirms or adjusts an individual learning plan.
5. Learner studies lessons and resources, attends sessions and submits practice.
6. Assessments capture attempts, answers, scores and feedback.
7. Progress aggregates completion, mastery and attendance.
8. Parent and learner see role-appropriate reports.
9. Teacher reviews gaps and assigns remedial learning.
10. Program completion is recorded against explicit completion criteria.

## Non-functional requirements
- Security: secure password hashing, secure HTTP-only cookies, CSRF protection where applicable, rate limits, input validation, secrets only on server.
- Privacy: data minimization, explicit guardian relationship, export/deletion workflows subject to legal retention, audit trails.
- Reliability: automated database backups, health checks, structured logs and error monitoring.
- Performance: pagination, indexed tenant-scoped queries, caching only where safe.
- Accessibility: keyboard navigation, semantic HTML, readable contrast and responsive layouts.
- Localization: translation keys; no user-facing copy hard-coded into business logic.

## MVP acceptance criteria
- A user can authenticate and only access permitted organization-scoped data.
- Admin can create a learner, teacher, group, course and enrollment.
- Teacher can schedule a lesson, mark attendance, publish an assignment and review a submission.
- Learner can access assigned lessons, submit work and see own progress.
- Guardian can see linked learner's attendance, assignments and progress but cannot access unrelated learners.
- Director can see organization-level operational summaries.
- Critical mutations create audit events.
- The application works on mobile and desktop in KZ/RU/EN.

## Out of scope for MVP
Real payment processing, payroll calculation, video conferencing infrastructure, autonomous AI grading, medical/psychological services and public marketplace functionality.

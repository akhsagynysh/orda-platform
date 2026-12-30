# ORDA Platform — User Flows v1

## Authentication and onboarding
1. User opens ORDA and selects interface language (KZ/RU/EN).
2. User signs in using email/phone and password or accepts an invitation.
3. Server validates credentials and creates a secure session.
4. User selects an available organization/workspace if they belong to more than one.
5. Server resolves roles and scopes; the correct dashboard opens.
6. First-time user completes only the profile fields required for their role.

## Learner journey
1. Learner sees today's schedule, upcoming tasks and progress snapshot.
2. Learner opens an assigned course and module.
3. Learner studies a lesson/resource and marks lesson complete where appropriate.
4. Learner completes practice or submits an assignment.
5. Learner receives teacher feedback or an assessment result.
6. Progress view updates from recorded learning events and assessment outcomes.

## Parent journey
1. Parent signs in and sees only verified linked learners.
2. Parent selects a learner.
3. Parent sees attendance, schedule, due assignments, progress and teacher feedback.
4. Parent opens a report with date range and course context.
5. Parent contacts the institution through approved communication channels.

## Teacher journey
1. Teacher sees assigned groups and today's timetable.
2. Teacher opens a lesson and confirms the roster.
3. Teacher records attendance; changes after submission are audited.
4. Teacher publishes lesson materials and assignments.
5. Teacher reviews submissions, adds rubric-based feedback and scores.
6. Teacher views group and learner progress, then assigns follow-up practice.

## Administrator journey
1. Admin opens organization dashboard.
2. Admin manages learners, parents, teachers, groups and enrollments.
3. Admin builds timetable while checking teacher/group conflicts.
4. Admin monitors attendance, pending work and operational exceptions.
5. Admin exports permitted reports; export is logged.

## Director journey
1. Director views organization-wide enrollment, attendance, learning progress and staff load.
2. Director drills down by branch, program, group and period.
3. Director reviews trends and exceptions, not unrestricted private content.
4. Director assigns follow-up tasks or delegates action to an admin.

## HR/staff journey
1. Staff member accesses only internal modules granted to their role.
2. HR maintains staff profile, employment documents, onboarding and leave requests.
3. Manager reviews assigned approvals and staff KPI summaries.
4. Every sensitive HR record access and mutation is permission-checked and audited.

## Assessment and remediation flow
Diagnostic → topic-level results → teacher review → learning plan → practice → formative assessment → feedback → reassessment → progress update.

## Key system states
- Enrollment: pending, active, paused, completed, withdrawn.
- Assignment: draft, published, due, closed, archived.
- Submission: draft, submitted, late, reviewed, returned.
- Attendance: present, absent, late, excused.
- Lesson: draft, published, archived.
- User: invited, active, suspended, deactivated.

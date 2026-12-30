# ORDA Platform — Core Data Model v1

## Design rules
- PostgreSQL as the system of record.
- Every tenant-owned entity carries `organization_id`, and branch-scoped entities may also carry `branch_id`.
- Use UUID primary keys, UTC timestamps, explicit status fields and soft deletion only where retention policy requires it.
- Index all foreign keys and common tenant-scoped filters.
- Enforce tenant isolation in service authorization and, where appropriate, PostgreSQL row-level security.
- Store files in object storage; persist metadata and access policy in PostgreSQL.

## Core entities
- Organization(id, name, slug, status, default_locale, timezone)
- Branch(id, organization_id, name, address, status)
- User(id, email, phone, password_hash, status, locale, last_login_at)
- Membership(id, organization_id, user_id, status)
- Role(id, organization_id nullable, code, name)
- Permission(id, code, description)
- RolePermission(role_id, permission_id)
- MembershipRole(membership_id, role_id, scope_type, scope_id)
- LearnerProfile(id, user_id, date_of_birth, grade, metadata)
- StaffProfile(id, user_id, employee_code, job_title, branch_id)
- GuardianLink(id, guardian_user_id, learner_user_id, relationship, verification_status)
- AcademicYear(id, organization_id, name, starts_on, ends_on, status)
- Subject(id, organization_id, name, code)
- Program(id, organization_id, title, description, status)
- Course(id, organization_id, subject_id, title, description, locale, status)
- CourseModule(id, course_id, title, position)
- Lesson(id, module_id, title, content_type, content_ref, duration_minutes, position, status)
- Group(id, organization_id, branch_id, academic_year_id, name, status)
- GroupTeacher(id, group_id, teacher_user_id, starts_on, ends_on)
- Enrollment(id, organization_id, learner_user_id, group_id, program_id, status, starts_on, ends_on)
- ScheduleEvent(id, organization_id, group_id, teacher_user_id, starts_at, ends_at, room, status)
- Attendance(id, schedule_event_id, learner_user_id, status, marked_by, marked_at)
- Assignment(id, course_id, group_id, title, instructions, due_at, status)
- Submission(id, assignment_id, learner_user_id, submitted_at, content_ref, status)
- Assessment(id, course_id, title, kind, max_score, status)
- AssessmentAttempt(id, assessment_id, learner_user_id, score, started_at, submitted_at, reviewed_by)
- ProgressRecord(id, learner_user_id, course_id, topic_id nullable, completion, mastery, source, recorded_at)
- Notification(id, user_id, type, title, body, read_at, created_at)
- AuditEvent(id, organization_id nullable, actor_user_id, action, resource_type, resource_id, metadata, created_at)

## Relationships
- User has many organization Memberships.
- Membership has scoped roles.
- GuardianLink connects one guardian to one learner after verification.
- Organization owns branches, courses, programs, groups and academic years.
- Group has learners through Enrollment and teachers through GroupTeacher.
- Course contains ordered modules and lessons.
- ScheduleEvent links a group, teacher, time and optional room.
- Attendance links a schedule event to each learner.
- Assignment belongs to a course and group; Submission belongs to one learner and assignment.
- Assessment has many attempts.
- ProgressRecord is an event-derived snapshot/history, not a manually editable percentage field.

## Integrity constraints
- Unique organization slug.
- Unique membership per user and organization.
- Unique attendance per schedule event and learner.
- Unique enrollment identity per learner/group/program according to business policy.
- Prevent overlapping active teacher/group timetable slots through transactional conflict checks.
- Parent visibility requires verified GuardianLink.
- Tenant IDs must match across all related records.
- Use immutable audit events for sensitive actions.

## Later domains
Finance: Invoice, InvoiceLine, Payment, Refund, LedgerEntry.
HR: EmploymentRecord, StaffDocument, LeaveRequest, Approval, KPIRecord.
AI: AIConversation, AIMessage, KnowledgeSource, AIUsageEvent, SafetyReview.
Communications: MessageThread, Message, Announcement, NotificationPreference.

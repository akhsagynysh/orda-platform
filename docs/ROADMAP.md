# ORDA Platform — Delivery Roadmap v1

## Phase 0 — Foundation and product definition
- Confirm product specification, roles, journeys and core data model.
- Establish repository conventions, environments, CI and secrets policy.
- Choose a single maintainable application architecture.
**Exit:** approved baseline docs and deployable app skeleton.

## Phase 1 — Identity and organization core
- Responsive application shell and localization.
- Authentication, password reset and secure sessions.
- Organization, branch, membership, role and permission management.
- Tenant-scoped API and audit events.
**Exit:** users can sign in and see only authorized workspace data.

## Phase 2 — Learning core
- Programs, courses, modules, lessons and content metadata.
- Groups, enrollments and teacher assignment.
- Schedule and attendance.
- Assignments, submissions, assessments and feedback.
**Exit:** one end-to-end learning cycle works for learner and teacher.

## Phase 3 — Parent and management workspaces
- Verified guardian links.
- Parent learner overview and reports.
- Admin operations dashboard.
- Director analytics baseline.
**Exit:** parent, admin and director journeys work with tested access boundaries.

## Phase 4 — Finance and staff operations
- Invoices and payment records; integrate a payment provider only after compliance review.
- HR profiles, documents, leave and approvals.
- Operational KPI and exports.
**Exit:** finance and HR modules work under separate permissions.

## Phase 5 — ORDA AI
- Secure server-side model gateway.
- Curated knowledge retrieval, prompt/version management and usage limits.
- Learner tutor, teacher assistant and admin knowledge assistant.
- Safety controls, age-appropriate responses and auditability.
**Exit:** AI features are real integrations with measurable cost and safety controls.

## Phase 6 — Scale and mobile
- PWA installation and offline-safe selected experiences.
- Native apps if product usage validates the investment.
- Performance, observability, backups, disaster recovery and penetration testing.
- Multi-organization onboarding and integrations.

## Engineering quality gates
- Type checking and linting in CI.
- Unit tests for domain rules and authorization.
- Integration tests for tenant isolation and key workflows.
- End-to-end tests for learner, teacher, parent and admin journeys.
- Database migrations reviewed and reversible where feasible.
- No secrets committed to source control.
- No feature described as operational until its backend, persistence and authorization are implemented.

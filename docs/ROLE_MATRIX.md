# ORDA Platform — Role and Permission Matrix v1

## Authorization model
Use RBAC with scoped relationships (organization, branch, group, learner). Deny by default. A role alone never grants cross-organization access. Check authorization on the server for every protected operation.

| Capability | Learner | Parent | Teacher | Admin | Director | HR/Staff | Superadmin |
|---|---:|---:|---:|---:|---:|---:|---:|
| View own profile | CRUD* | R linked | R own | R org | R org | R own | R platform |
| View learning content | assigned | linked summary | assigned groups | org | org | — | platform |
| Submit assignments | own | — | — | — | — | — | — |
| Review submissions | — | — | assigned groups | limited | oversight | — | — |
| View attendance | own | linked | assigned groups | org | org | — | platform |
| Mark attendance | — | — | assigned groups | org | oversight | — | — |
| Manage learners | — | — | limited assigned | org | oversight | — | platform |
| Manage staff | — | — | — | limited | org | HR scope | platform |
| Manage courses/groups | — | — | own content* | org | org | — | platform |
| View finance | own invoices* | linked invoices* | — | org | org | finance scope* | platform |
| Manage organization | — | — | — | delegated | org | — | platform |
| Manage platform tenants | — | — | — | — | — | — | platform |

R = read, CRUD = create/read/update/delete within own permitted scope. Asterisks indicate capabilities requiring explicit product policy and may be restricted in MVP.

## Role definitions
- Learner: own profile, enrollments, schedule, lessons, assignments, test attempts, progress and notifications.
- Parent/Guardian: explicitly linked learners only; view progress, attendance, schedule, teacher feedback and permitted billing data.
- Teacher: assigned groups and learners; lesson content, schedule, attendance, assignments, submissions and feedback.
- Administrator: day-to-day operations for assigned organization/branch; learner and staff records, groups, schedules, attendance and operational reporting.
- Director: organization-wide read access to operational and financial dashboards; delegated approvals and oversight.
- HR/Staff: only assigned internal modules and records; HR access must not imply access to learner academic or financial data.
- Superadmin: platform tenancy, global configuration, support and audit access. Access to tenant content should be exceptional, justified and audited.

## Sensitive boundaries
- Parent access requires a verified guardian relationship; never infer it from shared surname or contact details.
- Teachers see only assigned cohorts and necessary learner information.
- HR records are isolated from academic records.
- Financial data is limited to authorized finance/admin roles and permitted parent accounts.
- Superadmin access to tenant content is break-glass, logged and time-limited where possible.
- Role assignment, permission changes, exports and deletion actions are audited.

## Permission naming convention
`resource.action`, for example `learner.read`, `attendance.mark`, `course.publish`. Add scope checks independently of the permission string.

import { NextResponse } from "next/server";
import { currentUser, rolesOf, canManage } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET() {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const organizationId = user.memberships[0]?.organizationId;
  if (!organizationId) return NextResponse.json({ error: "No workspace" }, { status: 403 });

  const [learners, teachers, courses, groups, assignments, events] = await Promise.all([
    db.learnerProfile.count({
      where: {
        user: {
          memberships: {
            some: {
              organizationId,
              roles: { some: { code: "LEARNER" } }
            }
          }
        }
      }
    }),
    db.membershipRole.count({ where: { code: "TEACHER", membership: { organizationId } } }),
    db.course.findMany({ where: { organizationId }, include: { modules: true } }),
    db.group.findMany({ where: { organizationId }, include: { _count: { select: { enrollments: true } } } }),
    db.assignment.findMany({
      where: { course: { organizationId } },
      include: { course: true, _count: { select: { submissions: true } } },
      orderBy: { createdAt: "desc" },
      take: 10
    }),
    db.scheduleEvent.findMany({
      where: { group: { organizationId }, startsAt: { gte: new Date(Date.now() - 86400000) } },
      include: { group: true },
      orderBy: { startsAt: "asc" },
      take: 10
    })
  ]);

  return NextResponse.json({
    stats: { learners, teachers, courses: courses.length, groups: groups.length },
    courses, groups, assignments, events,
    roles: rolesOf(user),
    admin: canManage(user)
  });
}
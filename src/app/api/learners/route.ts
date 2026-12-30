import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/lib/db";
import { currentUser, canManage } from "@/lib/auth";

export async function GET() {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const organizationId = user.memberships[0]?.organizationId;
  if (!organizationId) return NextResponse.json({ error: "No workspace" }, { status: 403 });

  const rows = await db.learnerProfile.findMany({
    where: {
      user: {
        memberships: {
          some: {
            organizationId,
            roles: { some: { code: "LEARNER" } }
          }
        }
      }
    },
    include: {
      user: true,
      enrollments: { where: { group: { organizationId } }, include: { group: true } }
    },
    orderBy: { user: { name: "asc" } },
    take: 200
  });

  return NextResponse.json(rows.map(row => ({
    id: row.id,
    name: row.user.name,
    email: row.user.email,
    grade: row.grade,
    groups: row.enrollments.map(enrollment => enrollment.group.name)
  })));
}

export async function POST(req: Request) {
  const user = await currentUser();
  if (!user || !canManage(user)) return NextResponse.json({ error: "Нет доступа" }, { status: 403 });
  const organizationId = user.memberships[0]?.organizationId;
  if (!organizationId) return NextResponse.json({ error: "No workspace" }, { status: 403 });

  try {
    const body = z.object({
      name: z.string().trim().min(2).max(120),
      email: z.string().trim().email().max(254).transform(value => value.toLowerCase()),
      password: z.string().min(8).max(128),
      grade: z.string().trim().max(30).optional()
    }).parse(await req.json());

    const existing = await db.user.findUnique({ where: { email: body.email }, select: { id: true } });
    if (existing) return NextResponse.json({ error: "Пользователь с таким email уже существует" }, { status: 409 });

    const learner = await db.user.create({
      data: {
        name: body.name,
        email: body.email,
        passwordHash: await bcrypt.hash(body.password, 12),
        memberships: {
          create: {
            organizationId,
            roles: { create: { code: "LEARNER" } }
          }
        },
        learnerProfile: { create: { grade: body.grade || null } }
      },
      select: { id: true, name: true, email: true }
    });

    await db.auditEvent.create({
      data: {
        organizationId,
        actorId: user.id,
        action: "learner.create",
        resource: "Learner",
        resourceId: learner.id
      }
    });

    return NextResponse.json(learner, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Не удалось создать ученика. Проверьте данные." }, { status: 400 });
  }
}
// app/api/notifications/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest } from "@/src/server/middlewares/auth";
import { prisma } from "@/src/server/db";

export async function GET(req: NextRequest) {
  const user = await getUserFromRequest(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const notes = await prisma.notification.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" } });
  return NextResponse.json(notes);
}

export async function PATCH(req: NextRequest) {
  const user = await getUserFromRequest(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await req.json();
  const updated = await prisma.notification.updateMany({ where: { id, userId: user.id }, data: { read: true } });
  return NextResponse.json(updated);
}

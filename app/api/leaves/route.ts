// app/api/leaves/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest } from "@/src/server/middlewares/auth";
import * as leaveService from "@/src/server/services/leaveService";
import { applyLeaveSchema } from "@/src/server/validators/leave";

export async function POST(req: NextRequest) {
  const user = await getUserFromRequest(req);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = applyLeaveSchema.safeParse(body);

  if (!parsed.success) {
    // Flatten the Zod errors
    const errors = parsed.error.flatten();
    // Convert fieldErrors into a readable string
    const messages = Object.entries(errors.fieldErrors)
      .flatMap(([field, msgs]) => msgs.map(msg => `${field}: ${msg}`))
      .join(", ");

    return NextResponse.json({ error: messages || "Invalid input" }, { status: 422 });
  }

  try {
    const created = await leaveService.createLeaveApplication(
      user.id,
      parsed.data.leaveTypeId,
      parsed.data.startDate,
      parsed.data.endDate,
      parsed.data.reason
    );
    return NextResponse.json(created, { status: 201 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Something went wrong" }, { status: 400 });
  }
}


export async function GET(req: NextRequest) {
  const user = await getUserFromRequest(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const leaves = await leaveService.getLeavesForUser(user.id);
  return NextResponse.json(leaves);
}

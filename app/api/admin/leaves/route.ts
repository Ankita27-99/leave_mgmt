// app/api/admin/leaves/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest } from "@/src/server/middlewares/auth";
import * as adminService from "@/src/server/services/adminService";

export async function GET(req: NextRequest) {
  const user = await getUserFromRequest(req);
  if (!user || user.role !== "ADMIN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const leaves = await adminService.listAllLeaves();
  return NextResponse.json(leaves);
}

export async function PATCH(req: NextRequest) {
  const user = await getUserFromRequest(req);
  if (!user || user.role !== "ADMIN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const body = await req.json();
  const { leaveId, status } = body;
  try {
    const updated = await adminService.updateLeaveStatus(user.id, leaveId, status);
    return NextResponse.json(updated);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}

export async function POST(req: NextRequest) {
  const user = await getUserFromRequest(req);
  // Optionally restrict to employees only if needed
  if (!user || user.role !== "EMPLOYEE") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const body = await req.json();
  const { startDate, endDate, leaveType, reason } = body;
  try {
    // Adjust function and parameters as per your adminService implementation
    const created = await adminService.createLeaveRequest({
      userId: user.id,
      startDate,
      endDate,
      leaveType,
      reason,
    });
    return NextResponse.json(created, { status: 201 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}


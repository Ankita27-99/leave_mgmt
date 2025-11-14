// src/server/services/leaveService.ts
import { prisma } from "../db";
import { LeaveStatus } from "@prisma/client";

export async function createLeaveApplication(userId: string, leaveTypeId: string, startDateISO: string, endDateISO: string, reason: string) {
  const start = new Date(startDateISO);
  const end = new Date(endDateISO);
  if (end < start) throw new Error("endDate must be >= startDate");

  // overlap check (pending or approved)
  const overlap = await prisma.leaveApplication.findFirst({
    where: {
      userId,
      AND: [
        { startDate: { lte: end } },
        { endDate: { gte: start } }
      ],
      status: { in: [LeaveStatus.PENDING, LeaveStatus.APPROVED] }
    }
  });
  if (overlap) throw new Error("Leave overlaps existing leave");

  const app = await prisma.leaveApplication.create({
    data: {
      userId,
      leaveTypeId,
      startDate: start,
      endDate: end,
      reason,
      status: LeaveStatus.PENDING,
    }
  });

  await prisma.notification.create({
    data: {
      userId,
      title: "Leave submitted",
      message: `Your leave from ${start.toDateString()} to ${end.toDateString()} is submitted.`,
    }
  });

  return app;
}

export async function getLeavesForUser(userId: string) {
  return prisma.leaveApplication.findMany({
    where: { userId },
    include: { leaveType: true },
    orderBy: { createdAt: "desc" }
  });
}

// src/server/services/adminService.ts
import { prisma } from "../db";
import { LeaveStatus } from "@prisma/client";

export async function listAllLeaves() {
  return prisma.leaveApplication.findMany({
    include: { user: true, leaveType: true },
    orderBy: { createdAt: "desc" }
  });
}

export async function createLeaveRequest({
  userId,
  startDate,
  endDate,
  leaveType,
  reason,
}: {
  userId: string;
  startDate: Date;
  endDate: Date;
  leaveType: string; // Or match your enum/model type
  reason: string;
}) {
  const created = await prisma.leaveApplication.create({
    data: {
      userId,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      leaveTypeId: leaveType, // Adjust field if your schema differs
      reason,
      status: "PENDING", // Or LeaveStatus.PENDING if you use enums
    },
  });
  return created;
}


export async function updateLeaveStatus(adminId: string, leaveId: string, status: LeaveStatus) {
  const leave = await prisma.leaveApplication.findUnique({ where: { id: leaveId } });
  if (!leave) throw new Error("Leave not found");
  if (leave.status !== LeaveStatus.PENDING) throw new Error("Only pending leaves can be updated");

  const updated = await prisma.leaveApplication.update({
    where: { id: leaveId },
    data: { status }
  });

  // If approved, calculate days and update balance
  if (status === LeaveStatus.APPROVED) {
    const days = Math.ceil((leave.endDate.getTime() - leave.startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    await prisma.leaveBalance.upsert({
      where: { userId: leave.userId },
      update: {
        taken: { increment: days },
        remaining: { decrement: days },
      },
      create: {
        userId: leave.userId,
        total: 18,
        taken: days,
        remaining: 18 - days,
      }
    });
  }

  await prisma.notification.create({
    data: {
      userId: leave.userId,
      title: `Leave ${status}`,
      message: `Your leave from ${leave.startDate.toDateString()} to ${leave.endDate.toDateString()} was ${status.toLowerCase()}.`
    }
  });

  return updated;
}

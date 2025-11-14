// src/server/validators/leave.ts
import { z } from "zod";

export const applyLeaveSchema = z.object({
  leaveTypeId: z.string().min(1),
  startDate: z.string().refine(s => !isNaN(Date.parse(s)), "Invalid startDate"),
  endDate: z.string().refine(s => !isNaN(Date.parse(s)), "Invalid endDate"),
  reason: z.string().min(5).max(1000),
});

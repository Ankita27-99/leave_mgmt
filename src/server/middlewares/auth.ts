// src/server/middlewares/auth.ts
import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";
import { prisma } from "../db";

const JWT_SECRET = process.env.JWT_SECRET || "devsecret";

export type CurrentUser = {
  id: string;
  role: "ADMIN" | "EMPLOYEE";
  email: string;
  name: string;
};

export async function getUserFromRequest(req: NextRequest): Promise<CurrentUser | null> {
  const auth = req.headers.get("authorization") || "";
  if (!auth.startsWith("Bearer ")) return null;
  const token = auth.split(" ")[1];
  try {
    const payload = jwt.verify(token, JWT_SECRET) as { userId: string };
    const user = await prisma.user.findUnique({ where: { id: payload.userId } });
    if (!user) return null;
    return { id: user.id, role: user.role, email: user.email, name: user.name };
  } catch (e) {
    return null;
  }
}

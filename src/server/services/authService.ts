// src/server/services/authService.ts
import { prisma } from "../db";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "devsecret";

export async function login(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    throw new Error("User not found");
  }

  // 🔥 Plain-text password comparison (no bcrypt)
  if (user.password !== password) {
    throw new Error("Invalid password");
  }

  const token = jwt.sign(
    { userId: user.id, role: user.role },
    JWT_SECRET,
    { expiresIn: "8h" }
  );

  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
  };
}

export async function register(name: string, email: string, password: string) {
  // Store password as plain text for now (for testing only)
  const user = await prisma.user.create({
    data: { name, email, password },
  });
  return user;
}

// app/api/auth/route.ts
import { NextRequest, NextResponse } from "next/server";
import { login } from "@/src/server/services/authService";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { email, password } = body;
  try {
    const data = await login(email, password);
    return NextResponse.json(data);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 401 });
  }
}

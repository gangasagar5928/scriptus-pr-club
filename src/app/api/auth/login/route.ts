import { NextRequest, NextResponse } from "next/server";
import { checkAdminCredentials, createSessionToken, SESSION_COOKIE_NAME } from "@/lib/auth";
import { addLogEntry } from "@/lib/store";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    if (!checkAdminCredentials(email, password)) {
      return NextResponse.json({ error: "Invalid admin credentials" }, { status: 401 });
    }

    const token = createSessionToken(email);
    addLogEntry("LOGIN", `Admin user ${email} logged in successfully`, email);

    const response = NextResponse.json({ success: true, message: "Authentication successful" });
    const isHttps = req.nextUrl.protocol === "https:";
    response.cookies.set({
      name: SESSION_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: isHttps,
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return response;
  } catch (error) {
    return NextResponse.json({ error: "Authentication failed" }, { status: 500 });
  }
}

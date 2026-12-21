import { NextRequest, NextResponse } from "next/server";
import { getDatabase, saveDatabase, addLogEntry } from "@/lib/store";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";

export async function GET() {
  const db = getDatabase();
  return NextResponse.json({ content: db.content });
}

export async function POST(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!verifySessionToken(token)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const updatedContent = await req.json();
    const db = getDatabase();
    db.content = { ...db.content, ...updatedContent };
    saveDatabase(db);
    addLogEntry("CONTENT_UPDATE", "Updated website content and responsibilities section");
    return NextResponse.json({ success: true, content: db.content });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update content" }, { status: 500 });
  }
}

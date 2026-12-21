import { NextRequest, NextResponse } from "next/server";
import { getDatabase, saveDatabase, addLogEntry } from "@/lib/store";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";

export async function GET() {
  const db = getDatabase();
  return NextResponse.json({ settings: db.settings, logs: db.logs || [] });
}

export async function POST(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!verifySessionToken(token)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const updatedSettings = await req.json();
    const db = getDatabase();
    db.settings = { ...db.settings, ...updatedSettings };
    saveDatabase(db);
    addLogEntry("SETTINGS_UPDATE", `Updated settings: registration state is '${db.settings.registrationStatus}'`);
    return NextResponse.json({ success: true, settings: db.settings });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 });
  }
}

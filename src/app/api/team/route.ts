import { NextRequest, NextResponse } from "next/server";
import { getDatabase, saveDatabase, addLogEntry } from "@/lib/store";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";
import { TeamMember } from "@/types";

export async function GET(req: NextRequest) {
  const db = getDatabase();
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const publishedOnly = searchParams.get("published") === "true";

  let list = db.members || [];
  if (category) {
    list = list.filter((m) => m.category === category);
  }
  if (publishedOnly) {
    list = list.filter((m) => m.published);
  }

  list.sort((a, b) => a.order - b.order);
  return NextResponse.json({ members: list });
}

export async function POST(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!verifySessionToken(token)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { action, member, memberId, orderMap } = body;
    const db = getDatabase();

    if (action === "create") {
      const newMember: TeamMember = {
        ...member,
        id: `member-${Date.now()}`,
        order: (db.members.length > 0 ? Math.max(...db.members.map((m) => m.order)) + 1 : 1),
        published: member.published ?? true,
      };
      db.members.push(newMember);
      saveDatabase(db);
      addLogEntry("TEAM_CREATE", `Added team member: ${newMember.name} (${newMember.category})`);
      return NextResponse.json({ success: true, member: newMember, members: db.members });
    }

    if (action === "update") {
      const idx = db.members.findIndex((m) => m.id === member.id);
      if (idx === -1) {
        return NextResponse.json({ error: "Member not found" }, { status: 404 });
      }
      db.members[idx] = { ...db.members[idx], ...member };
      saveDatabase(db);
      addLogEntry("TEAM_UPDATE", `Updated team member: ${member.name}`);
      return NextResponse.json({ success: true, member: db.members[idx], members: db.members });
    }

    if (action === "delete") {
      const target = db.members.find((m) => m.id === memberId);
      db.members = db.members.filter((m) => m.id !== memberId);
      saveDatabase(db);
      addLogEntry("TEAM_DELETE", `Removed team member: ${target?.name || memberId}`);
      return NextResponse.json({ success: true, members: db.members });
    }

    if (action === "reorder") {
      // orderMap is Record<string, number> mapping id to order
      if (orderMap) {
        db.members.forEach((m) => {
          if (orderMap[m.id] !== undefined) {
            m.order = orderMap[m.id];
          }
        });
        db.members.sort((a, b) => a.order - b.order);
        saveDatabase(db);
        addLogEntry("TEAM_REORDER", "Updated team member display order");
      }
      return NextResponse.json({ success: true, members: db.members });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: "Operation failed" }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { db } from "@/db";
import { updates } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function GET() {
  try {
    const list = await db.select().from(updates).orderBy(desc(updates.createdAt));
    return NextResponse.json(list);
  } catch {
    return NextResponse.json([]);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, content, category, isImportant } = body;

    if (!title || !content) {
      return NextResponse.json(
        { error: "Title and content are required" },
        { status: 400 }
      );
    }

    const result = await db.insert(updates).values({
      title,
      content,
      category: category || "general",
      isImportant: isImportant || false,
    }).returning();

    return NextResponse.json(result[0]);
  } catch (error) {
    console.error("Update creation error:", error);
    return NextResponse.json(
      { error: "Failed to create update" },
      { status: 500 }
    );
  }
}

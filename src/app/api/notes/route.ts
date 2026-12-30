import { NextResponse } from "next/server";
import { db } from "@/db";
import { notes } from "@/db/schema";
import { desc, eq, and } from "drizzle-orm";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const classLevel = url.searchParams.get("class");
    const board = url.searchParams.get("board");

    let query;
    if (classLevel && board && board !== "all") {
      query = db
        .select()
        .from(notes)
        .where(and(eq(notes.classLevel, classLevel), eq(notes.board, board)))
        .orderBy(desc(notes.createdAt));
    } else if (classLevel) {
      query = db
        .select()
        .from(notes)
        .where(eq(notes.classLevel, classLevel))
        .orderBy(desc(notes.createdAt));
    } else {
      query = db.select().from(notes).orderBy(desc(notes.createdAt));
    }

    const list = await query;
    return NextResponse.json(list);
  } catch {
    return NextResponse.json([]);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description, subject, classLevel, board, fileName, downloadUrl, fileSize } = body;

    if (!title || !subject || !classLevel || !board || !fileName || !downloadUrl) {
      return NextResponse.json(
        { error: "Required fields missing" },
        { status: 400 }
      );
    }

    const result = await db.insert(notes).values({
      title,
      description: description || null,
      subject,
      classLevel,
      board,
      fileName,
      downloadUrl,
      fileSize: fileSize || null,
    }).returning();

    return NextResponse.json(result[0]);
  } catch (error) {
    console.error("Note creation error:", error);
    return NextResponse.json(
      { error: "Failed to create note" },
      { status: 500 }
    );
  }
}

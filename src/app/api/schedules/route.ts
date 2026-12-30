import { NextResponse } from "next/server";
import { db } from "@/db";
import { schedules } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const list = await db.select().from(schedules).where(eq(schedules.isActive, true));
    return NextResponse.json(list);
  } catch {
    return NextResponse.json([]);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, subject, teacher, classLevel, board, dayOfWeek, startTime, endTime } = body;

    if (!title || !subject || !teacher || !classLevel || !board || !dayOfWeek || !startTime || !endTime) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    const result = await db.insert(schedules).values({
      title,
      subject,
      teacher,
      classLevel,
      board,
      dayOfWeek,
      startTime,
      endTime,
    }).returning();

    return NextResponse.json(result[0]);
  } catch (error) {
    console.error("Schedule creation error:", error);
    return NextResponse.json(
      { error: "Failed to create schedule" },
      { status: 500 }
    );
  }
}

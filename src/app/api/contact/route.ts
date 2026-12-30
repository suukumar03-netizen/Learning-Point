import { NextResponse } from "next/server";
import { db } from "@/db";
import { contactInquiries } from "@/db/schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, classLevel, board, message } = body;

    if (!name || !phone) {
      return NextResponse.json(
        { error: "Name and phone are required" },
        { status: 400 }
      );
    }

    await db.insert(contactInquiries).values({
      name,
      phone,
      email: email || null,
      classLevel: classLevel || null,
      board: board || null,
      message: message || null,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to submit enquiry" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const inquiries = await db.select().from(contactInquiries);
    return NextResponse.json(inquiries);
  } catch {
    return NextResponse.json([]);
  }
}

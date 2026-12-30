import { NextResponse } from "next/server";
import { db } from "@/db";
import { schedules, updates, notes } from "@/db/schema";

export async function POST() {
  try {
    // Seed sample schedules
    await db.insert(schedules).values([
      {
        title: "Arts - Drawing & Painting",
        subject: "Arts",
        teacher: "Abhishek Kumar Singh",
        classLevel: "10",
        board: "WB",
        dayOfWeek: "Monday",
        startTime: "10:00 AM",
        endTime: "11:30 AM",
      },
      {
        title: "Science - Physics",
        subject: "Science",
        teacher: "Krishna Pandey",
        classLevel: "10",
        board: "CBSE",
        dayOfWeek: "Monday",
        startTime: "12:00 PM",
        endTime: "1:30 PM",
      },
      {
        title: "Commerce - Accountancy",
        subject: "Commerce",
        teacher: "Sachin Ray",
        classLevel: "11",
        board: "WB",
        dayOfWeek: "Tuesday",
        startTime: "10:00 AM",
        endTime: "11:30 AM",
      },
      {
        title: "Science - Chemistry",
        subject: "Science",
        teacher: "Krishna Pandey",
        classLevel: "11",
        board: "CBSE",
        dayOfWeek: "Wednesday",
        startTime: "10:00 AM",
        endTime: "11:30 AM",
      },
      {
        title: "Arts - Art History",
        subject: "Arts",
        teacher: "Abhishek Kumar Singh",
        classLevel: "12",
        board: "ICSE",
        dayOfWeek: "Thursday",
        startTime: "2:00 PM",
        endTime: "3:30 PM",
      },
      {
        title: "Commerce - Business Studies",
        subject: "Commerce",
        teacher: "Sachin Ray",
        classLevel: "12",
        board: "WB",
        dayOfWeek: "Friday",
        startTime: "10:00 AM",
        endTime: "11:30 AM",
      },
      {
        title: "Science - Biology",
        subject: "Science",
        teacher: "Krishna Pandey",
        classLevel: "12",
        board: "CBSE",
        dayOfWeek: "Saturday",
        startTime: "10:00 AM",
        endTime: "11:30 AM",
      },
    ]);

    // Seed sample updates
    await db.insert(updates).values([
      {
        title: "Welcome to Learning Point App!",
        content: "We are excited to launch our new Learning Point app. Download notes, check schedules, and stay updated with all announcements. Welcome aboard!",
        category: "general",
        isImportant: true,
      },
      {
        title: "New Batch Starting for Class 10 & 12",
        content: "New batches for Class 10 and 12 are starting soon for WB Board, CBSE, and ICSE. Limited seats available. Contact us for admission.",
        category: "admission",
        isImportant: false,
      },
      {
        title: "Follow us on Instagram",
        content: "Stay connected with Learning Point! Follow our Instagram page @learning00point for daily updates, study tips, and more.",
        category: "general",
        isImportant: false,
      },
    ]);

    // Seed sample notes
    await db.insert(notes).values([
      {
        title: "Mathematics - Chapter 1: Real Numbers",
        description: "Complete notes with solved examples for Real Numbers",
        subject: "Mathematics",
        classLevel: "10",
        board: "WB",
        fileName: "maths-ch1-real-numbers.pdf",
        downloadUrl: "https://github.com/learning00point/notes/raw/main/class-10/wb-board/maths-ch1-real-numbers.pdf",
        fileSize: "1.2 MB",
      },
      {
        title: "Science - Chapter 1: Chemical Reactions",
        description: "Detailed notes on Chemical Reactions and Equations",
        subject: "Science",
        classLevel: "10",
        board: "CBSE",
        fileName: "science-ch1-chemical-reactions.pdf",
        downloadUrl: "https://github.com/learning00point/notes/raw/main/class-10/cbse/science-ch1-chemical-reactions.pdf",
        fileSize: "1.8 MB",
      },
      {
        title: "Accountancy - Introduction",
        description: "Basic concepts of Accountancy for Class 11",
        subject: "Commerce",
        classLevel: "11",
        board: "WB",
        fileName: "accountancy-intro.pdf",
        downloadUrl: "https://github.com/learning00point/notes/raw/main/class-11/wb-board/accountancy-intro.pdf",
        fileSize: "950 KB",
      },
    ]);

    return NextResponse.json({ success: true, message: "Seed data created successfully" });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json(
      { error: "Failed to seed data" },
      { status: 500 }
    );
  }
}

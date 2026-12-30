import Link from "next/link";
import { db } from "@/db";
import { notes } from "@/db/schema";
import { eq, and, desc } from "drizzle-orm";
import NotesClient from "./NotesClient";

export default async function NotesPage({
  searchParams,
}: {
  searchParams: Promise<{ class?: string; board?: string }>;
}) {
  const params = await searchParams;
  const selectedClass = params.class || "10";
  const selectedBoard = params.board || "all";

  let notesList: {
    id: number;
    title: string;
    description: string | null;
    subject: string;
    classLevel: string;
    board: string;
    fileName: string;
    downloadUrl: string;
    fileSize: string | null;
    downloadCount: number | null;
    createdAt: Date | null;
  }[] = [];

  try {
    if (selectedBoard === "all") {
      notesList = await db
        .select()
        .from(notes)
        .where(eq(notes.classLevel, selectedClass))
        .orderBy(desc(notes.createdAt));
    } else {
      notesList = await db
        .select()
        .from(notes)
        .where(and(eq(notes.classLevel, selectedClass), eq(notes.board, selectedBoard)))
        .orderBy(desc(notes.createdAt));
    }
  } catch {
    // Table may not exist yet
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-navy-950 to-navy-800 text-white px-4 pt-8 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-gold-500 rounded-full blur-3xl" />
        </div>
        <Link href="/" className="inline-flex items-center gap-1 text-navy-200 text-sm mb-4">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back
        </Link>
        <h1 className="text-2xl font-bold relative">📚 Study Notes</h1>
        <p className="text-navy-200 text-sm mt-1 relative">Download notes for your class & board</p>
      </div>

      {/* Content */}
      <div className="px-4 -mt-6 pb-8">
        <NotesClient
          initialClass={selectedClass}
          initialBoard={selectedBoard}
          initialNotes={notesList}
        />
      </div>
    </div>
  );
}

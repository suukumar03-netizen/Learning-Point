"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface Note {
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
}

const classes = ["10", "11", "12"];
const boards = [
  { label: "All", value: "all" },
  { label: "WB Board", value: "WB" },
  { label: "CBSE", value: "CBSE" },
  { label: "ICSE", value: "ICSE" },
];

const subjectIcons: Record<string, string> = {
  Mathematics: "🔢",
  Physics: "⚛️",
  Chemistry: "🧪",
  Biology: "🧬",
  English: "📖",
  Bengali: "📝",
  Hindi: "📝",
  History: "🏛️",
  Geography: "🌍",
  "Political Science": "⚖️",
  Economics: "📊",
  Accountancy: "🧮",
  "Business Studies": "💼",
  Commerce: "💰",
  Arts: "🎨",
  Science: "🔬",
  default: "📄",
};

export default function NotesClient({
  initialClass,
  initialBoard,
  initialNotes,
}: {
  initialClass: string;
  initialBoard: string;
  initialNotes: Note[];
}) {
  const [selectedClass, setSelectedClass] = useState(initialClass);
  const [selectedBoard, setSelectedBoard] = useState(initialBoard);
  const router = useRouter();

  const handleClassChange = (cls: string) => {
    setSelectedClass(cls);
    router.push(`/notes?class=${cls}&board=${selectedBoard}`);
  };

  const handleBoardChange = (board: string) => {
    setSelectedBoard(board);
    router.push(`/notes?class=${selectedClass}&board=${board}`);
  };

  const getSubjectIcon = (subject: string) => {
    return subjectIcons[subject] || subjectIcons.default;
  };

  // Group notes by subject
  const groupedNotes = initialNotes.reduce<Record<string, Note[]>>((acc, note) => {
    if (!acc[note.subject]) {
      acc[note.subject] = [];
    }
    acc[note.subject].push(note);
    return acc;
  }, {});

  return (
    <div>
      {/* Class Selector */}
      <div className="bg-white rounded-xl shadow-sm border border-navy-50 p-3 mb-4">
        <label className="text-xs font-semibold text-navy-900 mb-2 block">Select Class</label>
        <div className="flex gap-2">
          {classes.map((cls) => (
            <button
              key={cls}
              onClick={() => handleClassChange(cls)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                selectedClass === cls
                  ? "bg-navy-900 text-white"
                  : "bg-navy-50 text-navy-700 hover:bg-navy-100"
              }`}
            >
              Class {cls}
            </button>
          ))}
        </div>
      </div>

      {/* Board Selector */}
      <div className="bg-white rounded-xl shadow-sm border border-navy-50 p-3 mb-4">
        <label className="text-xs font-semibold text-navy-900 mb-2 block">Select Board</label>
        <div className="flex gap-2">
          {boards.map((board) => (
            <button
              key={board.value}
              onClick={() => handleBoardChange(board.value)}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-colors ${
                selectedBoard === board.value
                  ? "bg-gold-500 text-navy-950"
                  : "bg-gold-50 text-gold-700 hover:bg-gold-100"
              }`}
            >
              {board.label}
            </button>
          ))}
        </div>
      </div>

      {/* Notes List */}
      {Object.keys(groupedNotes).length > 0 ? (
        <div className="space-y-4">
          {Object.entries(groupedNotes).map(([subject, subjectNotes]) => (
            <div key={subject}>
              <h3 className="text-sm font-bold text-navy-900 mb-2 flex items-center gap-1.5">
                <span>{getSubjectIcon(subject)}</span>
                {subject}
              </h3>
              <div className="space-y-2">
                {subjectNotes.map((note) => (
                  <a
                    key={note.id}
                    href={note.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 bg-white rounded-lg p-3 border border-navy-50 shadow-sm active:scale-[0.99] transition-transform"
                  >
                    <div className="w-10 h-10 bg-navy-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-navy-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-navy-900 truncate">{note.title}</h4>
                      {note.description && (
                        <p className="text-xs text-slate-500 truncate">{note.description}</p>
                      )}
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] text-navy-400">{note.fileName}</span>
                        {note.fileSize && (
                          <span className="text-[10px] text-slate-400">• {note.fileSize}</span>
                        )}
                      </div>
                    </div>
                    <div className="flex-shrink-0 w-8 h-8 bg-gold-500 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-navy-900" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                      </svg>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl p-8 text-center shadow-sm border border-navy-50">
          <span className="text-4xl">📂</span>
          <h3 className="text-base font-semibold text-navy-900 mt-3">No Notes Available Yet</h3>
          <p className="text-sm text-slate-500 mt-1">
            Notes for Class {selectedClass}
            {selectedBoard !== "all" ? ` (${selectedBoard})` : ""} will be uploaded soon.
          </p>
          <p className="text-xs text-slate-400 mt-3">
            Check back regularly for updates!
          </p>
        </div>
      )}

      {/* GitHub Notes Info */}
      <div className="mt-6 bg-navy-50 rounded-xl p-4 border border-navy-100">
        <div className="flex items-start gap-3">
          <span className="text-xl">💡</span>
          <div>
            <h4 className="text-sm font-semibold text-navy-900">Notes Updates</h4>
            <p className="text-xs text-slate-600 mt-1">
              New notes are added regularly. Follow us on Instagram{" "}
              <a
                href="https://instagram.com/learning00point"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold-600 font-medium"
              >
                @learning00point
              </a>{" "}
              to get notified when new study materials are uploaded.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import { db } from "@/db";
import { updates } from "@/db/schema";
import { desc } from "drizzle-orm";

export default async function UpdatesPage() {
  let updatesList: {
    id: number;
    title: string;
    content: string;
    category: string | null;
    isImportant: boolean | null;
    createdAt: Date | null;
  }[] = [];

  try {
    updatesList = await db.select().from(updates).orderBy(desc(updates.createdAt));
  } catch {
    // Table may not exist yet
  }

  const categoryIcons: Record<string, string> = {
    exam: "📝",
    holiday: "🎉",
    event: "🎊",
    result: "📊",
    admission: "🎓",
    general: "📢",
  };

  const categoryColors: Record<string, string> = {
    exam: "bg-orange-50 border-orange-200",
    holiday: "bg-green-50 border-green-200",
    event: "bg-purple-50 border-purple-200",
    result: "bg-blue-50 border-blue-200",
    admission: "bg-gold-50 border-gold-200",
    general: "bg-navy-50 border-navy-100",
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-navy-950 to-navy-800 text-white px-4 pt-8 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-gold-500 rounded-full blur-3xl" />
        </div>
        <Link href="/" className="inline-flex items-center gap-1 text-navy-200 text-sm mb-4">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back
        </Link>
        <h1 className="text-2xl font-bold relative">🔔 Updates & Notices</h1>
        <p className="text-navy-200 text-sm mt-1 relative">Stay updated with latest announcements</p>
      </div>

      {/* Updates */}
      <div className="px-4 -mt-6 pb-8">
        {updatesList.length > 0 ? (
          <div className="space-y-3">
            {updatesList.map((update) => {
              const cat = update.category || "general";
              return (
                <div
                  key={update.id}
                  className={`rounded-xl overflow-hidden shadow-sm border ${
                    update.isImportant
                      ? "bg-red-50 border-red-200 ring-1 ring-red-200"
                      : categoryColors[cat] || categoryColors.general
                  }`}
                >
                  {update.isImportant && (
                    <div className="bg-red-500 text-white px-4 py-1 text-xs font-bold flex items-center gap-1">
                      <span>🚨</span> IMPORTANT
                    </div>
                  )}
                  <div className="p-4">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl flex-shrink-0">
                        {update.isImportant ? "🚨" : categoryIcons[cat] || "📢"}
                      </span>
                      <div className="flex-1">
                        <h3 className="text-sm font-bold text-navy-900">{update.title}</h3>
                        <p className="text-sm text-slate-600 mt-1 whitespace-pre-line">{update.content}</p>
                        <div className="flex items-center gap-2 mt-2">
                          {update.createdAt && (
                            <span className="text-[10px] text-slate-400">
                              {new Date(update.createdAt).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                          )}
                          <span className="text-[10px] bg-white/60 text-slate-500 px-1.5 py-0.5 rounded capitalize">
                            {cat}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-xl p-8 text-center shadow-sm border border-navy-50">
            <span className="text-4xl">📋</span>
            <h3 className="text-base font-semibold text-navy-900 mt-3">No Updates Yet</h3>
            <p className="text-sm text-slate-500 mt-1">
              Updates, notices and announcements will appear here.
            </p>
            <p className="text-xs text-slate-400 mt-3">
              Follow us on Instagram for quick updates!
            </p>
            <a
              href="https://instagram.com/learning00point"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-lg px-4 py-2 text-sm font-medium mt-4 active:scale-[0.98] transition-transform"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              @learning00point
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

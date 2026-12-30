import Link from "next/link";
import { db } from "@/db";
import { schedules } from "@/db/schema";
import { eq } from "drizzle-orm";

const daysOrder = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const dayEmojis: Record<string, string> = {
  Monday: "📅",
  Tuesday: "📅",
  Wednesday: "📅",
  Thursday: "📅",
  Friday: "📅",
  Saturday: "📅",
  Sunday: "🌟",
};

const subjectColors: Record<string, string> = {
  Arts: "bg-purple-100 text-purple-700 border-purple-200",
  Science: "bg-blue-100 text-blue-700 border-blue-200",
  Commerce: "bg-green-100 text-green-700 border-green-200",
  Mathematics: "bg-orange-100 text-orange-700 border-orange-200",
  English: "bg-pink-100 text-pink-700 border-pink-200",
  default: "bg-navy-100 text-navy-700 border-navy-200",
};

interface Schedule {
  id: number;
  title: string;
  subject: string;
  teacher: string;
  classLevel: string;
  board: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  isActive: boolean | null;
  createdAt: Date | null;
}

export default async function SchedulePage() {
  let scheduleList: Schedule[] = [];
  try {
    scheduleList = await db.select().from(schedules).where(eq(schedules.isActive, true));
  } catch {
    // Table may not exist yet
  }

  // Group by day
  const groupedByDay = daysOrder.reduce<Record<string, Schedule[]>>((acc, day) => {
    const daySchedules = scheduleList.filter((s) => s.dayOfWeek === day);
    if (daySchedules.length > 0) {
      acc[day] = daySchedules.sort((a, b) => a.startTime.localeCompare(b.startTime));
    }
    return acc;
  }, {});

  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-navy-950 to-navy-800 text-white px-4 pt-8 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-40 h-40 bg-gold-500 rounded-full blur-3xl" />
        </div>
        <Link href="/" className="inline-flex items-center gap-1 text-navy-200 text-sm mb-4">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back
        </Link>
        <h1 className="text-2xl font-bold relative">📅 Class Schedule</h1>
        <p className="text-navy-200 text-sm mt-1 relative">
          Today is {today}
        </p>
      </div>

      {/* Schedule Content */}
      <div className="px-4 -mt-6 pb-8">
        {Object.keys(groupedByDay).length > 0 ? (
          <div className="space-y-4">
            {Object.entries(groupedByDay).map(([day, daySchedules]) => (
              <div
                key={day}
                className={`bg-white rounded-xl shadow-sm border overflow-hidden ${
                  day === today ? "border-gold-400 ring-2 ring-gold-200" : "border-navy-50"
                }`}
              >
                <div
                  className={`px-4 py-2.5 flex items-center gap-2 ${
                    day === today
                      ? "bg-gold-500 text-navy-950"
                      : "bg-navy-900 text-white"
                  }`}
                >
                  <span>{dayEmojis[day] || "📅"}</span>
                  <span className="font-semibold text-sm">{day}</span>
                  {day === today && (
                    <span className="ml-auto text-xs font-bold bg-navy-900 text-gold-400 px-2 py-0.5 rounded-full">
                      TODAY
                    </span>
                  )}
                </div>
                <div className="divide-y divide-navy-50">
                  {daySchedules.map((schedule) => (
                    <div key={schedule.id} className="px-4 py-3 flex items-center gap-3">
                      <div className="text-center min-w-[60px]">
                        <p className="text-xs font-bold text-navy-900">{schedule.startTime}</p>
                        <p className="text-[10px] text-slate-400">to {schedule.endTime}</p>
                      </div>
                      <div className="w-px h-10 bg-navy-100" />
                      <div className="flex-1">
                        <h3 className="text-sm font-semibold text-navy-900">{schedule.title}</h3>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span
                            className={`text-[10px] font-medium px-1.5 py-0.5 rounded border ${
                              subjectColors[schedule.subject] || subjectColors.default
                            }`}
                          >
                            {schedule.subject}
                          </span>
                          <span className="text-[10px] text-slate-400">
                            Class {schedule.classLevel} • {schedule.board}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-0.5">👨‍🏫 {schedule.teacher}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl p-8 text-center shadow-sm border border-navy-50">
            <span className="text-4xl">📋</span>
            <h3 className="text-base font-semibold text-navy-900 mt-3">Schedule Coming Soon</h3>
            <p className="text-sm text-slate-500 mt-1">
              Class schedules will be updated here. Check back soon!
            </p>
            <p className="text-xs text-slate-400 mt-3">
              Contact us for current timing information.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 bg-navy-900 text-white rounded-lg px-4 py-2 text-sm font-medium mt-4 active:scale-[0.98] transition-transform"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              Contact Us
            </Link>
          </div>
        )}

        {/* Teacher Schedule Summary */}
        <div className="mt-6 bg-white rounded-xl shadow-sm border border-navy-50 overflow-hidden">
          <div className="bg-navy-900 text-white px-4 py-3">
            <h3 className="font-semibold text-sm">👨‍🏫 Our Faculty</h3>
          </div>
          <div className="divide-y divide-navy-50">
            {[
              { name: "Abhishek Kumar Singh", subject: "Arts", qual: "MA, B.Ed" },
              { name: "Krishna Pandey", subject: "Science", qual: "B.Ed" },
              { name: "Sachin Ray", subject: "Commerce", qual: "CMA, B.Ed" },
            ].map((teacher) => (
              <div key={teacher.name} className="px-4 py-3 flex items-center gap-3">
                <div className="w-8 h-8 bg-gold-100 rounded-full flex items-center justify-center text-gold-700 font-bold text-xs">
                  {teacher.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-navy-900">{teacher.name}</p>
                  <p className="text-xs text-slate-500">{teacher.subject} • {teacher.qual}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { db } from "@/db";
import { updates } from "@/db/schema";
import { desc } from "drizzle-orm";

const teachers = [
  {
    name: "Abhishek Kumar Singh",
    subject: "Arts",
    qualification: "MA, B.Ed",
    image: "/images/abhishek-sir.jpg",
    phone: "9007328716",
  },
  {
    name: "Krishna Pandey",
    subject: "Science",
    qualification: "B.Ed",
    image: "/images/krishna-sir.jpg",
    phone: "9674465483",
  },
  {
    name: "Sachin Ray",
    subject: "Commerce",
    qualification: "CMA, B.Ed",
    image: "/images/sachin-sir.jpg",
    phone: "",
  },
];

const boards = [
  { name: "West Bengal Board", shortName: "WB", color: "bg-navy-900" },
  { name: "CBSE", shortName: "CBSE", color: "bg-navy-700" },
  { name: "ICSE", shortName: "ICSE", color: "bg-navy-500" },
];

const features = [
  {
    icon: "📚",
    title: "Download Notes",
    description: "Access study materials anytime",
    href: "/notes",
  },
  {
    icon: "📅",
    title: "Class Schedule",
    description: "View upcoming classes",
    href: "/schedule",
  },
  {
    icon: "🔔",
    title: "Daily Updates",
    description: "Stay informed with notices",
    href: "/updates",
  },
  {
    icon: "📞",
    title: "Contact Us",
    description: "Admission enquiry",
    href: "/contact",
  },
];

export default async function HomePage() {
  let latestUpdates: { id: number; title: string; content: string; category: string | null; isImportant: boolean | null; createdAt: Date | null }[] = [];
  try {
    latestUpdates = await db.select().from(updates).orderBy(desc(updates.createdAt)).limit(3);
  } catch {
    // Table may not exist yet
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-40 h-40 bg-gold-500 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-60 h-60 bg-gold-400 rounded-full blur-3xl translate-x-1/4 translate-y-1/4" />
        </div>

        <div className="relative px-4 pt-8 pb-10">
          {/* Logo */}
          <div className="flex justify-center mb-4">
            <div className="w-28 h-28 relative">
              <Image
                src="/images/logo.png"
                alt="Learning Point Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
          
          <h1 className="text-2xl font-bold text-center text-shadow">
            <span className="text-gold-400">LEARNING</span>{" "}
            <span className="text-white">POINT</span>
          </h1>
          <p className="text-gold-300 text-center text-sm font-medium mt-1 tracking-widest uppercase">
            Beacon of Wisdom
          </p>
          <p className="text-navy-200 text-center text-xs mt-2 max-w-xs mx-auto">
            Quality Education for Class 10, 11 & 12 | Babu Bazar, Kolkata
          </p>

          {/* Boards */}
          <div className="flex justify-center gap-3 mt-5">
            {boards.map((board) => (
              <div
                key={board.shortName}
                className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-center"
              >
                <span className="text-white font-semibold text-sm">{board.shortName}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Wave */}
        <svg className="absolute bottom-0 left-0 right-0" viewBox="0 0 1440 60" fill="none">
          <path d="M0 60V20C240 0 480 0 720 20C960 40 1200 40 1440 20V60H0Z" fill="white" />
        </svg>
      </div>

      {/* Quick Features */}
      <div className="px-4 -mt-2 mb-6">
        <div className="grid grid-cols-2 gap-3">
          {features.map((feature) => (
            <Link
              key={feature.title}
              href={feature.href}
              className="bg-white rounded-xl p-4 shadow-sm border border-navy-50 hover:shadow-md transition-shadow active:scale-[0.98]"
            >
              <span className="text-2xl">{feature.icon}</span>
              <h3 className="text-sm font-semibold text-navy-900 mt-2">{feature.title}</h3>
              <p className="text-xs text-slate-500 mt-0.5">{feature.description}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Our Teachers */}
      <section className="px-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-navy-900">Our Teachers</h2>
          <Link href="/teachers" className="text-sm text-gold-600 font-medium">
            View All →
          </Link>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 snap-x">
          {teachers.map((teacher) => (
            <div
              key={teacher.name}
              className="flex-shrink-0 w-40 bg-white rounded-xl overflow-hidden shadow-sm border border-navy-50 snap-start"
            >
              <div className="relative h-44 bg-gradient-to-b from-navy-100 to-navy-50">
                <Image
                  src={teacher.image}
                  alt={teacher.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-3">
                <h3 className="text-xs font-bold text-navy-900 leading-tight">{teacher.name}</h3>
                <p className="text-[10px] text-gold-600 font-semibold mt-0.5">{teacher.subject}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">{teacher.qualification}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Updates */}
      <section className="px-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-navy-900">Latest Updates</h2>
          <Link href="/updates" className="text-sm text-gold-600 font-medium">
            View All →
          </Link>
        </div>
        {latestUpdates.length > 0 ? (
          <div className="space-y-2">
            {latestUpdates.map((update) => (
              <div
                key={update.id}
                className={`p-3 rounded-lg border ${
                  update.isImportant
                    ? "bg-red-50 border-red-200"
                    : "bg-white border-navy-50"
                }`}
              >
                <div className="flex items-start gap-2">
                  <span className="text-lg">{update.isImportant ? "🚨" : "📢"}</span>
                  <div>
                    <h3 className="text-sm font-semibold text-navy-900">{update.title}</h3>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{update.content}</p>
                    {update.createdAt && (
                      <p className="text-[10px] text-slate-400 mt-1">
                        {new Date(update.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-navy-50/50 rounded-lg p-6 text-center">
            <span className="text-3xl">📋</span>
            <p className="text-sm text-slate-500 mt-2">No updates yet. Stay tuned!</p>
          </div>
        )}
      </section>

      {/* Classes Offered */}
      <section className="px-4 mb-6">
        <h2 className="text-lg font-bold text-navy-900 mb-3">Classes We Offer</h2>
        <div className="space-y-2">
          {["10", "11", "12"].map((cls) => (
            <div
              key={cls}
              className="flex items-center gap-4 bg-gradient-to-r from-navy-900 to-navy-700 rounded-xl p-4 text-white"
            >
              <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center font-bold text-navy-900 text-lg flex-shrink-0">
                {cls}
              </div>
              <div>
                <h3 className="font-semibold">Class {cls}</h3>
                <p className="text-xs text-navy-200">WB Board • CBSE • ICSE</p>
              </div>
              <Link
                href={`/notes?class=${cls}`}
                className="ml-auto bg-white/20 hover:bg-white/30 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors"
              >
                Notes →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="px-4 mb-6">
        <a
          href="https://instagram.com/learning00point"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 rounded-xl p-4 text-white"
        >
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </div>
          <div>
            <p className="font-semibold text-sm">Follow us on Instagram</p>
            <p className="text-xs text-white/80">@learning00point</p>
          </div>
          <svg className="w-5 h-5 ml-auto" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
          </svg>
        </a>
      </section>

      {/* Admission CTA */}
      <section className="px-4 mb-8">
        <Link
          href="/contact"
          className="block bg-gold-500 hover:bg-gold-600 text-navy-950 rounded-xl p-4 text-center transition-colors active:scale-[0.98]"
        >
          <p className="font-bold text-lg">Admission Open!</p>
          <p className="text-sm text-navy-800 mt-0.5">Class 10, 11 & 12 • All Boards</p>
          <p className="text-xs text-navy-700 mt-1">📞 Call now for enquiry</p>
        </Link>
      </section>

      {/* Footer Info */}
      <footer className="bg-navy-950 text-white px-4 py-6 text-center">
        <div className="w-16 h-16 relative mx-auto mb-2">
          <Image
            src="/images/logo.png"
            alt="Learning Point"
            fill
            className="object-contain"
          />
        </div>
        <h3 className="font-bold text-gold-400">Learning Point</h3>
        <p className="text-xs text-navy-300 mt-1">Beacon of Wisdom</p>
        <p className="text-xs text-navy-300 mt-2">
          Near Bhuikailash Madan Sitla Mandir,<br />
          Babu Bazar, Kolkata
        </p>
        <p className="text-xs text-navy-400 mt-3">© 2025 Learning Point. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

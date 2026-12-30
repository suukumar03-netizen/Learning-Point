import Image from "next/image";
import Link from "next/link";

const teachers = [
  {
    name: "Abhishek Kumar Singh",
    subject: "Arts",
    qualification: "MA, B.Ed",
    image: "/images/abhishek-sir.jpg",
    phone: "9007328716",
    description: "Experienced Arts teacher with MA and B.Ed qualifications. Dedicated to nurturing creativity and academic excellence in students.",
    classes: ["10", "11", "12"],
  },
  {
    name: "Krishna Pandey",
    subject: "Science",
    qualification: "B.Ed",
    image: "/images/krishna-sir.jpg",
    phone: "9674465483",
    description: "Passionate Science teacher with B.Ed qualification. Makes complex scientific concepts easy to understand through practical approaches.",
    classes: ["10", "11", "12"],
  },
  {
    name: "Sachin Ray",
    subject: "Commerce",
    qualification: "CMA, B.Ed",
    image: "/images/sachin-sir.jpg",
    phone: "",
    description: "Expert Commerce teacher with CMA and B.Ed qualifications. Provides comprehensive knowledge of accountancy, business studies, and economics.",
    classes: ["11", "12"],
  },
];

export default function TeachersPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-navy-950 to-navy-800 text-white px-4 pt-8 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-40 h-40 bg-gold-500 rounded-full blur-3xl" />
        </div>
        <Link href="/" className="inline-flex items-center gap-1 text-navy-200 text-sm mb-4">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back
        </Link>
        <h1 className="text-2xl font-bold relative">Our Teachers</h1>
        <p className="text-navy-200 text-sm mt-1 relative">Meet our experienced faculty</p>
      </div>

      {/* Teacher Cards */}
      <div className="px-4 -mt-6 space-y-4 pb-8">
        {teachers.map((teacher) => (
          <div
            key={teacher.name}
            className="bg-white rounded-2xl overflow-hidden shadow-sm border border-navy-50"
          >
            <div className="flex">
              <div className="relative w-32 h-40 flex-shrink-0 bg-gradient-to-b from-navy-100 to-navy-50">
                <Image
                  src={teacher.image}
                  alt={teacher.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4 flex-1">
                <h2 className="text-base font-bold text-navy-900">{teacher.name}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className="bg-gold-100 text-gold-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                    {teacher.subject}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">🎓 {teacher.qualification}</p>
                <p className="text-xs text-slate-600 mt-2 line-clamp-2">{teacher.description}</p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {teacher.classes.map((cls) => (
                    <span
                      key={cls}
                      className="bg-navy-50 text-navy-700 text-[10px] font-medium px-2 py-0.5 rounded"
                    >
                      Class {cls}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            {teacher.phone && (
              <div className="border-t border-navy-50 px-4 py-2.5 flex gap-2">
                <a
                  href={`tel:${teacher.phone}`}
                  className="flex-1 flex items-center justify-center gap-1.5 bg-navy-900 text-white rounded-lg py-2 text-xs font-medium active:scale-[0.98] transition-transform"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                  Call
                </a>
                <a
                  href={`https://wa.me/91${teacher.phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-1.5 bg-green-600 text-white rounded-lg py-2 text-xs font-medium active:scale-[0.98] transition-transform"
                >
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

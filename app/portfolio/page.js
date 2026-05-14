import PageBanner from "../components/PageBanner";

export const metadata = { title: "Portfolio — NextApp JS" };

const projects = [
  { title: "ShopNow E-Commerce", category: "Web App", tech: ["Next.js", "Stripe", "MongoDB"], color: "from-emerald-500 to-teal-600", emoji: "🛍️" },
  { title: "DataLens Dashboard", category: "Analytics", tech: ["React", "Recharts", "REST API"], color: "from-blue-500 to-indigo-600", emoji: "📊" },
  { title: "TaskFlow SaaS", category: "SaaS", tech: ["Next.js", "PostgreSQL", "Auth.js"], color: "from-purple-500 to-pink-600", emoji: "✅" },
  { title: "MediTrack App", category: "Healthcare", tech: ["React Native", "Node.js", "SQLite"], color: "from-red-500 to-orange-500", emoji: "🏥" },
  { title: "LearnHub LMS", category: "EdTech", tech: ["Next.js", "Prisma", "Tailwind"], color: "from-yellow-500 to-orange-600", emoji: "📚" },
  { title: "BuildCo Portfolio", category: "Corporate", tech: ["Next.js", "Framer Motion", "CMS"], color: "from-gray-600 to-slate-700", emoji: "🏗️" },
];

export default function PortfolioPage() {
  return (
    <>
      <PageBanner title="Portfolio" subtitle="A selection of projects we've built and shipped." tag="Our Work" />

      <section className="py-20 px-6 bg-slate-900">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p) => (
            <div key={p.title} className="group rounded-2xl overflow-hidden border border-slate-700 hover:border-emerald-500 transition">
              {/* Card visual */}
              <div className={`h-44 bg-gradient-to-br ${p.color} flex items-center justify-center text-6xl`}>
                {p.emoji}
              </div>
              <div className="bg-slate-800 p-6">
                <span className="text-emerald-400 text-xs font-semibold uppercase tracking-wider">{p.category}</span>
                <h3 className="text-white font-bold text-lg mt-1 mb-3 group-hover:text-emerald-400 transition">{p.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="text-xs bg-slate-700 text-slate-300 px-2.5 py-1 rounded-full">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

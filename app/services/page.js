import PageBanner from "../components/PageBanner";
import Link from "next/link";

export const metadata = { title: "Services — NextApp JS" };

const services = [
  { icon: "🌐", title: "Web Application", price: "From $1,999", desc: "Next.js apps with routing, auth, and backend integration.", tag: "Popular" },
  { icon: "🎨", title: "UI/UX Design", price: "From $999", desc: "Figma-to-code design systems and component libraries.", tag: null },
  { icon: "📊", title: "Dashboard & Analytics", price: "From $2,499", desc: "Real-time data dashboards built with recharts and D3.", tag: "New" },
  { icon: "🔧", title: "API Development", price: "From $1,299", desc: "RESTful or GraphQL APIs, documentation, and testing.", tag: null },
  { icon: "🚀", title: "Performance Audit", price: "From $499", desc: "Core Web Vitals, Lighthouse, and bundle optimization.", tag: null },
  { icon: "🔒", title: "Security Review", price: "From $699", desc: "Dependency audit, CSP, auth flows, and penetration testing.", tag: null },
];

export default function ServicesPage() {
  return (
    <>
      <PageBanner title="Services" subtitle="Everything you need to build and ship your product." tag="What We Do" />

      <section className="py-20 px-6 bg-slate-900">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-slate-800 rounded-2xl p-7 border border-slate-700 hover:border-emerald-500 transition group"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-4xl">{s.icon}</span>
                {s.tag && (
                  <span className="text-xs bg-emerald-500 text-white px-2 py-1 rounded-full font-semibold">
                    {s.tag}
                  </span>
                )}
              </div>
              <h3 className="text-white font-bold text-lg mb-2 group-hover:text-emerald-400 transition">{s.title}</h3>
              <p className="text-slate-400 text-sm mb-4 leading-relaxed">{s.desc}</p>
              <p className="text-emerald-400 font-black text-xl">{s.price}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <Link
            href="/contact"
            className="inline-block bg-emerald-500 text-white px-8 py-3 rounded-xl font-bold text-lg hover:bg-emerald-400 transition"
          >
            Request a Quote
          </Link>
        </div>
      </section>
    </>
  );
}

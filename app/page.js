import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Link from "next/link";

const services = [
  { icon: "🌐", title: "Web Applications", desc: "Full-stack Next.js apps built for speed and scale." },
  { icon: "🎨", title: "UI/UX Design", desc: "Pixel-perfect interfaces that users actually enjoy." },
  { icon: "📊", title: "Data Dashboards", desc: "Real-time analytics and reporting dashboards." },
  { icon: "🔧", title: "API Development", desc: "Robust REST and GraphQL APIs for your products." },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />

      {/* Services Preview */}
      <section className="py-20 px-6 bg-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-black text-white mb-4">What We Build</h2>
            <p className="text-slate-400 text-lg">Explore our core service offerings.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="bg-slate-900 rounded-2xl p-6 border border-slate-700 hover:border-emerald-500 transition group"
              >
                <div className="text-3xl mb-4">{s.icon}</div>
                <h3 className="text-white font-bold mb-2 group-hover:text-emerald-400 transition">{s.title}</h3>
                <p className="text-slate-400 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-block border border-emerald-500 text-emerald-400 px-7 py-3 rounded-xl font-semibold hover:bg-emerald-500 hover:text-white transition"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-emerald-600 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-black mb-4">Let's Build Something Great</h2>
          <p className="text-emerald-100 text-lg mb-8">
            We're ready to turn your idea into a polished, production-ready product.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-emerald-700 px-8 py-3 rounded-xl font-bold text-lg hover:bg-emerald-50 transition"
          >
            Start a Project
          </Link>
        </div>
      </section>
    </>
  );
}

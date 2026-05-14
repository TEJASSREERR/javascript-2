import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-slate-900 text-white py-28 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500 rounded-full opacity-10 blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 rounded-full opacity-10 blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Badge */}
        <span className="inline-block border border-emerald-500 text-emerald-400 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 tracking-wider uppercase">
          JavaScript + App Router
        </span>

        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
          Build. Launch.{" "}
          <span className="text-emerald-400">Grow.</span>
        </h1>

        <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          A clean Next.js JavaScript project with App Router, reusable components, and stunning pages — no TypeScript needed.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/portfolio"
            className="bg-emerald-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-emerald-400 transition shadow-lg"
          >
            View Portfolio
          </Link>
          <Link
            href="/services"
            className="border border-slate-600 text-slate-300 px-8 py-4 rounded-xl font-bold text-lg hover:border-emerald-500 hover:text-emerald-400 transition"
          >
            Our Services
          </Link>
        </div>

        {/* Tech pills */}
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {["Next.js 15", "JavaScript", "App Router", "Tailwind CSS", "React 19"].map((tech) => (
            <span
              key={tech}
              className="border border-slate-700 text-slate-400 text-sm px-4 py-1.5 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

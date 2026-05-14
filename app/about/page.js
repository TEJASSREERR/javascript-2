import PageBanner from "../components/PageBanner";

export const metadata = {
  title: "About — NextApp JS",
};

const timeline = [
  { year: "2020", event: "Founded as a freelance studio focused on React projects." },
  { year: "2021", event: "Expanded to full-stack development with Node.js and databases." },
  { year: "2022", event: "Adopted Next.js as our primary framework for all new projects." },
  { year: "2023", event: "Grew to a team of 8 developers and designers." },
  { year: "2024", event: "Launched 50+ production applications for clients worldwide." },
  { year: "2025", event: "Migrating all projects to Next.js 15 App Router with JavaScript." },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="About NextApp JS"
        subtitle="A JavaScript-first studio building modern web experiences."
        tag="Our Story"
      />

      {/* Story */}
      <section className="py-20 px-6 bg-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-black text-white mb-6">We Keep It Simple</h2>
          <p className="text-slate-400 text-lg leading-relaxed mb-4">
            Not every project needs TypeScript. Sometimes the best tool is plain JavaScript — fast to write,
            easy to read, and perfectly suited for modern Next.js App Router projects.
          </p>
          <p className="text-slate-400 text-lg leading-relaxed">
            We believe in shipping fast, iterating often, and keeping your codebase clean without unnecessary complexity.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 px-6 bg-slate-800">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-black text-white text-center mb-12">Our Journey</h2>
          <div className="relative border-l-2 border-emerald-500 pl-8 space-y-10">
            {timeline.map((item) => (
              <div key={item.year} className="relative">
                <div className="absolute -left-11 w-5 h-5 bg-emerald-500 rounded-full border-4 border-slate-800" />
                <span className="text-emerald-400 font-black text-sm block mb-1">{item.year}</span>
                <p className="text-slate-300">{item.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

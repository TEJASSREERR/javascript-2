export default function PageBanner({ title, subtitle, tag }) {
  return (
    <section className="bg-slate-800 text-white py-16 px-6 border-b border-slate-700">
      <div className="max-w-4xl mx-auto text-center">
        {tag && (
          <span className="inline-block border border-emerald-500 text-emerald-400 text-xs font-semibold px-4 py-1 rounded-full mb-4 uppercase tracking-wider">
            {tag}
          </span>
        )}
        <h1 className="text-4xl md:text-5xl font-black mb-4">{title}</h1>
        {subtitle && <p className="text-slate-400 text-lg max-w-xl mx-auto">{subtitle}</p>}
      </div>
    </section>
  );
}

const stats = [
  { value: "150+", label: "Projects Delivered" },
  { value: "80+", label: "Happy Clients" },
  { value: "5 yrs", label: "Experience" },
  { value: "99%", label: "Client Retention" },
];

export default function Stats() {
  return (
    <section className="bg-emerald-600 py-14 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center text-white">
            <p className="text-4xl font-black mb-1">{stat.value}</p>
            <p className="text-emerald-100 text-sm font-medium">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

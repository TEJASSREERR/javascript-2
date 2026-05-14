import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 pt-14 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-emerald-500 flex items-center justify-center font-black text-white text-lg">
                J
              </div>
              <span className="text-white font-bold text-lg">NextApp JS</span>
            </div>
            <p className="text-sm leading-relaxed">
              A JavaScript-first Next.js App Router project with beautiful components and clean routing.
            </p>
          </div>

          {/* Links */}
          {[
            {
              title: "Navigate",
              links: [
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Portfolio", href: "/portfolio" },
                { label: "Contact", href: "/contact" },
              ],
            },
            {
              title: "Services",
              links: [
                { label: "Web Apps", href: "/services" },
                { label: "UI/UX Design", href: "/services" },
                { label: "Consulting", href: "/services" },
                { label: "Maintenance", href: "/services" },
              ],
            },
            {
              title: "Connect",
              links: [
                { label: "Twitter", href: "#" },
                { label: "GitHub", href: "#" },
                { label: "LinkedIn", href: "#" },
                { label: "Dribbble", href: "#" },
              ],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-semibold mb-4">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm hover:text-emerald-400 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-800 pt-6 text-center text-sm">
          <p>© {new Date().getFullYear()} NextApp JS. Built with Next.js & JavaScript.</p>
        </div>
      </div>
    </footer>
  );
}

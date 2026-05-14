"use client";

import PageBanner from "../components/PageBanner";
import { useState } from "react";

export default function ContactPage() {
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", budget: "", message: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setDone(true);
  }

  return (
    <>
      <PageBanner title="Contact Us" subtitle="Ready to start a project? Let's talk." tag="Get In Touch" />

      <section className="py-20 px-6 bg-slate-900">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14">
          {/* Info side */}
          <div>
            <h2 className="text-2xl font-black text-white mb-6">Start a Conversation</h2>
            <p className="text-slate-400 mb-8 leading-relaxed">
              We'd love to hear about your project. Fill in the form and we'll get back to you within one business day.
            </p>
            <div className="space-y-5">
              {[
                { icon: "📧", label: "Email", val: "hello@nextapp-js.dev" },
                { icon: "💬", label: "Discord", val: "nextappjs" },
                { icon: "🐦", label: "Twitter", val: "@nextappjs" },
                { icon: "🕐", label: "Response Time", val: "< 24 hours" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="w-11 h-11 bg-slate-800 rounded-xl flex items-center justify-center text-xl border border-slate-700">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs uppercase tracking-wider">{item.label}</p>
                    <p className="text-white font-medium">{item.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
            {done ? (
              <div className="text-center py-14">
                <div className="text-6xl mb-4">🚀</div>
                <h3 className="text-2xl font-black text-white mb-2">We Got It!</h3>
                <p className="text-slate-400">Expect a reply within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Your Name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-emerald-500 placeholder-slate-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Email Address</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-emerald-500 placeholder-slate-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Budget Range</label>
                  <select
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-emerald-500"
                  >
                    <option value="">Select budget</option>
                    <option>Under $1,000</option>
                    <option>$1,000 – $5,000</option>
                    <option>$5,000 – $15,000</option>
                    <option>$15,000+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Project Details</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell us about your project..."
                    className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-emerald-500 placeholder-slate-500 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-emerald-500 text-white py-3 rounded-xl font-bold hover:bg-emerald-400 transition"
                >
                  Send Message 🚀
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

const PAINS = [
  {
    number: "01",
    headline: "You cloned the repo. Now what?",
    body: "You stare at 200 files, zero docs, and a README from 2019. Getting up to speed takes days — time you don't have.",
  },
  {
    number: "02",
    headline: "Dead code is quietly rotting your codebase.",
    body: "Unused functions, forgotten modules, legacy exports that nobody calls. They pile up silently until the codebase becomes a maze.",
  },
  {
    number: "03",
    headline: "Your API broke at 3am. You found out at 9am.",
    body: "No alerts, no dashboards, no history. Just an angry Slack message and a mystery. Enterprise monitoring tools cost hundreds — for a side project.",
  },
  {
    number: "04",
    headline: "git log is unreadable noise.",
    body: "Thousands of commits, cryptic messages, no narrative. Understanding the evolution of a project shouldn't require archaeology.",
  },
];

export default function ProblemSection() {
  return (
    <section
      id="problem"
      className="relative py-32 px-6 overflow-hidden"
      style={{ background: "#FAF9F7" }}
    >
      {/* Section label */}
      <div className="max-w-6xl mx-auto">
        <div
          className="reveal flex items-center gap-3 mb-4"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          <span className="w-6 h-px bg-stone-300" />
          <span className="text-[11px] text-stone-400 uppercase tracking-widest">
            The Problem
          </span>
        </div>

        <h2
          className="reveal text-3xl sm:text-4xl text-stone-900 max-w-xl leading-snug mb-20"
          style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            transitionDelay: "80ms",
          }}
        >
          Developer tools are either too basic or too expensive.
        </h2>

        {/* Pain grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-stone-200 rounded-2xl overflow-hidden shadow-sm">
          {PAINS.map((pain, i) => (
            <div
              key={pain.number}
              className="reveal bg-white p-8 sm:p-10 hover:bg-stone-50 transition-colors duration-200"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <span
                className="block text-[11px] text-amber-600 mb-4 tracking-widest"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                {pain.number}
              </span>
              <h3
                className="text-lg text-stone-900 font-semibold mb-3 leading-snug"
                style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
              >
                {pain.headline}
              </h3>
              <p
                className="text-sm text-stone-500 leading-relaxed"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {pain.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
"use client";

const PERSONAS = [
  {
    emoji: "⌥",
    title: "Solo Developers",
    subtitle: "Understand new repos fast",
    description:
      "Jump into any open-source project or client codebase without spending hours deciphering structure. The Repo Explainer gives you the full picture before you write a single line.",
    highlights: ["Repo Explainer", "Dead Code Finder"],
  },
  {
    emoji: "◫",
    title: "Teams",
    subtitle: "Maintain clean codebases",
    description:
      "Keep your shared codebase lean and well-understood. Catch dead code before it ships, onboard new team members in minutes, and monitor shared APIs without a dedicated DevOps setup.",
    highlights: ["Dead Code Finder", "API Monitor"],
  },
  {
    emoji: "◷",
    title: "Students",
    subtitle: "Learn from real-world projects",
    description:
      "Studying open-source projects is one of the best ways to level up. netwerk turns any GitHub repo into an instant lesson — architecture, patterns, and the story of how it was built.",
    highlights: ["Repo Explainer", "Commit Timeline"],
  },
  {
    emoji: "◬",
    title: "Startups",
    subtitle: "Monitor APIs without heavy tools",
    description:
      "You can't afford Datadog at pre-seed. But you can't afford downtime either. The API Monitor gives you the observability you need at zero cost — until you're ready to graduate to enterprise tools.",
    highlights: ["API Monitor", "Repo Explainer"],
  },
];

export default function UseCasesSection() {
  return (
    <section
      id="usecases"
      className="relative py-32 px-6"
      style={{ background: "#FAF9F7" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Label */}
        <div
          className="reveal flex items-center gap-3 mb-4"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          <span className="w-6 h-px bg-stone-300" />
          <span className="text-[11px] text-stone-400 uppercase tracking-widest">
            Use Cases
          </span>
        </div>

        <h2
          className="reveal text-3xl sm:text-4xl text-stone-900 max-w-lg leading-snug mb-4"
          style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            transitionDelay: "80ms",
          }}
        >
          Built for every kind of developer.
        </h2>
        <p
          className="reveal text-stone-500 text-sm max-w-md mb-20 leading-relaxed"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            transitionDelay: "120ms",
          }}
        >
          Whether you are learning, shipping, or maintaining — netwerk fits into
          your workflow.
        </p>

        {/* Persona grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {PERSONAS.map((p, i) => (
            <div
              key={p.title}
              className="reveal group border border-stone-200 rounded-2xl bg-white p-8 hover:shadow-md hover:border-stone-300 transition-all duration-300"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              {/* Icon & title */}
              <div className="flex items-start justify-between mb-5">
                <div>
                  <span
                    className="block text-2xl text-stone-400 mb-3 group-hover:text-amber-600 transition-colors duration-200"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {p.emoji}
                  </span>
                  <h3
                    className="text-xl text-stone-900 mb-1"
                    style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
                  >
                    {p.title}
                  </h3>
                  <p
                    className="text-xs text-amber-700"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    → {p.subtitle}
                  </p>
                </div>
              </div>

              <p
                className="text-sm text-stone-500 leading-relaxed mb-6"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {p.description}
              </p>

              {/* Tool pills */}
              <div className="flex flex-wrap gap-2">
                {p.highlights.map((h) => (
                  <span
                    key={h}
                    className="text-[11px] text-stone-500 border border-stone-200 rounded-full px-3 py-1 bg-stone-50"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
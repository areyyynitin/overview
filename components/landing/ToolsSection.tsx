"use client";

import Link from "next/link";

const TOOLS = [
  {
    id: "01",
    name: "Repo Explainer",
    url: "/repo-explainer",
    tagline: "Understand any codebase in seconds.",
    description:
      "Paste a GitHub URL and get a complete AI-generated breakdown — architecture, tech stack, key features, and how it all fits together.",
    features: [
      "Overview & purpose summary",
      "Tech stack detection with roles",
      "Architecture walkthrough",
      "Language breakdown bar",
      "Top contributors snapshot",
      "Complexity rating",
    ],
    accent: "#b45309",
    accentBg: "rgba(251,191,36,0.06)",
    accentBorder: "rgba(251,191,36,0.2)",
  },
  {
    id: "02",
    name: "Dead Code Finder",
    url: "/dead-code-finder",
    tagline: "Eliminate the code nobody calls.",
    description:
      "Scan your project for unused functions, exports, variables, and imports. Get a clear report with file paths and line numbers — ready to clean up.",
    features: [
      "Unused function detection",
      "Unreferenced exports finder",
      "Import-without-usage scanner",
      "Severity tagging (warn / error)",
      "Per-file breakdown",
      "One-click ignore rules",
    ],
    accent: "#b45309",
    accentBg: "rgba(251,191,36,0.06)",
    accentBorder: "rgba(251,191,36,0.2)",
  },
  {
    id: "03",
    name: "API Failure Monitor",
    url: "/api-monitor",
    tagline: "Know before your users do.",
    description:
      "Add your endpoints and get real-time uptime monitoring with response time tracking and failure alerts. Postman-level insight, zero overhead.",
    features: [
      "Endpoint health checks",
      "Response time tracking",
      "Status code history",
      "Failure alert system",
      "Uptime % dashboard",
      "Request/response logging",
    ],
    accent: "#b45309",
    accentBg: "rgba(251,191,36,0.06)",
    accentBorder: "rgba(251,191,36,0.2)",
  },
  {
    id: "04",
    name: "Commit Story Visualizer",
    url: "/commit-visualizer",
    tagline: "Turn commit history into a narrative.",
    description:
      "Pull any public repo's commit history and render it as an interactive visual timeline.",
    features: [
      "Interactive commit timeline",
      "Contributor activity graph",
      "Commit message clustering",
      "Branch flow visualisation",
      "Date-range filtering",
      "Export as PNG",
    ],
    accent: "#b45309",
    accentBg: "rgba(251,191,36,0.06)",
    accentBorder: "rgba(251,191,36,0.2)",
  },
];

export default function ToolsSection() {
  return (
    <section
      id="tools"
      className="relative py-32 px-6"
      style={{
        background:
          "linear-gradient(180deg, #FAF9F7 0%, #F5F3EF 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div
          className="reveal flex items-center gap-3 mb-4"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          <span className="w-6 h-px bg-stone-300" />
          <span className="text-[11px] text-stone-400 uppercase tracking-widest">
            The Tools
          </span>
        </div>

        <h2
          className="reveal text-3xl sm:text-4xl text-stone-900 max-w-lg leading-snug mb-20"
          style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            transitionDelay: "80ms",
          }}
        >
          Four tools that solve real problems.
        </h2>

        <div className="flex flex-col gap-6">
          {TOOLS.map((tool, i) => (
            <Link
              key={tool.id}
              href={tool.url}
              className="block reveal group border border-stone-200 rounded-2xl bg-white overflow-hidden hover:shadow-lg hover:border-stone-300 transition-all duration-300"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-5">
                {/* Left */}
                <div
                  className="lg:col-span-2 p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 group-hover:brightness-55"
                  style={{ background: tool.accentBg }}
                >
                  <div>
                    <div className="mb-6">
                      <span
                        className="text-[11px] tracking-widest uppercase"
                        style={{
                          fontFamily: "'DM Mono', monospace",
                          color: tool.accent,
                        }}
                      >
                        {tool.id}
                      </span>
                    </div>

                    <h3
                      className="text-2xl text-stone-900 mb-2 leading-snug"
                      style={{
                        fontFamily: "'DM Serif Display', Georgia, serif",
                      }}
                    >
                      {tool.name}
                    </h3>
                    <p
                      className="text-sm font-medium mb-4"
                      style={{
                        color: tool.accent,
                        fontFamily: "'DM Mono', monospace",
                      }}
                    >
                      {tool.tagline}
                    </p>
                    <p className="text-sm text-stone-500 leading-relaxed">
                      {tool.description}
                    </p>
                  </div>
                </div>

                {/* Right */}
                <div className="lg:col-span-3 p-8 sm:p-10 border-t lg:border-t-0 lg:border-l border-stone-100">
                  <p className="text-[11px] text-stone-400 uppercase tracking-widest mb-5">
                    Features
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {tool.features.map((f) => (
                      <div key={f} className="flex items-start gap-2.5">
                        <span
                          className="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold"
                          style={{
                            background: tool.accentBg,
                            border: `1px solid ${tool.accentBorder}`,
                            color: tool.accent,
                          }}
                        >
                          ✓
                        </span>
                        <span className="text-sm text-stone-600 leading-relaxed">
                          {f}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
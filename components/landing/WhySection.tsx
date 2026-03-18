"use client";

const USPS = [
  {
    icon: "◈",
    title: "No sign-up friction",
    body: "Paste a URL, get an answer. No accounts, no onboarding flows, no credit card. Just the tool.",
  },
  {
    icon: "⬡",
    title: "Tools that think together",
    body: "Each feature shares context, so insights compound instead of staying siloed.",
  },
  {
    icon: "◎",
    title: "Everything in one place",
    body: "Four tools that actually talk to each other — not four separate SaaS products with four separate logins.",
  },
  {
    icon: "◉",
    title: "Built for speed",
    body: "Results in under 5 seconds. Optimised API calls, parallel fetching, cached responses. Your time matters.",
  },
  {
    icon: "✦",
    title: "Open source friendly",
    body: "Works on any public GitHub repository. No special permissions, no OAuth dance, no API token headaches.",
  },
  {
    icon: "◷",
    title: "Opinionated defaults",
    body: "We made the hard decisions for you. Clean outputs, sensible layouts, no configuration overload.",
  },
];

const COMPARISON = [
  { feature: "Repo understanding", netwerk: true, github: false, chatgpt: "partial", others: false },
  { feature: "Dead code detection", netwerk: true, github: false, chatgpt: false, others: "paid" },
  { feature: "API monitoring", netwerk: true, github: false, chatgpt: false, others: "paid" },
  { feature: "Commit visualisation", netwerk: true, github: "basic", chatgpt: false, others: "partial" },
  { feature: "Free to use", netwerk: true, github: true, chatgpt: "limited", others: false },
  { feature: "All in one place", netwerk: true, github: false, chatgpt: false, others: false },
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true)
    return <span className="text-emerald-600 font-bold text-sm">✓</span>;
  if (value === false)
    return <span className="text-stone-300 text-sm">—</span>;
  return (
    <span
      className="text-[11px] text-amber-600 border border-amber-200 bg-amber-50 px-2 py-0.5 rounded-full"
      style={{ fontFamily: "'DM Mono', monospace" }}
    >
      {value}
    </span>
  );
}

export default function WhySection() {
  return (
    <section
      id="why"
      className="relative py-32 px-6"
      style={{ background: "linear-gradient(180deg, #F5F3EF 0%, #FAF9F7 100%)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Label */}
        <div
          className="reveal flex items-center gap-3 mb-4"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          <span className="w-6 h-px bg-stone-300" />
          <span className="text-[11px] text-stone-400 uppercase tracking-widest">
            Why netwerk
          </span>
        </div>

        <h2
          className="reveal text-3xl sm:text-4xl text-stone-900 max-w-lg leading-snug mb-4"
          style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            transitionDelay: "80ms",
          }}
        >
          Everything you need. Nothing you do not.
        </h2>
        <p
          className="reveal text-stone-500 text-sm max-w-md mb-20 leading-relaxed"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            transitionDelay: "120ms",
          }}
        >
          Other tools solve one problem and charge you monthly. netwerk solves four — and stays out of your way.
        </p>

        {/* USP grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-20">
          {USPS.map((u, i) => (
            <div
              key={u.title}
              className="reveal border border-stone-200 rounded-2xl bg-white p-6 hover:shadow-sm hover:border-stone-300 transition-all duration-200"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <span
                className="block text-xl text-amber-600 mb-4"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                {u.icon}
              </span>
              <h3
                className="text-base font-semibold text-stone-800 mb-2"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {u.title}
              </h3>
              <p
                className="text-sm text-stone-500 leading-relaxed"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {u.body}
              </p>
            </div>
          ))}
        </div>

        {/* Comparison table */}
        <div
          className="reveal border border-stone-200 rounded-2xl bg-white overflow-hidden shadow-sm"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-stone-100">
                  <th
                    className="text-left px-6 py-4 text-stone-400 font-normal text-[11px] uppercase tracking-widest"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    Feature
                  </th>
                  <th
                    className="px-6 py-4 text-center text-stone-900 font-semibold text-sm bg-amber-50/60"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    netwerk
                  </th>
                  <th
                    className="px-6 py-4 text-center text-stone-400 font-normal text-[11px] uppercase tracking-widest"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    GitHub
                  </th>
                  <th
                    className="px-6 py-4 text-center text-stone-400 font-normal text-[11px] uppercase tracking-widest"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    ChatGPT
                  </th>
                  <th
                    className="px-6 py-4 text-center text-stone-400 font-normal text-[11px] uppercase tracking-widest"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    Others
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={`border-b border-stone-50 ${i % 2 === 0 ? "" : "bg-stone-50/30"}`}
                  >
                    <td
                      className="px-6 py-3.5 text-stone-700 text-sm"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {row.feature}
                    </td>
                    <td className="px-6 py-3.5 text-center bg-amber-50/40">
                      <Cell value={row.netwerk} />
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      <Cell value={row.github} />
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      <Cell value={row.chatgpt} />
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      <Cell value={row.others} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
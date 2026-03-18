"use client";

const TOOLS_LINKS = [
  { label: "Repo Explainer", href: "/explain" },
  { label: "Dead Code Finder", href: "/deadcode" },
  { label: "API Monitor", href: "/monitor" },
  { label: "Commit Timeline", href: "/commits" },
];

const COMPANY_LINKS = [
  { label: "About", href: "/about" },
  { label: "Open Source", href: "https://github.com" },
  { label: "Changelog", href: "/changelog" },
];

export default function Footer() {
  return (
    <footer
      className="relative border-t border-stone-200 bg-white"
      style={{ fontFamily: "'DM Mono', monospace" }}
    >
      {/* Top gradient accent */}
      <div
        className="h-px w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(251,191,36,0.4), transparent)",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span
                className="text-stone-900 font-semibold text-base tracking-wider"
                style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
              >
                netwerk
              </span>
            </div>
            <p
              className="text-xs text-stone-400 leading-relaxed max-w-xs"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Four precision tools for developers who care about understanding
              and maintaining their code.
            </p>
           
          </div>

          {/* Tools */}
          <div>
            <p className="text-[10px] uppercase tracking-widest text-stone-400 mb-5">
              Tools
            </p>
            <ul className="flex flex-col gap-3">
              {TOOLS_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-xs text-stone-500 hover:text-stone-900 transition-colors duration-150 no-underline"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="text-[10px] uppercase tracking-widest text-stone-400 mb-5">
              Company
            </p>
            <ul className="flex flex-col gap-3">
              {COMPANY_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-xs text-stone-500 hover:text-stone-900 transition-colors duration-150 no-underline"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-stone-100 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-stone-300">
            © {new Date().getFullYear()} netwerk. Built for developers.
          </p>
         
        </div>
      </div>
    </footer>
  );
}
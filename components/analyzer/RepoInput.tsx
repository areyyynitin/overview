"use client";

import { useState } from "react";

// ── Types ────────────────────────────────────────────────────────────────────
interface TechItem {
  name: string;
  role: string;
  category: string;
}

interface Analysis {
  overview: string;
  howItWorks: string;
  techStack: TechItem[];
  keyFeatures: string[];
  projectType: string;
  complexity: string;
  highlights: string;
}

interface RepoMeta {
  name: string;
  fullName: string;
  description: string;
  stars: number;
  forks: number;
  issues: number;
  language: string;
  languages: Record<string, number>;
  topics: string[];
  license: string | null;
  updatedAt: string;
  contributors: Array<{ login: string; contributions: number }>;
}

interface ApiResponse {
  success: boolean;
  repo: RepoMeta;
  analysis: Analysis;
  error?: string;
}

// ── Category colors ──────────────────────────────────────────────────────────
const CAT_COLOR: Record<string, string> = {
  Frontend: "#61DAFB",
  Backend: "#68D391",
  Database: "#F6AD55",
  DevOps: "#FC8181",
  Testing: "#B794F4",
  Other: "#76E4F7",
};

const COMPLEXITY_COLOR: Record<string, string> = {
  Beginner: "#68D391",
  Intermediate: "#F6AD55",
  Advanced: "#FC8181",
};

// ── Language bar ─────────────────────────────────────────────────────────────
const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#F7DF1E",
  Python: "#3572A5",
  Go: "#00ADD8",
  Rust: "#DEA584",
  Java: "#B07219",
  "C++": "#F34B7D",
  C: "#555555",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Swift: "#FA7343",
  Kotlin: "#7F52FF",
  CSS: "#563D7C",
  HTML: "#E34C26",
  Shell: "#89E051",
  Dockerfile: "#384D54",
};

function getLangColor(lang: string): string {
  return LANG_COLORS[lang] || "#8892BF";
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function GitHubAnalyzer() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ApiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState(0);

  const STEPS = [
    "› Fetching repository metadata...",
    "› Reading languages & contributors...",
    "› Parsing README...",
    "› Running AI analysis...",
    "› Assembling report...",
  ];

  async function analyze() {
    if (!url.trim()) return;
    setLoading(true);
    setResult(null);
    setError(null);
    setLoadingStep(0);

    // Animate loading steps
    const interval = setInterval(() => {
      setLoadingStep((s) => (s < STEPS.length - 1 ? s + 1 : s));
    }, 900);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ repoUrl: url }),
      });
      const data: ApiResponse = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "Analysis failed");
      setResult(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  }

  const totalBytes = result
    ? Object.values(result.repo.languages).reduce((a, b) => a + b, 0)
    : 0;

  return (
    <div style={styles.page}>
      {/* Background grid */}
      <div style={styles.grid} />

      {/* Header */}
      <header style={styles.header}>
        <div style={styles.logo}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" style={{ color: "#7DD3FC" }}>
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
          </svg>
          <span style={styles.logoText}>RepoScan</span>
          <span style={styles.logoBadge}>AI</span>
        </div>
        <p style={styles.tagline}>Drop a GitHub URL. Get the full picture.</p>
      </header>

      {/* Search */}
      <div style={styles.searchBox}>
        <div style={styles.inputRow}>
          <span style={styles.inputPrefix}>github.com/</span>
          <input
            style={styles.input}
            type="text"
            placeholder="owner/repo  or  full URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && analyze()}
          />
          <button
            style={{
              ...styles.btn,
              ...(loading ? styles.btnDisabled : {}),
            }}
            onClick={analyze}
            disabled={loading}
          >
            {loading ? "Analyzing…" : "Analyze →"}
          </button>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div style={styles.terminal}>
          {STEPS.map((step, i) => (
            <div
              key={i}
              style={{
                ...styles.terminalLine,
                color: i <= loadingStep ? "#7DD3FC" : "#334155",
                transition: "color 0.3s",
              }}
            >
              {i < loadingStep ? "✓" : i === loadingStep ? "⟳" : " "} {step}
            </div>
          ))}
          <span style={styles.cursor} />
        </div>
      )}

      {/* Error */}
      {error && (
        <div style={styles.errorBox}>
          <span style={{ color: "#FC8181", marginRight: 8 }}>✗</span>
          {error}
        </div>
      )}

      {/* Results */}
      {result && !loading && (
        <div style={styles.results}>
          {/* Repo Header */}
          <div style={styles.repoHeader}>
            <div>
              <h1 style={styles.repoName}>{result.repo.fullName}</h1>
              <p style={styles.repoDesc}>{result.repo.description}</p>
              <div style={styles.tags}>
                {result.repo.topics.slice(0, 6).map((t) => (
                  <span key={t} style={styles.tag}>{t}</span>
                ))}
              </div>
            </div>
            <div style={styles.statsPill}>
              <Stat label="★ Stars" value={result.repo.stars.toLocaleString()} />
              <Stat label="⑂ Forks" value={result.repo.forks.toLocaleString()} />
              <Stat label="⚠ Issues" value={result.repo.issues.toLocaleString()} />
              <Stat label="Type" value={result.analysis.projectType} accent />
              <Stat
                label="Complexity"
                value={result.analysis.complexity}
                color={COMPLEXITY_COLOR[result.analysis.complexity]}
              />
            </div>
          </div>

          {/* Language Bar */}
          {totalBytes > 0 && (
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Languages</h3>
              <div style={styles.langBar}>
                {Object.entries(result.repo.languages)
                  .sort(([, a], [, b]) => b - a)
                  .map(([lang, bytes]) => (
                    <div
                      key={lang}
                      title={`${lang}: ${((bytes / totalBytes) * 100).toFixed(1)}%`}
                      style={{
                        ...styles.langSegment,
                        width: `${(bytes / totalBytes) * 100}%`,
                        background: getLangColor(lang),
                      }}
                    />
                  ))}
              </div>
              <div style={styles.langLegend}>
                {Object.entries(result.repo.languages)
                  .sort(([, a], [, b]) => b - a)
                  .map(([lang, bytes]) => (
                    <span key={lang} style={styles.langLabel}>
                      <span
                        style={{
                          ...styles.langDot,
                          background: getLangColor(lang),
                        }}
                      />
                      {lang} {((bytes / totalBytes) * 100).toFixed(1)}%
                    </span>
                  ))}
              </div>
            </div>
          )}

          {/* Two-column: Overview + How It Works */}
          <div style={styles.twoCol}>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>
                <span style={styles.cardIcon}>◈</span> Overview
              </h3>
              <p style={styles.prose}>{result.analysis.overview}</p>
              <div style={styles.highlight}>
                <span style={styles.highlightIcon}>✦</span>
                {result.analysis.highlights}
              </div>
            </div>

            <div style={styles.card}>
              <h3 style={styles.cardTitle}>
                <span style={styles.cardIcon}>⚙</span> How It Works
              </h3>
              <p style={styles.prose}>{result.analysis.howItWorks}</p>
            </div>
          </div>

          {/* Tech Stack */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>
              <span style={styles.cardIcon}>⬡</span> Tech Stack
            </h3>
            <div style={styles.techGrid}>
              {result.analysis.techStack.map((t, i) => (
                <div key={i} style={styles.techCard}>
                  <div style={styles.techTop}>
                    <span style={styles.techName}>{t.name}</span>
                    <span
                      style={{
                        ...styles.techCat,
                        color: CAT_COLOR[t.category] || CAT_COLOR.Other,
                        borderColor: CAT_COLOR[t.category] || CAT_COLOR.Other,
                      }}
                    >
                      {t.category}
                    </span>
                  </div>
                  <p style={styles.techRole}>{t.role}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Key Features */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>
              <span style={styles.cardIcon}>◎</span> Key Features
            </h3>
            <ul style={styles.featureList}>
              {result.analysis.keyFeatures.map((f, i) => (
                <li key={i} style={styles.featureItem}>
                  <span style={styles.featureBullet}>›</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Contributors */}
          {result.repo.contributors.length > 0 && (
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>
                <span style={styles.cardIcon}>◉</span> Top Contributors
              </h3>
              <div style={styles.contribRow}>
                {result.repo.contributors.map((c) => (
                  <a
                    key={c.login}
                    href={`https://github.com/${c.login}`}
                    target="_blank"
                    rel="noreferrer"
                    style={styles.contribCard}
                  >
                    <img
                      src={`https://github.com/${c.login}.png?size=48`}
                      alt={c.login}
                      style={styles.avatar}
                    />
                    <span style={styles.contribName}>{c.login}</span>
                    <span style={styles.contribCount}>{c.contributions} commits</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Footer */}
          <div style={styles.footer}>
            <a
              href={`https://github.com/${result.repo.fullName}`}
              target="_blank"
              rel="noreferrer"
              style={styles.ghLink}
            >
              View on GitHub ↗
            </a>
            {result.repo.license && (
              <span style={styles.license}>{result.repo.license}</span>
            )}
            <span style={styles.updated}>
              Updated {new Date(result.repo.updatedAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Stat Chip ─────────────────────────────────────────────────────────────────
function Stat({
  label,
  value,
  accent,
  color,
}: {
  label: string;
  value: string;
  accent?: boolean;
  color?: string;
}) {
  return (
    <div style={styles.statItem}>
      <span style={styles.statLabel}>{label}</span>
      <span
        style={{
          ...styles.statValue,
          color: color || (accent ? "#7DD3FC" : "#E2E8F0"),
        }}
      >
        {value}
      </span>
    </div>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "#050D1A",
    color: "#CBD5E1",
    fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace",
    padding: "0 0 80px",
    position: "relative",
    overflowX: "hidden",
  },
  grid: {
    position: "fixed",
    inset: 0,
    backgroundImage:
      "linear-gradient(rgba(125,211,252,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(125,211,252,0.03) 1px, transparent 1px)",
    backgroundSize: "40px 40px",
    pointerEvents: "none",
    zIndex: 0,
  },
  header: {
    position: "relative",
    zIndex: 1,
    textAlign: "center",
    padding: "60px 24px 32px",
  },
  logo: {
    display: "inline-flex",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
  },
  logoText: {
    fontSize: 28,
    fontWeight: 700,
    color: "#F1F5F9",
    letterSpacing: "-0.5px",
  },
  logoBadge: {
    fontSize: 11,
    fontWeight: 700,
    background: "linear-gradient(135deg,#7DD3FC,#818CF8)",
    color: "#050D1A",
    padding: "2px 7px",
    borderRadius: 4,
    letterSpacing: 1,
  },
  tagline: {
    color: "#64748B",
    fontSize: 14,
    margin: 0,
    letterSpacing: 0.5,
  },
  searchBox: {
    position: "relative",
    zIndex: 1,
    maxWidth: 720,
    margin: "0 auto 32px",
    padding: "0 24px",
  },
  inputRow: {
    display: "flex",
    alignItems: "center",
    background: "#0F1E2E",
    border: "1px solid #1E3A5F",
    borderRadius: 12,
    overflow: "hidden",
    boxShadow: "0 0 40px rgba(125,211,252,0.05)",
  },
  inputPrefix: {
    padding: "0 12px",
    color: "#334155",
    fontSize: 13,
    whiteSpace: "nowrap",
    borderRight: "1px solid #1E3A5F",
  },
  input: {
    flex: 1,
    background: "transparent",
    border: "none",
    outline: "none",
    color: "#E2E8F0",
    fontSize: 14,
    padding: "14px 16px",
    fontFamily: "inherit",
  },
  btn: {
    background: "linear-gradient(135deg,#0EA5E9,#6366F1)",
    color: "#fff",
    border: "none",
    padding: "14px 24px",
    fontSize: 13,
    fontWeight: 700,
    cursor: "pointer",
    letterSpacing: 0.5,
    fontFamily: "inherit",
    whiteSpace: "nowrap",
    transition: "opacity 0.2s",
  },
  btnDisabled: {
    opacity: 0.5,
    cursor: "not-allowed",
  },
  terminal: {
    position: "relative",
    zIndex: 1,
    maxWidth: 720,
    margin: "0 auto 32px",
    padding: "24px",
    background: "#080F1A",
    border: "1px solid #1E3A5F",
    borderRadius: 12,
    fontFamily: "inherit",
    fontSize: 13,
  },
  terminalLine: {
    padding: "3px 0",
    letterSpacing: 0.3,
  },
  cursor: {
    display: "inline-block",
    width: 8,
    height: 14,
    background: "#7DD3FC",
    marginTop: 4,
    animation: "blink 1s step-start infinite",
  },
  errorBox: {
    position: "relative",
    zIndex: 1,
    maxWidth: 720,
    margin: "0 auto 32px",
    padding: "16px 20px",
    background: "rgba(252,129,129,0.05)",
    border: "1px solid rgba(252,129,129,0.2)",
    borderRadius: 10,
    fontSize: 13,
  },
  results: {
    position: "relative",
    zIndex: 1,
    maxWidth: 900,
    margin: "0 auto",
    padding: "0 24px",
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  repoHeader: {
    display: "flex",
    gap: 24,
    background: "#0A1628",
    border: "1px solid #1E3A5F",
    borderRadius: 14,
    padding: "28px 32px",
    flexWrap: "wrap",
  },
  repoName: {
    margin: "0 0 8px",
    fontSize: 22,
    fontWeight: 700,
    color: "#F1F5F9",
    letterSpacing: "-0.5px",
  },
  repoDesc: {
    margin: "0 0 12px",
    color: "#64748B",
    fontSize: 13,
    lineHeight: 1.6,
  },
  tags: {
    display: "flex",
    flexWrap: "wrap",
    gap: 6,
  },
  tag: {
    background: "rgba(125,211,252,0.08)",
    border: "1px solid rgba(125,211,252,0.15)",
    color: "#7DD3FC",
    fontSize: 11,
    padding: "3px 9px",
    borderRadius: 20,
    letterSpacing: 0.3,
  },
  statsPill: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    minWidth: 140,
  },
  statItem: {
    display: "flex",
    justifyContent: "space-between",
    gap: 16,
    fontSize: 12,
  },
  statLabel: {
    color: "#475569",
  },
  statValue: {
    fontWeight: 700,
  },
  card: {
    background: "#0A1628",
    border: "1px solid #1E3A5F",
    borderRadius: 14,
    padding: "24px 28px",
  },
  cardTitle: {
    margin: "0 0 16px",
    fontSize: 13,
    fontWeight: 700,
    color: "#94A3B8",
    textTransform: "uppercase",
    letterSpacing: 1.5,
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  cardIcon: {
    color: "#7DD3FC",
  },
  prose: {
    margin: 0,
    fontSize: 14,
    lineHeight: 1.8,
    color: "#94A3B8",
  },
  highlight: {
    marginTop: 16,
    padding: "12px 16px",
    background: "rgba(125,211,252,0.05)",
    borderLeft: "3px solid #7DD3FC",
    fontSize: 13,
    color: "#7DD3FC",
    lineHeight: 1.6,
    borderRadius: "0 8px 8px 0",
    display: "flex",
    gap: 10,
    alignItems: "flex-start",
  },
  highlightIcon: {
    flexShrink: 0,
    marginTop: 1,
  },
  twoCol: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 16,
  },
  techGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: 12,
  },
  techCard: {
    background: "#080F1A",
    border: "1px solid #1E3A5F",
    borderRadius: 10,
    padding: "14px 16px",
  },
  techTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  techName: {
    fontWeight: 700,
    fontSize: 14,
    color: "#E2E8F0",
  },
  techCat: {
    fontSize: 10,
    padding: "2px 7px",
    borderRadius: 20,
    border: "1px solid",
    letterSpacing: 0.5,
    fontWeight: 600,
  },
  techRole: {
    margin: 0,
    fontSize: 12,
    color: "#475569",
    lineHeight: 1.5,
  },
  featureList: {
    margin: 0,
    padding: 0,
    listStyle: "none",
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  featureItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: 10,
    fontSize: 14,
    color: "#94A3B8",
    lineHeight: 1.6,
  },
  featureBullet: {
    color: "#7DD3FC",
    fontWeight: 700,
    flexShrink: 0,
    marginTop: 1,
  },
  contribRow: {
    display: "flex",
    gap: 12,
    flexWrap: "wrap",
  },
  contribCard: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 6,
    padding: "14px 18px",
    background: "#080F1A",
    border: "1px solid #1E3A5F",
    borderRadius: 10,
    textDecoration: "none",
    transition: "border-color 0.2s",
    minWidth: 90,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: "50%",
    border: "2px solid #1E3A5F",
  },
  contribName: {
    fontSize: 12,
    color: "#94A3B8",
    fontWeight: 600,
  },
  contribCount: {
    fontSize: 11,
    color: "#475569",
  },
  langBar: {
    display: "flex",
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 12,
    gap: 2,
  },
  langSegment: {
    borderRadius: 2,
    minWidth: 4,
  },
  langLegend: {
    display: "flex",
    flexWrap: "wrap",
    gap: "6px 16px",
  },
  langLabel: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    fontSize: 12,
    color: "#64748B",
  },
  langDot: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    flexShrink: 0,
  },
  footer: {
    display: "flex",
    gap: 20,
    alignItems: "center",
    fontSize: 12,
    color: "#334155",
    paddingTop: 4,
  },
  ghLink: {
    color: "#7DD3FC",
    textDecoration: "none",
    fontWeight: 600,
  },
  license: {
    padding: "3px 9px",
    background: "rgba(100,116,139,0.1)",
    border: "1px solid #1E3A5F",
    borderRadius: 20,
    color: "#475569",
  },
  updated: {
    marginLeft: "auto",
  },
};
import type { FetchedGitHubData } from "./types";

function buildLangBreakdown(languages: Record<string, number>): string {
  const total = Object.values(languages).reduce((a, b) => a + b, 0);
  if (total === 0) return "Unknown";

  return Object.entries(languages)
    .sort(([, a], [, b]) => b - a)
    .map(([lang, bytes]) => `${lang}: ${((bytes / total) * 100).toFixed(1)}%`)
    .join(", ");
}

export function buildPrompt(data: FetchedGitHubData): string {
  const { repoData, languages, readmeText, fileTree, contributors } = data;

  const langBreakdown = buildLangBreakdown(languages);
  const createdAt = new Date(repoData.created_at).toLocaleDateString();
  const updatedAt = new Date(repoData.updated_at).toLocaleDateString();
  const topContributors = contributors
    .map((c) => `${c.login} (${c.contributions} commits)`)
    .join(", ");

  return `Analyze this GitHub repository and return a JSON object with EXACTLY this structure:

{
  "overview": "2-3 sentence summary of what this project does and its purpose",
  "howItWorks": "3-5 sentence explanation of the architecture and how the system works",
  "techStack": [
    { "name": "Technology name", "role": "What it is used for", "category": "Frontend|Backend|Database|DevOps|Testing|Other" }
  ],
  "keyFeatures": ["feature 1", "feature 2", "feature 3", "feature 4"],
  "projectType": "Web App|CLI Tool|Library|API|Mobile App|Data Science|DevOps Tool|Other",
  "complexity": "Beginner|Intermediate|Advanced",
  "highlights": "One sentence on what makes this project interesting or notable"
}

Repository Data:
- Name: ${repoData.full_name}
- Description: ${repoData.description || "No description"}
- Stars: ${repoData.stargazers_count} | Forks: ${repoData.forks_count} | Issues: ${repoData.open_issues_count}
- Created: ${createdAt} | Last updated: ${updatedAt}
- License: ${repoData.license?.name || "None"}
- Topics: ${repoData.topics?.join(", ") || "None"}
- Default branch: ${repoData.default_branch}

Languages: ${langBreakdown}

Root files/folders:
${fileTree.slice(0, 20).join("\n")}

Top contributors: ${topContributors || "None"}

README (truncated):
${readmeText || "No README available"}

Return ONLY the raw JSON object. No markdown, no backticks, no explanation.`;
}
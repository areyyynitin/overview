import { buildPrompt } from "@/lib/buildPrompt";
import { fetchGitHubData } from "@/lib/fetchingGithubData";
import { runGroqAnalysis } from "@/lib/groqClient";
import { parseGitHubUrl } from "@/lib/parseGithubUrl";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { repoUrl } = await req.json();

    if (!repoUrl) {
      return NextResponse.json(
        { error: "Repository URL is required" },
        { status: 400 }
      );
    }

    const parsed = parseGitHubUrl(repoUrl);
    if (!parsed) {
      return NextResponse.json(
        { error: "Invalid GitHub URL. Use: https://github.com/owner/repo or owner/repo" },
        { status: 400 }
      );
    }

    const { owner, repo } = parsed;

    const githubData = await fetchGitHubData(owner, repo);
    const prompt = buildPrompt(githubData);
    const analysis = await runGroqAnalysis(prompt);

    return NextResponse.json({
      success: true,
      repo: {
        name: githubData.repoData.name,
        fullName: githubData.repoData.full_name,
        description: githubData.repoData.description,
        stars: githubData.repoData.stargazers_count,
        forks: githubData.repoData.forks_count,
        issues: githubData.repoData.open_issues_count,
        language: Object.keys(githubData.languages)[0] || "Unknown",
        languages: githubData.languages,
        topics: githubData.repoData.topics || [],
        license: githubData.repoData.license?.name || null,
        updatedAt: githubData.repoData.updated_at,
        contributors: githubData.contributors.slice(0, 5),
      },
      analysis,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
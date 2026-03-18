import type { FetchedGitHubData } from "./types";

const GITHUB_API = "https://api.github.com";

function buildHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) {
    headers["Authorization"] = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

function decodeReadme(content: string): string {
  return Buffer.from(content, "base64").toString("utf-8").slice(0, 3000);
}

function parseFileTree(contents: unknown): string[] {
  if (!Array.isArray(contents)) return [];
  return contents.map(
    (f: { name: string; type: string }) =>
      `${f.type === "dir" ? "📁" : "📄"} ${f.name}`
  );
}

export async function fetchGitHubData(
  owner: string,
  repo: string
): Promise<FetchedGitHubData> {
  const headers = buildHeaders();
  const base = `${GITHUB_API}/repos/${owner}/${repo}`;

  const [repoRes, languagesRes, readmeRes, contentsRes, contributorsRes] =
    await Promise.allSettled([
      fetch(base, { headers }),
      fetch(`${base}/languages`, { headers }),
      fetch(`${base}/readme`, { headers }),
      fetch(`${base}/contents`, { headers }),
      fetch(`${base}/contributors?per_page=5`, { headers }),
    ]);

  // Repo metadata is required — fail fast if missing
  const repoData =
    repoRes.status === "fulfilled" && repoRes.value.ok
      ? await repoRes.value.json()
      : null;

  if (!repoData) throw new Error("Repository not found or inaccessible");

  const languages =
    languagesRes.status === "fulfilled" && languagesRes.value.ok
      ? await languagesRes.value.json()
      : {};

  let readmeText = "";
  if (readmeRes.status === "fulfilled" && readmeRes.value.ok) {
    const raw = await readmeRes.value.json();
    readmeText = decodeReadme(raw.content);
  }

  let fileTree: string[] = [];
  if (contentsRes.status === "fulfilled" && contentsRes.value.ok) {
    fileTree = parseFileTree(await contentsRes.value.json());
  }

  const contributors =
    contributorsRes.status === "fulfilled" && contributorsRes.value.ok
      ? await contributorsRes.value.json()
      : [];

  return { repoData, languages, readmeText, fileTree, contributors };
}
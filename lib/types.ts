export interface GitHubRepoData {
  name: string;
  full_name: string;
  description: string;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  created_at: string;
  updated_at: string;
  license?: { name: string };
  topics: string[];
  default_branch: string;
}

export interface Contributor {
  login: string;
  contributions: number;
}

export interface FetchedGitHubData {
  repoData: GitHubRepoData;
  languages: Record<string, number>;
  readmeText: string;
  fileTree: string[];
  contributors: Contributor[];
}

export interface TechItem {
  name: string;
  role: string;
  category: "Frontend" | "Backend" | "Database" | "DevOps" | "Testing" | "Other";
}

export interface RepoAnalysis {
  overview: string;
  howItWorks: string;
  techStack: TechItem[];
  keyFeatures: string[];
  projectType: string;
  complexity: "Beginner" | "Intermediate" | "Advanced";
  highlights: string;
}

export interface AnalyzeApiResponse {
  success: boolean;
  repo: {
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
    contributors: Contributor[];
  };
  analysis: RepoAnalysis;
}
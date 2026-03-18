import { create } from "zustand";

export interface TechItem {
  name: string;
  role: string;
  category: string;
}

export interface Analysis {
  overview: string;
  howItWorks: string;
  techStack: TechItem[];
  keyFeatures: string[];
  projectType: string;
  complexity: string;
  highlights: string;
}

export interface RepoMeta {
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

export interface AnalyzerResult {
  repo: RepoMeta;
  analysis: Analysis;
}

interface AnalyzerState {
  url: string;
  loading: boolean;
  loadingStep: number;
  result: AnalyzerResult | null;
  error: string | null;

  setUrl: (url: string) => void;
  setLoading: (loading: boolean) => void;
  setLoadingStep: (step: number) => void;
  setResult: (result: AnalyzerResult | null) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export const useAnalyzerStore = create<AnalyzerState>((set) => ({
  url: "",
  loading: false,
  loadingStep: 0,
  result: null,
  error: null,

  setUrl: (url) => set({ url }),
  setLoading: (loading) => set({ loading }),
  setLoadingStep: (loadingStep) => set({ loadingStep }),
  setResult: (result) => set({ result }),
  setError: (error) => set({ error }),
  reset: () =>
    set({ loading: false, loadingStep: 0, result: null, error: null }),
}));
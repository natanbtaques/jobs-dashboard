export const MARKETS = ["brazil", "international"] as const;
export const JOB_STATUSES = ["new", "applied", "ignored"] as const;
export const JOB_SORTS = ["score", "recent"] as const;
export const REJECTION_REASONS = ["no_keywords", "below_min_score"] as const;

export type Market = (typeof MARKETS)[number];
export type JobStatus = (typeof JOB_STATUSES)[number];
export type JobSort = (typeof JOB_SORTS)[number];
export type RejectionReason = (typeof REJECTION_REASONS)[number];
export type JobTrack = "frontend" | "backend" | "fullstack";

export interface KeywordMatch {
  keyword: string;
  location: "title" | "description";
  weight: number;
  track: "frontend" | "backend";
}

export interface Adjustment {
  rule: string;
  points: number;
  reason: string;
}

export interface AIAnalysis {
  company: string;
  role: string;
  fit: string;
  flags: string;
  model: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  url: string | null;
  external_id: string | null;
  posted_at: string | null;
  salary: string | null;
  description: string;
  market: Market;
  score: number;
  qualified: boolean;
  rejection_reason: RejectionReason | null;
  track: JobTrack;
  frontend_score: number;
  backend_score: number;
  breakdown: { keywords: KeywordMatch[]; adjustments: Adjustment[] };
  ai_analysis: AIAnalysis | null;
  status: JobStatus;
  created_at: string;
  updated_at: string;
}

export interface JobList {
  total: number;
  limit: number;
  offset: number;
  items: Job[];
}

export interface WeekCount {
  week: string;
  received: number;
  qualified: number;
}

export interface Stats {
  total: number;
  qualified: number;
  ai_analyzed: number;
  by_status: Record<JobStatus, number>;
  by_market: Record<Market, number>;
  rejected_by_reason: Record<RejectionReason, number>;
  per_week: WeekCount[];
}

export interface JobFilters {
  market?: Market;
  status?: JobStatus;
  minScore?: number;
  includeRejected: boolean;
  sort: JobSort;
  page: number;
}

import "server-only";

import { API_TIMEOUT_MS, PAGE_SIZE, apiConfig } from "@/lib/config";
import type { Job, JobFilters, JobList, JobStatus, Stats } from "@/lib/types";

export class AnalyzerApiError extends Error {
  constructor(
    readonly path: string,
    readonly status: number,
  ) {
    super(`Analyzer API ${path} returned HTTP ${status}`);
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T | null> {
  const { url, key } = apiConfig();
  const response = await fetch(`${url}${path}`, {
    ...init,
    headers: { "X-API-Key": key, "Content-Type": "application/json", ...init?.headers },
    cache: "no-store",
    signal: AbortSignal.timeout(API_TIMEOUT_MS),
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new AnalyzerApiError(path.split("?")[0], response.status);
  return (await response.json()) as T;
}

async function requireBody<T>(path: string, init?: RequestInit): Promise<T> {
  const body = await request<T>(path, init);
  if (body === null) throw new AnalyzerApiError(path.split("?")[0], 404);
  return body;
}

export function listJobs(filters: JobFilters): Promise<JobList> {
  const params = new URLSearchParams({
    sort: filters.sort,
    include_rejected: String(filters.includeRejected),
    limit: String(PAGE_SIZE),
    offset: String((filters.page - 1) * PAGE_SIZE),
  });
  if (filters.market) params.set("market", filters.market);
  if (filters.status) params.set("status", filters.status);
  if (filters.minScore !== undefined) params.set("min_score", String(filters.minScore));
  return requireBody<JobList>(`/api/jobs?${params}`);
}

export function getJob(id: string): Promise<Job | null> {
  return request<Job>(`/api/jobs/${encodeURIComponent(id)}`);
}

export function getStats(): Promise<Stats> {
  return requireBody<Stats>("/api/stats");
}

export function updateJobStatus(id: string, status: JobStatus): Promise<Job> {
  return requireBody<Job>(`/api/jobs/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

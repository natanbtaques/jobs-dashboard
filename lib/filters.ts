import { JOB_SORTS, JOB_STATUSES, MARKETS, type JobFilters } from "@/lib/types";

type SearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function oneOf<T extends string>(options: readonly T[], value: string | undefined): T | undefined {
  return options.find((option) => option === value);
}

function integer(value: string | undefined, min: number, max: number): number | undefined {
  if (!value || !/^-?\d+$/.test(value)) return undefined;
  const parsed = Number(value);
  return parsed >= min && parsed <= max ? parsed : undefined;
}

export function parseFilters(params: SearchParams): JobFilters {
  return {
    market: oneOf(MARKETS, first(params.market)),
    status: oneOf(JOB_STATUSES, first(params.status)),
    minScore: integer(first(params.min_score), -10_000, 10_000),
    includeRejected: first(params.rejected) === "1",
    sort: oneOf(JOB_SORTS, first(params.sort)) ?? "score",
    page: integer(first(params.page), 1, 10_000) ?? 1,
  };
}

export function filtersToQuery(filters: JobFilters, page: number): string {
  const params = new URLSearchParams();
  if (filters.market) params.set("market", filters.market);
  if (filters.status) params.set("status", filters.status);
  if (filters.minScore !== undefined) params.set("min_score", String(filters.minScore));
  if (filters.includeRejected) params.set("rejected", "1");
  if (filters.sort !== "score") params.set("sort", filters.sort);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/?${query}` : "/";
}

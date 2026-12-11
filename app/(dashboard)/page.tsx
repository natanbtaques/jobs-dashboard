import { JobFilters } from "@/components/job-filters";
import { JobTable } from "@/components/job-table";
import { Pagination } from "@/components/pagination";
import { StatCards } from "@/components/stat-cards";
import { getStats, listJobs } from "@/lib/api";
import { PAGE_SIZE } from "@/lib/config";
import { parseFilters } from "@/lib/filters";

export default async function JobsPage({ searchParams }: PageProps<"/">) {
  const filters = parseFilters(await searchParams);
  const [stats, jobs] = await Promise.all([getStats(), listJobs(filters)]);

  return (
    <div className="flex flex-col gap-6">
      <StatCards stats={stats} />
      <section aria-label="Vagas" className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between">
          <h1 className="text-lg font-semibold">Vagas</h1>
          <span className="text-sm text-zinc-500">{jobs.total} encontradas</span>
        </div>
        <JobFilters filters={filters} />
        <JobTable jobs={jobs.items} />
        <Pagination filters={filters} total={jobs.total} pageSize={PAGE_SIZE} />
      </section>
    </div>
  );
}

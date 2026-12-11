import Link from "next/link";

import { AIBadge, MarketBadge, RejectedBadge, StatusBadge } from "@/components/badges";
import { TRACK_LABEL, formatDateTime } from "@/lib/labels";
import type { Job } from "@/lib/types";

export function JobTable({ jobs }: { jobs: Job[] }) {
  if (jobs.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500">
        Nenhuma vaga com esses filtros.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-zinc-200 bg-zinc-50 text-xs text-zinc-500">
          <tr>
            <th className="px-4 py-2 text-right font-medium">Nota</th>
            <th className="px-4 py-2 font-medium">Vaga</th>
            <th className="px-4 py-2 font-medium">Local</th>
            <th className="px-4 py-2 font-medium">Trilha</th>
            <th className="px-4 py-2 font-medium">Status</th>
            <th className="px-4 py-2 font-medium">Recebida</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {jobs.map((job) => (
            <tr key={job.id} className="hover:bg-zinc-50">
              <td className="px-4 py-3 text-right font-mono font-semibold tabular-nums">{job.score}</td>
              <td className="px-4 py-3">
                <Link href={`/jobs/${job.id}`} className="font-medium hover:underline">
                  {job.title}
                </Link>
                <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-zinc-500">
                  {job.company}
                  {job.ai_analysis && <AIBadge />}
                  {!job.qualified && <RejectedBadge />}
                </div>
              </td>
              <td className="px-4 py-3">
                <div className="flex flex-col items-start gap-1">
                  <MarketBadge market={job.market} />
                  <span className="text-xs text-zinc-500">{job.location}</span>
                </div>
              </td>
              <td className="px-4 py-3 text-zinc-600">{TRACK_LABEL[job.track]}</td>
              <td className="px-4 py-3">
                <StatusBadge status={job.status} />
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-zinc-500">{formatDateTime(job.created_at)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

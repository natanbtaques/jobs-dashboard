import { changeStatus } from "@/app/actions";
import { STATUS_LABEL } from "@/lib/labels";
import { JOB_STATUSES, type JobStatus } from "@/lib/types";

export function StatusButtons({ jobId, current }: { jobId: string; current: JobStatus }) {
  return (
    <form action={changeStatus.bind(null, jobId)} className="flex flex-wrap gap-2">
      {JOB_STATUSES.map((status) => (
        <button
          key={status}
          type="submit"
          name="status"
          value={status}
          disabled={status === current}
          aria-pressed={status === current}
          className="rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium hover:bg-zinc-100 disabled:border-zinc-900 disabled:bg-zinc-900 disabled:text-white"
        >
          {STATUS_LABEL[status]}
        </button>
      ))}
    </form>
  );
}

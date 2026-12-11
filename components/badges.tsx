import { MARKET_LABEL, STATUS_LABEL } from "@/lib/labels";
import type { JobStatus, Market } from "@/lib/types";

const STATUS_STYLE: Record<JobStatus, string> = {
  new: "bg-sky-50 text-sky-800 ring-sky-200",
  applied: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  ignored: "bg-zinc-100 text-zinc-600 ring-zinc-200",
};

const base = "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset";

export function StatusBadge({ status }: { status: JobStatus }) {
  return <span className={`${base} ${STATUS_STYLE[status]}`}>{STATUS_LABEL[status]}</span>;
}

export function MarketBadge({ market }: { market: Market }) {
  return <span className={`${base} bg-white text-zinc-700 ring-zinc-200`}>{MARKET_LABEL[market]}</span>;
}

export function AIBadge() {
  return <span className={`${base} bg-violet-50 text-violet-800 ring-violet-200`}>IA</span>;
}

export function RejectedBadge() {
  return <span className={`${base} bg-red-50 text-red-800 ring-red-200`}>Reprovada</span>;
}

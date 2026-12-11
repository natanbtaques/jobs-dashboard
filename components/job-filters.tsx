import Link from "next/link";

import { MARKET_LABEL, STATUS_LABEL } from "@/lib/labels";
import { JOB_STATUSES, MARKETS, type JobFilters as Filters } from "@/lib/types";

const field = "rounded-md border border-zinc-300 bg-white px-2 py-1.5 text-sm";

export function JobFilters({ filters }: { filters: Filters }) {
  return (
    <form action="/" className="flex flex-wrap items-end gap-3">
      <label className="flex flex-col gap-1 text-xs text-zinc-600">
        Mercado
        <select name="market" defaultValue={filters.market ?? ""} className={field}>
          <option value="">Todos</option>
          {MARKETS.map((m) => (
            <option key={m} value={m}>
              {MARKET_LABEL[m]}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-xs text-zinc-600">
        Status
        <select name="status" defaultValue={filters.status ?? ""} className={field}>
          <option value="">Todos</option>
          {JOB_STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS_LABEL[s]}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-xs text-zinc-600">
        Nota mínima
        <input
          name="min_score"
          type="number"
          inputMode="numeric"
          defaultValue={filters.minScore}
          className={`${field} w-28`}
        />
      </label>
      <label className="flex flex-col gap-1 text-xs text-zinc-600">
        Ordem
        <select name="sort" defaultValue={filters.sort} className={field}>
          <option value="score">Maior nota</option>
          <option value="recent">Mais recentes</option>
        </select>
      </label>
      <label className="flex items-center gap-2 pb-2 text-sm text-zinc-700">
        <input type="checkbox" name="rejected" value="1" defaultChecked={filters.includeRejected} />
        Incluir reprovadas
      </label>
      <div className="flex gap-2">
        <button type="submit" className="rounded-md bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white">
          Filtrar
        </button>
        <Link href="/" className="rounded-md px-3 py-1.5 text-sm text-zinc-600 hover:bg-zinc-100">
          Limpar
        </Link>
      </div>
    </form>
  );
}

import Link from "next/link";

import { filtersToQuery } from "@/lib/filters";
import type { JobFilters } from "@/lib/types";

const link = "rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm hover:bg-zinc-100";

export function Pagination({ filters, total, pageSize }: { filters: JobFilters; total: number; pageSize: number }) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  if (pages === 1) return null;

  return (
    <nav aria-label="Paginação" className="flex items-center justify-between text-sm text-zinc-600">
      <span>
        Página {filters.page} de {pages}
      </span>
      <div className="flex gap-2">
        {filters.page > 1 && (
          <Link href={filtersToQuery(filters, filters.page - 1)} className={link}>
            Anterior
          </Link>
        )}
        {filters.page < pages && (
          <Link href={filtersToQuery(filters, filters.page + 1)} className={link}>
            Próxima
          </Link>
        )}
      </div>
    </nav>
  );
}

import { formatPoints } from "@/lib/labels";
import type { Job } from "@/lib/types";

const WHERE = { title: "título", description: "descrição" } as const;

export function ScoreBreakdown({ job }: { job: Job }) {
  const keywords = [...job.breakdown.keywords].sort((a, b) => b.weight - a.weight);
  const { adjustments } = job.breakdown;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div>
        <h3 className="text-sm font-semibold">
          Palavras-chave{" "}
          <span className="font-normal text-zinc-500">
            (frontend {job.frontend_score} · backend {job.backend_score})
          </span>
        </h3>
        {keywords.length === 0 ? (
          <p className="mt-2 text-sm text-zinc-500">Nenhuma palavra-chave encontrada.</p>
        ) : (
          <ul className="mt-2 divide-y divide-zinc-100 text-sm">
            {keywords.map((k) => (
              <li key={`${k.keyword}|${k.location}`} className="flex justify-between gap-3 py-1.5">
                <span>
                  {k.keyword} <span className="text-xs text-zinc-500">no {WHERE[k.location]}</span>
                </span>
                <span className="font-mono tabular-nums">{formatPoints(k.weight)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div>
        <h3 className="text-sm font-semibold">Bônus e penalidades</h3>
        {adjustments.length === 0 ? (
          <p className="mt-2 text-sm text-zinc-500">Nenhum ajuste.</p>
        ) : (
          <ul className="mt-2 divide-y divide-zinc-100 text-sm">
            {adjustments.map((a) => (
              <li key={a.rule} className="flex justify-between gap-3 py-1.5">
                <span>
                  <span className="font-mono text-xs text-zinc-500">{a.rule}</span>
                  <br />
                  {a.reason}
                </span>
                <span
                  className={`font-mono tabular-nums ${a.points < 0 ? "text-red-700" : "text-emerald-700"}`}
                >
                  {formatPoints(a.points)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

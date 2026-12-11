import { MARKET_LABEL, REJECTION_LABEL, formatWeek } from "@/lib/labels";
import { MARKETS, REJECTION_REASONS, type Stats } from "@/lib/types";

function Card({ label, value, detail }: { label: string; value: number; detail?: string }) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4">
      <p className="text-sm text-zinc-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p>
      {detail && <p className="mt-1 text-xs text-zinc-500">{detail}</p>}
    </div>
  );
}

export function StatCards({ stats }: { stats: Stats }) {
  const rejected = stats.total - stats.qualified;
  const markets = MARKETS.map((m) => `${MARKET_LABEL[m]} ${stats.by_market[m]}`).join(" · ");
  const reasons = REJECTION_REASONS.map((r) => `${REJECTION_LABEL[r]}: ${stats.rejected_by_reason[r]}`).join(" · ");
  const thisWeek = stats.per_week.at(-1);

  return (
    <section aria-label="Resumo" className="grid grid-cols-2 gap-3 lg:grid-cols-5">
      <Card label="Vagas aprovadas" value={stats.qualified} detail={markets} />
      <Card label="Candidaturas" value={stats.by_status.applied} detail={`${stats.by_status.new} ainda novas`} />
      <Card label="Analisadas pela IA" value={stats.ai_analyzed} />
      <Card label="Reprovadas" value={rejected} detail={reasons} />
      <Card
        label="Recebidas na semana"
        value={thisWeek?.received ?? 0}
        detail={thisWeek ? `desde ${formatWeek(thisWeek.week)} · ${thisWeek.qualified} aprovadas` : "nenhuma ainda"}
      />
    </section>
  );
}

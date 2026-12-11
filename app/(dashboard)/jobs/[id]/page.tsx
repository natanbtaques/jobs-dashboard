import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AIBadge, MarketBadge, RejectedBadge, StatusBadge } from "@/components/badges";
import { ScoreBreakdown } from "@/components/score-breakdown";
import { StatusButtons } from "@/components/status-buttons";
import { getJob } from "@/lib/api";
import { REJECTION_LABEL, TRACK_LABEL, formatDateTime } from "@/lib/labels";

export const metadata: Metadata = { title: "Vaga · Vagas" };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-5">
      <h2 className="mb-3 font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export default async function JobPage({ params }: PageProps<"/jobs/[id]">) {
  const { id } = await params;
  const job = UUID.test(id) ? await getJob(id) : null;
  if (!job) notFound();

  const ai = job.ai_analysis;
  const aiFields = ai
    ? [
        ["Empresa", ai.company],
        ["Vaga", ai.role],
        ["Encaixe", ai.fit],
        ["Alertas", ai.flags],
      ]
    : [];

  return (
    <div className="flex flex-col gap-5">
      <Link href="/" className="text-sm text-zinc-500 hover:underline">
        ← Voltar para a lista
      </Link>

      <header className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="text-xl font-semibold">{job.title}</h1>
          <p className="mt-1 text-zinc-600">
            {job.company} · {job.location || "Local não informado"}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <MarketBadge market={job.market} />
            <StatusBadge status={job.status} />
            {ai && <AIBadge />}
            {!job.qualified && <RejectedBadge />}
            <span className="text-xs text-zinc-500">
              {TRACK_LABEL[job.track]} · recebida em {formatDateTime(job.created_at)}
              {job.salary && ` · ${job.salary}`}
            </span>
          </div>
        </div>
        <div className="text-right">
          <p className="font-mono text-3xl font-semibold tabular-nums">{job.score}</p>
          <p className="text-xs text-zinc-500">
            {job.rejection_reason ? REJECTION_LABEL[job.rejection_reason] : "pontos"}
          </p>
        </div>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <StatusButtons jobId={job.id} current={job.status} />
        {job.url && (
          <a
            href={job.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-zinc-700"
          >
            Abrir vaga ↗
          </a>
        )}
      </div>

      {ai && (
        <Section title="Análise da IA">
          <dl className="grid gap-3 text-sm">
            {aiFields.map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs font-medium text-zinc-500">{label}</dt>
                <dd className="mt-0.5">{value || "—"}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-zinc-400">Modelo: {ai.model}</p>
        </Section>
      )}

      <Section title="Como a nota foi calculada">
        <ScoreBreakdown job={job} />
      </Section>

      <Section title="Descrição">
        <p className="text-sm leading-relaxed whitespace-pre-line text-zinc-700">{job.description || "—"}</p>
      </Section>
    </div>
  );
}

import Link from "next/link";

export default function JobNotFound() {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-6">
      <h1 className="font-semibold">Vaga não encontrada</h1>
      <Link href="/" className="mt-2 inline-block text-sm text-zinc-600 hover:underline">
        ← Voltar para a lista
      </Link>
    </div>
  );
}

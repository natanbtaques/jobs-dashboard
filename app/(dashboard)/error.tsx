"use client";

export default function DashboardError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="rounded-xl border border-red-200 bg-red-50 p-6">
      <h1 className="font-semibold text-red-900">Não foi possível carregar os dados</h1>
      <p className="mt-1 text-sm text-red-800">
        A API de análise não respondeu. Ela pode estar acordando o banco; tente de novo em alguns segundos.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-4 rounded-md bg-red-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-800"
      >
        Tentar de novo
      </button>
    </div>
  );
}

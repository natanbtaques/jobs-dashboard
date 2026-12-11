export default function Loading() {
  return (
    <div className="flex animate-pulse flex-col gap-6" aria-busy="true">
      <p className="text-sm text-zinc-500">Carregando… o primeiro acesso do dia leva alguns segundos.</p>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="h-24 rounded-xl bg-zinc-200" />
        ))}
      </div>
      <div className="h-96 rounded-xl bg-zinc-200" />
    </div>
  );
}

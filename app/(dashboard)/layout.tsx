import Link from "next/link";

import { logout } from "@/app/actions";
import { requireSession } from "@/lib/session";

export default async function DashboardLayout({ children }: LayoutProps<"/">) {
  await requireSession();

  return (
    <>
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/" className="font-semibold">
            Painel de vagas
          </Link>
          <form action={logout}>
            <button type="submit" className="rounded-md px-3 py-1.5 text-sm text-zinc-600 hover:bg-zinc-100">
              Sair
            </button>
          </form>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">{children}</main>
    </>
  );
}

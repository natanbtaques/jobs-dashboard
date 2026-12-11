import type { Metadata } from "next";

import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Entrar · Vagas" };

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center p-6">
      <div className="w-full max-w-sm rounded-xl border border-zinc-200 bg-white p-8 shadow-sm">
        <h1 className="text-xl font-semibold">Painel de vagas</h1>
        <p className="mt-1 mb-6 text-sm text-zinc-500">Entre com a senha do painel.</p>
        <LoginForm />
      </div>
    </main>
  );
}

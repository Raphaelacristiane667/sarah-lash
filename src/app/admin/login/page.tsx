"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ErrorMessage } from "@/components/feedback/error-message";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@sarahlash.demo");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!email.includes("@") || password.length < 4) {
      setError("Informe um e-mail válido e senha com pelo menos 4 caracteres.");
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    router.push("/admin/agenda");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-4">
      <div className="w-full max-w-md rounded-xl border border-white/10 bg-ivory p-8">
        <p className="text-xs tracking-[0.25em] text-gold uppercase">Sarah Lash</p>
        <h1 className="mt-2 font-heading text-3xl text-ink">Painel da Sarah</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Parte do mesmo site Sarah Lash. Aqui você vê sua agenda, clientes e
          agendamentos. Login demonstrativo da Etapa 1.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Senha</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>
          {error ? <ErrorMessage message={error} /> : null}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Entrando..." : "Entrar"}
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          <Link href="/" className="text-gold hover:underline">
            Voltar ao site
          </Link>
          {" · "}
          Recuperação de senha (em breve)
        </p>
      </div>
    </div>
  );
}

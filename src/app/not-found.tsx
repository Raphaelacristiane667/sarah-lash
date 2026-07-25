import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ivory px-4 text-center">
      <p className="text-xs tracking-[0.25em] text-gold uppercase">Sarah Lash</p>
      <h1 className="mt-3 font-heading text-4xl text-ink">Página não encontrada</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        O endereço acessado não existe ou foi removido.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">Voltar ao início</Link>
      </Button>
    </div>
  );
}

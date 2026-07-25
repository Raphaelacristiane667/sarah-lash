interface LegalPageProps {
  title: string;
  updatedAt: string;
  children: React.ReactNode;
}

export function LegalPage({ title, updatedAt, children }: LegalPageProps) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-xs tracking-[0.2em] text-gold uppercase">Informações legais</p>
      <h1 className="mt-3 font-heading text-4xl text-ink">{title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">Atualizado em {updatedAt}</p>
      <div className="prose-legal mt-10 space-y-4 text-sm leading-relaxed text-ink/80">
        {children}
      </div>
    </article>
  );
}

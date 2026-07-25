import Link from "next/link";

const footerLinks = [
  { href: "/politica-de-privacidade", label: "Política de privacidade" },
  { href: "/termos-de-uso", label: "Termos de uso" },
  { href: "/politica-de-cancelamento", label: "Cancelamento" },
  { href: "/contato", label: "Contato" },
  { href: "/admin/login", label: "Painel da Sarah" },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-ink text-ivory">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="font-heading text-3xl">Sarah Lash</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/70">
            Extensões de cílios personalizadas com atendimento exclusivo e
            agendamento online seguro.
          </p>
        </div>
        <div>
          <p className="text-xs tracking-[0.2em] text-gold uppercase">Navegação</p>
          <ul className="mt-4 space-y-2">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-ivory/80 transition-colors hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-ivory/50">
        © {new Date().getFullYear()} Sarah Lash — Dados fictícios de demonstração.
      </div>
    </footer>
  );
}

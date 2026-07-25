import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { getBookingById } from "@/modules/bookings/queries/list-bookings";
import { formatCurrencyBRL, formatDateTimeBR, formatPhoneBR } from "@/lib/formatters";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function AdminBookingDetailPage({ params }: PageProps) {
  const { id } = await params;
  const details = await getBookingById(id);
  if (!details) notFound();

  return (
    <AdminPageShell title={`Agendamento ${details.booking.publicCode}`}>
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="space-y-4 rounded-xl border border-border bg-white p-5 lg:col-span-2">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={details.booking.status} />
            {details.payment ? <StatusBadge status={details.payment.status} /> : null}
          </div>
          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">Cliente</dt>
              <dd className="font-medium">{details.customer.name}</dd>
              <dd className="text-muted-foreground">
                {formatPhoneBR(details.customer.phone)}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Serviço</dt>
              <dd className="font-medium">{details.service.name}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Profissional</dt>
              <dd className="font-medium">{details.professional.displayName}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Horário</dt>
              <dd className="font-medium">{formatDateTimeBR(details.booking.startAt)}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Total</dt>
              <dd>{formatCurrencyBRL(details.booking.totalAmountCents)}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Sinal / Restante</dt>
              <dd>
                {formatCurrencyBRL(details.booking.depositAmountCents)} /{" "}
                {formatCurrencyBRL(details.booking.remainingAmountCents)}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-2 border-t border-border pt-4">
            <Button size="sm" disabled>
              Confirmar manualmente
            </Button>
            <Button size="sm" variant="outline" disabled>
              Reagendar
            </Button>
            <Button size="sm" variant="outline" disabled>
              Cancelar
            </Button>
            <Button size="sm" variant="outline" disabled>
              Concluir
            </Button>
            <Button size="sm" variant="ghost" disabled>
              Marcar ausência
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Ações reais serão habilitadas nas Etapas 4 e 5.
          </p>
        </section>

        <section className="rounded-xl border border-border bg-white p-5">
          <h2 className="font-heading text-xl">Histórico de status</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {details.statusHistory.map((h, i) => (
              <li key={i} className="border-b border-border/60 pb-3 last:border-0">
                <p className="font-medium">{h.newStatus}</p>
                <p className="text-xs text-muted-foreground">
                  {formatDateTimeBR(h.createdAt)}
                  {h.reason ? ` · ${h.reason}` : ""}
                </p>
              </li>
            ))}
          </ul>
          <Button asChild variant="outline" size="sm" className="mt-4">
            <Link href="/admin/agendamentos">Voltar</Link>
          </Button>
        </section>
      </div>
    </AdminPageShell>
  );
}

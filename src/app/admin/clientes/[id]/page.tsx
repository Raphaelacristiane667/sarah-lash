import { notFound } from "next/navigation";
import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { StatCard } from "@/components/admin/stat-card";
import { StatusBadge } from "@/components/admin/status-badge";
import { getCustomerHistory } from "@/modules/customers/queries/list-customers";
import { formatCurrencyBRL, formatDateTimeBR, formatPhoneBR } from "@/lib/formatters";
import { EmptyState } from "@/components/feedback/empty-state";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function AdminCustomerDetailPage({ params }: PageProps) {
  const { id } = await params;
  const history = await getCustomerHistory(id);
  if (!history) notFound();

  return (
    <AdminPageShell title={history.customer.name}>
      <p className="mb-6 text-sm text-muted-foreground">
        {formatPhoneBR(history.customer.phone)} · {history.customer.email}
      </p>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total" value={String(history.totalBookings)} />
        <StatCard label="Concluídos" value={String(history.completedBookings)} />
        <StatCard label="Cancelamentos" value={String(history.cancelledBookings)} />
        <StatCard label="Ausências" value={String(history.noShowBookings)} />
        <StatCard
          label="Total gasto"
          value={formatCurrencyBRL(history.totalSpentCents)}
        />
      </div>

      <section className="mt-8 rounded-xl border border-border bg-white p-5">
        <h2 className="font-heading text-xl">Histórico</h2>
        {history.bookingHistory.length === 0 ? (
          <EmptyState
            className="mt-4 border-0"
            title="Sem agendamentos"
            description="Esta cliente ainda não possui histórico."
          />
        ) : (
          <ul className="mt-4 space-y-3">
            {history.bookingHistory.map((b) => (
              <li
                key={b.id}
                className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3 text-sm last:border-0"
              >
                <div>
                  <p className="font-medium">{b.serviceName}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDateTimeBR(b.startAt)}
                  </p>
                </div>
                <StatusBadge status={b.bookingStatus} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </AdminPageShell>
  );
}

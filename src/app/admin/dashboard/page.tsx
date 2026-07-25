import Link from "next/link";
import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { StatCard } from "@/components/admin/stat-card";
import { StatusBadge } from "@/components/admin/status-badge";
import { getDashboardSummary } from "@/modules/reports/queries/get-dashboard-summary";
import { formatCurrencyBRL, formatDateTimeBR, formatPhoneBR } from "@/lib/formatters";

export default async function AdminDashboardPage() {
  const data = await getDashboardSummary();

  return (
    <AdminPageShell title="Dashboard">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Hoje" value={String(data.todayBookings)} hint="Agendamentos" />
        <StatCard label="Semana" value={String(data.weekBookings)} />
        <StatCard label="Confirmados" value={String(data.confirmedBookings)} />
        <StatCard label="Aguardando Pix" value={String(data.pendingBookings)} />
        <StatCard
          label="Faturamento do mês"
          value={formatCurrencyBRL(data.monthlyRevenueCents)}
        />
        <StatCard
          label="Sinais recebidos"
          value={formatCurrencyBRL(data.receivedDepositsCents)}
        />
        <StatCard
          label="Valores restantes"
          value={formatCurrencyBRL(data.pendingReceivablesCents)}
        />
        <StatCard label="Cancelados" value={String(data.cancelledBookings)} />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <section className="rounded-xl border border-border bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-heading text-xl">Próximos atendimentos</h2>
            <Link href="/admin/agenda" className="text-xs text-gold hover:underline">
              Ver agenda
            </Link>
          </div>
          <ul className="space-y-3">
            {data.upcomingBookings.map((b) => (
              <li
                key={b.id}
                className="flex items-start justify-between gap-3 border-b border-border/70 pb-3 last:border-0"
              >
                <div>
                  <p className="font-medium text-ink">{b.customerName}</p>
                  <p className="text-xs text-muted-foreground">
                    {b.serviceName} · {formatDateTimeBR(b.startAt)}
                  </p>
                </div>
                <StatusBadge status={b.bookingStatus} />
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-white p-5">
          <h2 className="font-heading text-xl">Pagamentos recentes</h2>
          <ul className="mt-4 space-y-3">
            {data.recentPayments.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-3 text-sm">
                <div>
                  <p className="font-medium">{p.customerName}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatCurrencyBRL(p.amountCents)}
                  </p>
                </div>
                <StatusBadge status={p.status} />
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-white p-5">
          <h2 className="font-heading text-xl">Serviços mais procurados</h2>
          <ul className="mt-4 space-y-3">
            {data.topServices.map((s) => (
              <li key={s.serviceName} className="flex justify-between text-sm">
                <span>
                  {s.serviceName}{" "}
                  <span className="text-muted-foreground">({s.bookingCount})</span>
                </span>
                <span className="font-medium">{formatCurrencyBRL(s.revenueCents)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-white p-5">
          <h2 className="font-heading text-xl">Clientes recentes</h2>
          <ul className="mt-4 space-y-3">
            {data.recentCustomers.map((c) => (
              <li key={c.id} className="text-sm">
                <p className="font-medium">{c.name}</p>
                <p className="text-xs text-muted-foreground">
                  {formatPhoneBR(c.phone)} · {formatDateTimeBR(c.lastBookingAt)}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </AdminPageShell>
  );
}

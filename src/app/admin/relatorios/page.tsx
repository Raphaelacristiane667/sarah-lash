import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { StatCard } from "@/components/admin/stat-card";
import { getDashboardSummary } from "@/modules/reports/queries/get-dashboard-summary";
import { formatCurrencyBRL } from "@/lib/formatters";

export default async function AdminReportsPage() {
  const data = await getDashboardSummary();

  return (
    <AdminPageShell title="Relatórios">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          label="Faturamento do mês"
          value={formatCurrencyBRL(data.monthlyRevenueCents)}
        />
        <StatCard
          label="Sinais recebidos"
          value={formatCurrencyBRL(data.receivedDepositsCents)}
        />
        <StatCard
          label="Valores em aberto"
          value={formatCurrencyBRL(data.pendingReceivablesCents)}
        />
        <StatCard label="Bookings da semana" value={String(data.weekBookings)} />
        <StatCard label="Cancelamentos" value={String(data.cancelledBookings)} />
        <StatCard label="Taxa de conversão" value="78%" hint="Demo" />
      </div>
      <p className="mt-6 text-sm text-muted-foreground">
        Relatórios detalhados e exportações serão implementados na Etapa 7 com views
        PostgreSQL.
      </p>
    </AdminPageShell>
  );
}

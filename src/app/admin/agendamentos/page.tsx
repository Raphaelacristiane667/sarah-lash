import Link from "next/link";
import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { listBookings } from "@/modules/bookings/queries/list-bookings";
import { formatCurrencyBRL, formatDateTimeBR } from "@/lib/formatters";

export default async function AdminBookingsPage() {
  const bookings = await listBookings();

  return (
    <AdminPageShell
      title="Agendamentos"
      actions={
        <Button size="sm" disabled>
          Criar manualmente (Etapa 4)
        </Button>
      }
    >
      <div className="overflow-hidden rounded-xl border border-border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Código</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Serviço</TableHead>
              <TableHead>Quando</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Sinal</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookings.map((b) => (
              <TableRow key={b.id}>
                <TableCell className="font-medium">{b.publicCode}</TableCell>
                <TableCell>{b.customerName}</TableCell>
                <TableCell>{b.serviceName}</TableCell>
                <TableCell>{formatDateTimeBR(b.startAt)}</TableCell>
                <TableCell>
                  <StatusBadge status={b.bookingStatus} />
                </TableCell>
                <TableCell>{formatCurrencyBRL(b.depositAmountCents)}</TableCell>
                <TableCell>
                  <Button asChild size="sm" variant="ghost">
                    <Link href={`/admin/agendamentos/${b.id}`}>Abrir</Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </AdminPageShell>
  );
}

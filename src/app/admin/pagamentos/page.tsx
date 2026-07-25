import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { StatusBadge } from "@/components/admin/status-badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { listBookings } from "@/modules/bookings/queries/list-bookings";
import { formatCurrencyBRL } from "@/lib/formatters";

export default async function AdminPaymentsPage() {
  const bookings = await listBookings();

  return (
    <AdminPageShell title="Pagamentos">
      <div className="overflow-hidden rounded-xl border border-border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Booking</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Valor do sinal</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Provedor</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookings.map((b) => (
              <TableRow key={b.id}>
                <TableCell className="font-medium">{b.publicCode}</TableCell>
                <TableCell>{b.customerName}</TableCell>
                <TableCell>{formatCurrencyBRL(b.depositAmountCents)}</TableCell>
                <TableCell>
                  <StatusBadge status={b.paymentStatus} />
                </TableCell>
                <TableCell>Mercado Pago (demo)</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </AdminPageShell>
  );
}

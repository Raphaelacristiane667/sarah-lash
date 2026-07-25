import Link from "next/link";
import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { listCustomers } from "@/modules/customers/queries/list-customers";
import { formatCurrencyBRL, formatPhoneBR } from "@/lib/formatters";

export default async function AdminCustomersPage() {
  const customers = await listCustomers();

  return (
    <AdminPageShell title="Clientes">
      <div className="overflow-hidden rounded-xl border border-border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nome</TableHead>
              <TableHead>Contato</TableHead>
              <TableHead>Agendamentos</TableHead>
              <TableHead>Total gasto</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {customers.map((c) => (
              <TableRow key={c.id}>
                <TableCell className="font-medium">{c.name}</TableCell>
                <TableCell>
                  <div className="text-sm">{formatPhoneBR(c.phone)}</div>
                  <div className="text-xs text-muted-foreground">{c.email}</div>
                </TableCell>
                <TableCell>{c.totalBookings}</TableCell>
                <TableCell>{formatCurrencyBRL(c.totalSpentCents)}</TableCell>
                <TableCell>
                  <Button asChild size="sm" variant="ghost">
                    <Link href={`/admin/clientes/${c.id}`}>Histórico</Link>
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

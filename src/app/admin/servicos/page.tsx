import Link from "next/link";
import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { listActiveServices } from "@/modules/catalog/queries/list-services";
import { formatCurrencyBRL } from "@/lib/formatters";

export default async function AdminServicesPage() {
  const services = await listActiveServices();

  return (
    <AdminPageShell
      title="Serviços"
      actions={
        <Button asChild size="sm">
          <Link href="/admin/servicos/novo">Novo serviço</Link>
        </Button>
      }
    >
      <div className="overflow-hidden rounded-xl border border-border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nome</TableHead>
              <TableHead>Categoria</TableHead>
              <TableHead>Duração</TableHead>
              <TableHead>Preço</TableHead>
              <TableHead>Destaque</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {services.map((s) => (
              <TableRow key={s.id}>
                <TableCell className="font-medium">{s.name}</TableCell>
                <TableCell>{s.categoryName}</TableCell>
                <TableCell>{s.durationMinutes} min</TableCell>
                <TableCell>{formatCurrencyBRL(s.defaultPriceCents)}</TableCell>
                <TableCell>
                  {s.featured ? (
                    <Badge variant="secondary">Sim</Badge>
                  ) : (
                    <span className="text-muted-foreground">Não</span>
                  )}
                </TableCell>
                <TableCell>
                  <Button asChild size="sm" variant="ghost">
                    <Link href={`/admin/servicos/${s.id}`}>Editar</Link>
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

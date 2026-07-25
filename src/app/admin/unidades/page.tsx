import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { Badge } from "@/components/ui/badge";

export default function AdminUnitsPage() {
  return (
    <AdminPageShell title="Unidades">
      <div className="rounded-xl border border-border bg-white p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-heading text-2xl text-ink">Sarah Lash · Centro</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Rua das Flores, 100 · São Paulo/SP · CEP 01000-000
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              contato@sarahlash.demo · (11) 90000-0000
            </p>
          </div>
          <Badge variant="secondary">Ativa</Badge>
        </div>
      </div>
    </AdminPageShell>
  );
}

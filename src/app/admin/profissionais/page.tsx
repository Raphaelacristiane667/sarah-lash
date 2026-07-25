import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { mockProfessional } from "@/mocks/data";
import { Badge } from "@/components/ui/badge";

export default function AdminProfessionalsPage() {
  return (
    <AdminPageShell title="Profissionais">
      <div className="rounded-xl border border-border bg-white p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-heading text-2xl text-ink">
              {mockProfessional.displayName}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Unidade Centro · Preparado para multi-profissional
            </p>
          </div>
          <Badge variant="secondary">Ativa</Badge>
        </div>
      </div>
    </AdminPageShell>
  );
}

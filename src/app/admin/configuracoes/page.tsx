import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function AdminSettingsPage() {
  return (
    <AdminPageShell title="Configurações">
      <form className="max-w-xl space-y-4 rounded-xl border border-border bg-white p-6">
        <div className="space-y-2">
          <Label htmlFor="deposit">Percentual de sinal padrão (%)</Label>
          <Input id="deposit" type="number" defaultValue={50} disabled />
        </div>
        <div className="space-y-2">
          <Label htmlFor="expiration">Expiração da reserva (minutos)</Label>
          <Input id="expiration" type="number" defaultValue={15} disabled />
        </div>
        <div className="space-y-2">
          <Label htmlFor="timezone">Fuso horário</Label>
          <Input id="timezone" defaultValue="America/Sao_Paulo" disabled />
        </div>
        <div className="space-y-2">
          <Label htmlFor="interval">Intervalo entre atendimentos (minutos)</Label>
          <Input id="interval" type="number" defaultValue={10} disabled />
        </div>
        <Button type="button" disabled>
          Salvar (Etapa 2+)
        </Button>
      </form>
    </AdminPageShell>
  );
}

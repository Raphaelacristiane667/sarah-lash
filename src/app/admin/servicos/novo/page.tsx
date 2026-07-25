import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function AdminNewServicePage() {
  return (
    <AdminPageShell title="Novo serviço">
      <form className="max-w-xl space-y-4 rounded-xl border border-border bg-white p-6">
        <div className="space-y-2">
          <Label htmlFor="name">Nome</Label>
          <Input id="name" placeholder="Ex.: Volume Brasileiro" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="price">Preço (R$)</Label>
          <Input id="price" type="number" min={0} step="0.01" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="duration">Duração (minutos)</Label>
          <Input id="duration" type="number" min={1} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="description">Descrição</Label>
          <Textarea id="description" rows={4} />
        </div>
        <Button type="button" disabled>
          Salvar (Etapa 3)
        </Button>
        <p className="text-xs text-muted-foreground">
          Formulário visual da Etapa 1. Persistência chegará com Prisma/Supabase.
        </p>
      </form>
    </AdminPageShell>
  );
}

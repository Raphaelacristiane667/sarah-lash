import { notFound } from "next/navigation";
import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getServiceById } from "@/modules/catalog/queries/list-services";
import { fromCents } from "@/lib/money/currency";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function AdminEditServicePage({ params }: PageProps) {
  const { id } = await params;
  const service = await getServiceById(id);
  if (!service) notFound();

  return (
    <AdminPageShell title={`Editar · ${service.name}`}>
      <form className="max-w-xl space-y-4 rounded-xl border border-border bg-white p-6">
        <div className="space-y-2">
          <Label htmlFor="name">Nome</Label>
          <Input id="name" defaultValue={service.name} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="price">Preço (R$)</Label>
          <Input
            id="price"
            type="number"
            defaultValue={fromCents(service.defaultPriceCents)}
            step="0.01"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="duration">Duração (minutos)</Label>
          <Input id="duration" type="number" defaultValue={service.durationMinutes} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="description">Descrição</Label>
          <Textarea id="description" rows={4} defaultValue={service.description} />
        </div>
        <div className="flex gap-2">
          <Button type="button" disabled>
            Salvar alterações
          </Button>
          <Button type="button" variant="outline" disabled>
            Desativar
          </Button>
        </div>
      </form>
    </AdminPageShell>
  );
}

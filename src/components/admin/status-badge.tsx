import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const styles: Record<string, string> = {
  CONFIRMED: "bg-emerald-50 text-emerald-800 border-emerald-200",
  PENDING_PAYMENT: "bg-amber-50 text-amber-800 border-amber-200",
  PENDING: "bg-amber-50 text-amber-800 border-amber-200",
  APPROVED: "bg-emerald-50 text-emerald-800 border-emerald-200",
  CANCELLED: "bg-rose-50 text-rose-800 border-rose-200",
  COMPLETED: "bg-sky-50 text-sky-800 border-sky-200",
  NO_SHOW: "bg-stone-100 text-stone-700 border-stone-200",
  EXPIRED: "bg-stone-100 text-stone-700 border-stone-200",
};

const labels: Record<string, string> = {
  CONFIRMED: "Confirmado",
  PENDING_PAYMENT: "Aguardando pagamento",
  PENDING: "Pendente",
  APPROVED: "Aprovado",
  CANCELLED: "Cancelado",
  COMPLETED: "Concluído",
  NO_SHOW: "Ausência",
  EXPIRED: "Expirado",
  RESCHEDULE_REQUESTED: "Reagendamento",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <Badge
      variant="outline"
      className={cn("font-normal", styles[status] ?? "bg-muted text-muted-foreground")}
    >
      {labels[status] ?? status}
    </Badge>
  );
}

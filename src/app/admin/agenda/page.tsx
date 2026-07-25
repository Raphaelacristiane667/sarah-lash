import Link from "next/link";
import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { SarahAgenda } from "@/components/calendar/sarah-agenda";
import { Button } from "@/components/ui/button";
import { listProfessionalAgenda } from "@/modules/bookings/queries/list-professional-agenda";

export default async function AdminAgendaPage() {
  const agenda = await listProfessionalAgenda();

  return (
    <AdminPageShell
      title="Minha agenda"
      actions={
        <Button asChild size="sm">
          <Link href="/admin/agendamentos">Ver todos</Link>
        </Button>
      }
    >
      <SarahAgenda agenda={agenda} />
    </AdminPageShell>
  );
}

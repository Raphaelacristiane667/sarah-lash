import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { EmptyState } from "@/components/feedback/empty-state";

const notifications = [
  {
    id: "1",
    title: "Pagamento aprovado",
    message: "Sinal de Ana Clara Mendes confirmado (demo).",
    unread: true,
  },
  {
    id: "2",
    title: "Agendamento confirmado",
    message: "SLH-8F2K9A confirmado para hoje (demo).",
    unread: true,
  },
  {
    id: "3",
    title: "Webhook com falha",
    message: "Evento ignorado na demonstração — sem integração real.",
    unread: false,
  },
];

export default function AdminNotificationsPage() {
  return (
    <AdminPageShell title="Notificações">
      {notifications.length === 0 ? (
        <EmptyState title="Nenhuma notificação" description="Avisos do sistema aparecerão aqui." />
      ) : (
        <ul className="space-y-3">
          {notifications.map((n) => (
            <li
              key={n.id}
              className="rounded-xl border border-border bg-white px-5 py-4"
            >
              <div className="flex items-center gap-2">
                <p className="font-medium text-ink">{n.title}</p>
                {n.unread ? (
                  <span className="size-2 rounded-full bg-gold" aria-label="Não lida" />
                ) : null}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{n.message}</p>
            </li>
          ))}
        </ul>
      )}
    </AdminPageShell>
  );
}

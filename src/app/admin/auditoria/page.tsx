import { AdminPageShell } from "@/components/admin/admin-page-shell";

const logs = [
  {
    id: "1",
    action: "LOGIN",
    entity: "users",
    detail: "admin@sarahlash.demo acessou o painel (demo)",
    at: "25/07/2026 10:12",
  },
  {
    id: "2",
    action: "VIEW",
    entity: "bookings",
    detail: "Visualização de SLH-8F2K9A",
    at: "25/07/2026 10:15",
  },
];

export default function AdminAuditPage() {
  return (
    <AdminPageShell title="Auditoria">
      <ul className="space-y-3">
        {logs.map((log) => (
          <li key={log.id} className="rounded-xl border border-border bg-white px-5 py-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-medium text-ink">
                {log.action} · {log.entity}
              </p>
              <time className="text-xs text-muted-foreground">{log.at}</time>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{log.detail}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-muted-foreground">
        Logs append-only reais na Etapa 7. Sem tokens, senhas ou chaves.
      </p>
    </AdminPageShell>
  );
}

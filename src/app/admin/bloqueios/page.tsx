import { AdminPageShell } from "@/components/admin/admin-page-shell";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/feedback/empty-state";

const mockBlocks = [
  {
    id: "1",
    title: "Almoço",
    reason: "LUNCH",
    when: "Segunda a sexta · 12:00–13:00",
  },
  {
    id: "2",
    title: "Feriado municipal (demo)",
    reason: "HOLIDAY",
    when: "15/08/2026 · dia inteiro",
  },
];

export default function AdminBlocksPage() {
  return (
    <AdminPageShell
      title="Bloqueios"
      actions={
        <Button size="sm" disabled>
          Novo bloqueio
        </Button>
      }
    >
      {mockBlocks.length === 0 ? (
        <EmptyState
          title="Nenhum bloqueio"
          description="Bloqueios de agenda aparecerão aqui."
        />
      ) : (
        <ul className="space-y-3">
          {mockBlocks.map((b) => (
            <li
              key={b.id}
              className="rounded-xl border border-border bg-white px-5 py-4"
            >
              <p className="font-medium text-ink">{b.title}</p>
              <p className="text-sm text-muted-foreground">{b.when}</p>
              <p className="mt-1 text-xs tracking-wide text-gold uppercase">{b.reason}</p>
            </li>
          ))}
        </ul>
      )}
    </AdminPageShell>
  );
}

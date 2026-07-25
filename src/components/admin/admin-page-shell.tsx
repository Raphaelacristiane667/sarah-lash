import { AdminTopbar } from "@/components/layout/admin-topbar";

interface AdminPageShellProps {
  title: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
}

export function AdminPageShell({ title, children, actions }: AdminPageShellProps) {
  return (
    <>
      <AdminTopbar title={title} />
      <div className="flex-1 px-4 py-6 md:px-6">
        {actions ? <div className="mb-6 flex justify-end">{actions}</div> : null}
        {children}
      </div>
    </>
  );
}

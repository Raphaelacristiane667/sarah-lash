"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  ClipboardList,
  CreditCard,
  FileSearch,
  LayoutDashboard,
  Lock,
  LogOut,
  MapPin,
  Bell,
  Settings,
  Sparkles,
  Users,
  BarChart3,
  UserRound,
} from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin/agenda", label: "Minha agenda", icon: CalendarDays },
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/agendamentos", label: "Agendamentos", icon: ClipboardList },
  { href: "/admin/clientes", label: "Clientes", icon: Users },
  { href: "/admin/servicos", label: "Serviços", icon: Sparkles },
  { href: "/admin/pagamentos", label: "Pagamentos", icon: CreditCard },
  { href: "/admin/bloqueios", label: "Bloqueios", icon: Lock },
  { href: "/admin/profissionais", label: "Profissionais", icon: UserRound },
  { href: "/admin/unidades", label: "Unidades", icon: MapPin },
  { href: "/admin/notificacoes", label: "Notificações", icon: Bell },
  { href: "/admin/relatorios", label: "Relatórios", icon: BarChart3 },
  { href: "/admin/configuracoes", label: "Configurações", icon: Settings },
  { href: "/admin/auditoria", label: "Auditoria", icon: FileSearch },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 flex-col bg-sidebar text-sidebar-foreground">
      <div className="border-b border-sidebar-border px-5 py-6">
        <Link href="/admin/agenda" className="block">
          <span className="font-heading text-2xl text-ivory">Sarah Lash</span>
          <span className="mt-1 block text-[10px] tracking-[0.25em] text-gold uppercase">
            Painel da Sarah
          </span>
        </Link>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Admin">
        {links.map((link) => {
          const active = pathname.startsWith(link.href);
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                active
                  ? "bg-sidebar-accent text-gold"
                  : "text-ivory/75 hover:bg-sidebar-accent hover:text-ivory",
              )}
            >
              <Icon className="size-4 shrink-0" aria-hidden />
              {link.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-sidebar-border p-3">
        <Link
          href="/admin/login"
          className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-ivory/70 transition-colors hover:bg-sidebar-accent hover:text-ivory"
        >
          <LogOut className="size-4" aria-hidden />
          Sair
        </Link>
      </div>
    </aside>
  );
}

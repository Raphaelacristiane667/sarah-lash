"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { AdminSidebar } from "@/components/layout/admin-sidebar";

interface AdminTopbarProps {
  title: string;
}

export function AdminTopbar({ title }: AdminTopbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center justify-between border-b border-border bg-white/80 px-4 py-3 backdrop-blur md:px-6">
      <div className="flex items-center gap-3">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className="inline-flex size-8 items-center justify-center rounded-lg hover:bg-muted lg:hidden"
            aria-label="Menu"
          >
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0">
            <AdminSidebar />
          </SheetContent>
        </Sheet>
        <h1 className="font-heading text-2xl text-ink md:text-3xl">{title}</h1>
      </div>
      <p className="hidden text-xs tracking-wide text-muted-foreground sm:block">
        Ambiente de demonstração
      </p>
    </div>
  );
}

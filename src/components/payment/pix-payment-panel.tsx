"use client";

import { useState } from "react";
import Link from "next/link";
import { Copy, Check, QrCode } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { formatCurrencyBRL, formatDateTimeBR } from "@/lib/formatters";
import { mockPixPayment } from "@/mocks/data";

interface PixPaymentPanelProps {
  bookingCode: string;
}

export function PixPaymentPanel({ bookingCode }: PixPaymentPanelProps) {
  const [copied, setCopied] = useState(false);
  const payment = { ...mockPixPayment, bookingCode };

  async function copyPix() {
    try {
      await navigator.clipboard.writeText(payment.pixCopyPaste);
      setCopied(true);
      toast.success("Pix Copia e Cola copiado");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Não foi possível copiar. Selecione o texto manualmente.");
    }
  }

  return (
    <div className="mx-auto max-w-lg">
      <div className="rounded-xl border border-border bg-white p-6 sm:p-8">
        <p className="text-xs tracking-[0.2em] text-gold uppercase">Pagamento Pix</p>
        <h1 className="mt-2 font-heading text-3xl text-ink">Finalize seu sinal</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Código do agendamento:{" "}
          <span className="font-medium text-ink">{bookingCode}</span>
        </p>

        <dl className="mt-6 space-y-2 rounded-lg bg-ivory p-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Serviço</dt>
            <dd>{payment.serviceName}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Horário</dt>
            <dd>{formatDateTimeBR(payment.startAt)}</dd>
          </div>
          <div className="flex justify-between border-t border-border pt-2">
            <dt className="text-muted-foreground">Sinal (50%)</dt>
            <dd className="font-medium text-gold">
              {formatCurrencyBRL(payment.amountCents)}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Pagar até</dt>
            <dd>{formatDateTimeBR(payment.expiresAt)}</dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-col items-center">
          <div
            className="flex size-52 items-center justify-center rounded-xl border border-dashed border-gold/50 bg-ivory"
            role="img"
            aria-label="QR Code Pix de demonstração"
          >
            <div className="text-center">
              <QrCode className="mx-auto size-16 text-ink/70" strokeWidth={1} />
              <p className="mt-2 text-xs text-muted-foreground">QR Code demo</p>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <p className="mb-2 text-sm font-medium">Pix Copia e Cola</p>
          <div className="rounded-lg border border-border bg-muted/40 p-3 font-mono text-[11px] break-all text-muted-foreground">
            {payment.pixCopyPaste}
          </div>
          <Button type="button" variant="outline" className="mt-3 w-full" onClick={copyPix}>
            {copied ? (
              <>
                <Check className="size-4" /> Copiado
              </>
            ) : (
              <>
                <Copy className="size-4" /> Copiar código Pix
              </>
            )}
          </Button>
        </div>

        <div className="mt-8 border-t border-border pt-6">
          <p className="mb-3 text-xs text-muted-foreground">
            Em produção, a confirmação ocorre automaticamente via webhook do Mercado
            Pago. Aqui você pode simular a aprovação.
          </p>
          <Button asChild className="w-full">
            <Link href={`/confirmacao/${bookingCode}`}>Simular pagamento aprovado</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

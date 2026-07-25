"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ErrorMessage } from "@/components/feedback/error-message";
import { getBookingByCode } from "@/modules/bookings/queries/list-bookings";
import { formatCurrencyBRL, formatDateTimeBR } from "@/lib/formatters";
import type { BookingDetailsDTO } from "@/modules/bookings/dtos/booking.dto";

export default function LookupBookingPage() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BookingDetailsDTO | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);
    const booking = await getBookingByCode(code.trim().toUpperCase());
    setLoading(false);
    if (!booking) {
      setError("Agendamento não encontrado. Tente códigos como SLH-8F2K9A ou SLH-DEMO01.");
      return;
    }
    setResult(booking);
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-14 sm:px-6">
      <h1 className="font-heading text-4xl text-ink">Consultar agendamento</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Informe o código recebido no e-mail ou na tela de pagamento.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div className="space-y-2">
          <Label htmlFor="code">Código do agendamento</Label>
          <Input
            id="code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="SLH-XXXXXX"
            required
          />
        </div>
        {error ? <ErrorMessage message={error} /> : null}
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? "Consultando..." : "Consultar"}
        </Button>
      </form>

      {result ? (
        <div className="mt-8 rounded-xl border border-border bg-white p-5 text-sm">
          <p className="font-heading text-2xl text-ink">{result.booking.publicCode}</p>
          <dl className="mt-4 space-y-2">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Status</dt>
              <dd>{result.booking.status}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Serviço</dt>
              <dd>{result.service.name}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Quando</dt>
              <dd>{formatDateTimeBR(result.booking.startAt)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Sinal</dt>
              <dd>{formatCurrencyBRL(result.booking.depositAmountCents)}</dd>
            </div>
          </dl>
          {result.booking.status === "PENDING_PAYMENT" ? (
            <Button asChild className="mt-5 w-full">
              <Link href={`/pagamento/${result.booking.publicCode}`}>Ir para pagamento</Link>
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

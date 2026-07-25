import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatCurrencyBRL, formatDateTimeBR } from "@/lib/formatters";
import { getBookingByCode } from "@/modules/bookings/queries/list-bookings";
import { mockPixPayment } from "@/mocks/data";

interface PageProps {
  params: Promise<{ bookingCode: string }>;
}

export const metadata = {
  title: "Agendamento confirmado",
};

export default async function ConfirmationPage({ params }: PageProps) {
  const { bookingCode } = await params;
  const details = await getBookingByCode(bookingCode);

  const serviceName = details?.service.name ?? mockPixPayment.serviceName;
  const startAt = details?.booking.startAt ?? mockPixPayment.startAt;
  const deposit =
    details?.booking.depositAmountCents ?? mockPixPayment.amountCents;
  const remaining =
    details?.booking.remainingAmountCents ?? mockPixPayment.amountCents;

  return (
    <div className="mx-auto max-w-lg px-4 py-16 sm:px-6">
      <div className="rounded-xl border border-border bg-white p-8 text-center">
        <CheckCircle2 className="mx-auto size-14 text-gold" strokeWidth={1.25} aria-hidden />
        <h1 className="mt-4 font-heading text-3xl text-ink">Agendamento confirmado</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Pagamento do sinal aprovado. Você receberá um e-mail com os detalhes
          (demonstração).
        </p>

        <dl className="mt-8 space-y-2 rounded-lg bg-ivory p-4 text-left text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Código</dt>
            <dd className="font-medium">{bookingCode}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Serviço</dt>
            <dd>{serviceName}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Data e hora</dt>
            <dd>{formatDateTimeBR(startAt)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Sinal pago</dt>
            <dd>{formatCurrencyBRL(deposit)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Restante no dia</dt>
            <dd>{formatCurrencyBRL(remaining)}</dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild>
            <Link href="/">Voltar ao início</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/consultar-agendamento">Consultar agendamento</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

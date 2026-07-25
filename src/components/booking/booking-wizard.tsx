"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { format, addDays } from "date-fns";
import { ptBR } from "date-fns/locale";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import type { ServiceDetailsDTO } from "@/modules/catalog/dtos/service.dto";
import { listAvailableSlots } from "@/modules/availability/queries/list-available-slots";
import { mockProfessional } from "@/mocks/data";
import { formatCurrencyBRL, formatTimeBR } from "@/lib/formatters";
import { calculateDepositCents } from "@/lib/money/currency";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { ErrorMessage } from "@/components/feedback/error-message";
import { cn } from "@/lib/utils";

interface BookingWizardProps {
  service: ServiceDetailsDTO;
}

type Step = 1 | 2 | 3;

export function BookingWizard({ service }: BookingWizardProps) {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [selectedDate, setSelectedDate] = useState(
    format(addDays(new Date(), 1), "yyyy-MM-dd"),
  );
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [privacy, setPrivacy] = useState(false);
  const [terms, setTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const dates = useMemo(
    () =>
      Array.from({ length: 7 }).map((_, i) => {
        const d = addDays(new Date(), i + 1);
        return {
          value: format(d, "yyyy-MM-dd"),
          label: format(d, "EEE dd/MM", { locale: ptBR }),
        };
      }),
    [],
  );

  const slotsQuery = useQuery({
    queryKey: ["slots", selectedDate, service.id],
    queryFn: () => listAvailableSlots(selectedDate),
  });

  const deposit = calculateDepositCents(
    service.defaultPriceCents,
    service.depositPercentage,
  );

  function goNext() {
    setFormError(null);
    if (step === 1 && !selectedSlot) {
      setFormError("Selecione um horário disponível.");
      return;
    }
    if (step < 3) setStep((s) => (s + 1) as Step);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setFormError("Preencha nome, e-mail e telefone.");
      return;
    }
    if (!privacy || !terms) {
      setFormError("Aceite a política de privacidade e os termos de uso.");
      return;
    }

    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    toast.success("Reserva temporária criada (demonstração)");
    router.push("/pagamento/SLH-DEMO01");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
      <div className="rounded-xl border border-border bg-white p-5 sm:p-8">
        <ol className="mb-8 flex gap-2 text-xs tracking-wide uppercase" aria-label="Etapas">
          {["Horário", "Dados", "Confirmar"].map((label, index) => {
            const n = (index + 1) as Step;
            return (
              <li
                key={label}
                className={cn(
                  "flex-1 rounded-full border px-2 py-2 text-center",
                  step >= n
                    ? "border-gold bg-gold/10 text-ink"
                    : "border-border text-muted-foreground",
                )}
              >
                {n}. {label}
              </li>
            );
          })}
        </ol>

        {formError ? <ErrorMessage message={formError} className="mb-6" /> : null}

        {step === 1 ? (
          <div className="space-y-6">
            <div>
              <p className="text-sm font-medium text-ink">Profissional</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {mockProfessional.displayName}
              </p>
            </div>

            <div>
              <p className="mb-3 text-sm font-medium text-ink">Escolha a data</p>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {dates.map((d) => (
                  <button
                    key={d.value}
                    type="button"
                    onClick={() => {
                      setSelectedDate(d.value);
                      setSelectedSlot(null);
                    }}
                    className={cn(
                      "min-w-[88px] rounded-lg border px-3 py-2 text-sm capitalize transition-colors",
                      selectedDate === d.value
                        ? "border-ink bg-ink text-ivory"
                        : "border-border bg-ivory hover:border-gold",
                    )}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 text-sm font-medium text-ink">Horários disponíveis</p>
              {slotsQuery.isLoading ? (
                <LoadingSkeleton rows={4} />
              ) : slotsQuery.isError ? (
                <ErrorMessage message="Não foi possível carregar os horários." />
              ) : (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {slotsQuery.data?.map((slot) => (
                    <button
                      key={slot.startAt}
                      type="button"
                      disabled={!slot.available}
                      onClick={() => setSelectedSlot(slot.startAt)}
                      className={cn(
                        "rounded-lg border px-3 py-3 text-sm transition-colors",
                        !slot.available && "cursor-not-allowed opacity-40",
                        selectedSlot === slot.startAt
                          ? "border-gold bg-gold/15 text-ink"
                          : "border-border hover:border-gold",
                      )}
                    >
                      {formatTimeBR(slot.startAt)}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Button type="button" onClick={goNext} className="w-full sm:w-auto">
              Continuar
            </Button>
          </div>
        ) : null}

        {step === 2 ? (
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              goNext();
            }}
          >
            <div className="space-y-2">
              <Label htmlFor="name">Nome completo</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Telefone / WhatsApp</Label>
              <Input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                autoComplete="tel"
                placeholder="(11) 98765-4321"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Observações (opcional)</Label>
              <Textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </div>
            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={() => setStep(1)}>
                Voltar
              </Button>
              <Button type="submit">Continuar</Button>
            </div>
          </form>
        ) : null}

        {step === 3 ? (
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="rounded-lg bg-ivory p-4 text-sm leading-relaxed">
              <p>
                <strong>Serviço:</strong> {service.name}
              </p>
              <p className="mt-1">
                <strong>Profissional:</strong> {mockProfessional.displayName}
              </p>
              <p className="mt-1">
                <strong>Horário:</strong>{" "}
                {selectedSlot ? formatTimeBR(selectedSlot) : "—"} em{" "}
                {format(new Date(`${selectedDate}T12:00:00`), "dd/MM/yyyy")}
              </p>
              <p className="mt-1">
                <strong>Cliente:</strong> {name}
              </p>
            </div>

            <div className="space-y-3">
              <label className="flex items-start gap-3 text-sm">
                <Checkbox
                  checked={privacy}
                  onCheckedChange={(v) => setPrivacy(v === true)}
                  aria-required
                />
                <span>
                  Li e aceito a{" "}
                  <a href="/politica-de-privacidade" className="text-gold underline">
                    política de privacidade
                  </a>
                  .
                </span>
              </label>
              <label className="flex items-start gap-3 text-sm">
                <Checkbox
                  checked={terms}
                  onCheckedChange={(v) => setTerms(v === true)}
                  aria-required
                />
                <span>
                  Li e aceito os{" "}
                  <a href="/termos-de-uso" className="text-gold underline">
                    termos de uso
                  </a>
                  .
                </span>
              </label>
            </div>

            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={() => setStep(2)}>
                Voltar
              </Button>
              <Button type="submit" disabled={submitting}>
                {submitting ? "Gerando Pix..." : "Gerar pagamento Pix"}
              </Button>
            </div>
          </form>
        ) : null}
      </div>

      <aside className="h-fit rounded-xl border border-border bg-ink p-6 text-ivory">
        <p className="text-xs tracking-[0.2em] text-gold uppercase">Resumo</p>
        <h2 className="mt-2 font-heading text-2xl">{service.name}</h2>
        <dl className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-ivory/60">Duração</dt>
            <dd>{service.durationMinutes} min</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-ivory/60">Total</dt>
            <dd>{formatCurrencyBRL(service.defaultPriceCents)}</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-white/10 pt-3">
            <dt className="text-ivory/60">Sinal (50%)</dt>
            <dd className="text-gold">{formatCurrencyBRL(deposit)}</dd>
          </div>
        </dl>
        <p className="mt-6 text-xs text-ivory/50">
          Valores calculados no backend na versão final. Demonstração com mocks.
        </p>
      </aside>
    </div>
  );
}

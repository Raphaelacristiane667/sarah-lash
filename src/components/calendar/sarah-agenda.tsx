import Link from "next/link";
import {
  addDays,
  eachDayOfInterval,
  format,
  isSameDay,
  parseISO,
  startOfWeek,
} from "date-fns";
import { ptBR } from "date-fns/locale";
import { Clock, Phone, User } from "lucide-react";
import type { BookingListItemDTO } from "@/modules/bookings/dtos/booking.dto";
import type { ProfessionalAgendaDTO } from "@/modules/bookings/queries/list-professional-agenda";
import { formatPhoneBR, formatTimeBR } from "@/lib/formatters";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/feedback/empty-state";
import { cn } from "@/lib/utils";

function BookingCard({ booking }: { booking: BookingListItemDTO }) {
  return (
    <article className="rounded-xl border border-border bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-heading text-xl text-ink">{booking.customerName}</p>
          <p className="mt-1 text-sm text-muted-foreground">{booking.serviceName}</p>
        </div>
        <StatusBadge status={booking.bookingStatus} />
      </div>
      <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
        <div className="inline-flex items-center gap-2 text-ink/80">
          <Clock className="size-3.5 text-gold" aria-hidden />
          <span>
            {formatTimeBR(booking.startAt)} – {formatTimeBR(booking.endAt)}
          </span>
        </div>
        <div className="inline-flex items-center gap-2 text-ink/80">
          <Phone className="size-3.5 text-gold" aria-hidden />
          <span>{formatPhoneBR(booking.customerPhone)}</span>
        </div>
        <div className="inline-flex items-center gap-2 text-ink/80 sm:col-span-2">
          <User className="size-3.5 text-gold" aria-hidden />
          <span>Código {booking.publicCode}</span>
        </div>
      </dl>
      <div className="mt-4">
        <Button asChild size="sm" variant="outline">
          <Link href={`/admin/agendamentos/${booking.id}`}>Ver detalhes</Link>
        </Button>
      </div>
    </article>
  );
}

function DayColumn({
  day,
  bookings,
  isToday,
}: {
  day: Date;
  bookings: BookingListItemDTO[];
  isToday: boolean;
}) {
  return (
    <div
      className={cn(
        "min-h-[180px] rounded-xl border p-3",
        isToday ? "border-gold bg-gold/5" : "border-border bg-white",
      )}
    >
      <p className="text-xs tracking-wide text-muted-foreground uppercase">
        {format(day, "EEE", { locale: ptBR })}
      </p>
      <p className={cn("font-heading text-2xl", isToday ? "text-gold" : "text-ink")}>
        {format(day, "dd")}
      </p>
      <ul className="mt-3 space-y-2">
        {bookings.length === 0 ? (
          <li className="text-xs text-muted-foreground">Livre</li>
        ) : (
          bookings.map((b) => (
            <li key={b.id}>
              <Link
                href={`/admin/agendamentos/${b.id}`}
                className="block rounded-lg border border-border bg-ivory px-2.5 py-2 transition-colors hover:border-gold"
              >
                <p className="text-xs font-medium text-ink">
                  {formatTimeBR(b.startAt)} · {b.customerName}
                </p>
                <p className="truncate text-[11px] text-muted-foreground">{b.serviceName}</p>
              </Link>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

interface SarahAgendaProps {
  agenda: ProfessionalAgendaDTO;
}

export function SarahAgenda({ agenda }: SarahAgendaProps) {
  const now = new Date();
  const weekStart = startOfWeek(now, { weekStartsOn: 1 });
  const weekDays = eachDayOfInterval({
    start: weekStart,
    end: addDays(weekStart, 6),
  });

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-border bg-ink px-5 py-6 text-ivory sm:px-6">
        <p className="text-xs tracking-[0.22em] text-gold uppercase">Painel da Sarah</p>
        <h2 className="mt-2 font-heading text-3xl">Minha agenda</h2>
        <p className="mt-2 max-w-xl text-sm text-ivory/70">
          Olá, {agenda.professionalName}. Aqui você acompanha seus atendimentos do dia e
          da semana.
        </p>
        <div className="mt-5 flex flex-wrap gap-4 text-sm">
          <div className="rounded-lg bg-white/10 px-4 py-2">
            <p className="text-ivory/60">Hoje</p>
            <p className="font-heading text-2xl text-gold">{agenda.today.length}</p>
          </div>
          <div className="rounded-lg bg-white/10 px-4 py-2">
            <p className="text-ivory/60">Esta semana</p>
            <p className="font-heading text-2xl">{agenda.week.length}</p>
          </div>
          <div className="rounded-lg bg-white/10 px-4 py-2">
            <p className="text-ivory/60">Próximos 14 dias</p>
            <p className="font-heading text-2xl">{agenda.upcoming.length}</p>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h3 className="font-heading text-2xl text-ink">Hoje</h3>
            <p className="text-sm text-muted-foreground capitalize">
              {format(now, "EEEE, dd 'de' MMMM", { locale: ptBR })}
            </p>
          </div>
        </div>
        {agenda.today.length === 0 ? (
          <EmptyState
            title="Nenhum atendimento hoje"
            description="Sua agenda do dia está livre."
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {agenda.today.map((booking) => (
              <BookingCard key={booking.id} booking={booking} />
            ))}
          </div>
        )}
      </section>

      <section>
        <h3 className="mb-4 font-heading text-2xl text-ink">Semana</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {weekDays.map((day) => {
            const dayBookings = agenda.week.filter((b) =>
              isSameDay(parseISO(b.startAt), day),
            );
            return (
              <DayColumn
                key={day.toISOString()}
                day={day}
                bookings={dayBookings}
                isToday={isSameDay(day, now)}
              />
            );
          })}
        </div>
      </section>

      <section>
        <h3 className="mb-4 font-heading text-2xl text-ink">Próximos atendimentos</h3>
        <div className="overflow-hidden rounded-xl border border-border bg-white">
          <ul className="divide-y divide-border">
            {agenda.upcoming.map((b) => (
              <li
                key={b.id}
                className="flex flex-col gap-2 px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-medium text-ink">
                    {format(parseISO(b.startAt), "dd/MM", { locale: ptBR })} ·{" "}
                    {formatTimeBR(b.startAt)} · {b.customerName}
                  </p>
                  <p className="text-xs text-muted-foreground">{b.serviceName}</p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={b.bookingStatus} />
                  <Button asChild size="sm" variant="ghost">
                    <Link href={`/admin/agendamentos/${b.id}`}>Abrir</Link>
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

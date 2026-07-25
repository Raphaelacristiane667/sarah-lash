import { mockBookings, mockProfessional } from "@/mocks/data";
import type { BookingListItemDTO } from "@/modules/bookings/dtos/booking.dto";
import {
  addDays,
  endOfDay,
  endOfWeek,
  isSameDay,
  isWithinInterval,
  parseISO,
  startOfDay,
  startOfWeek,
} from "date-fns";

export interface ProfessionalAgendaDTO {
  professionalId: string;
  professionalName: string;
  today: BookingListItemDTO[];
  week: BookingListItemDTO[];
  upcoming: BookingListItemDTO[];
  all: BookingListItemDTO[];
}

function sortByStart(a: BookingListItemDTO, b: BookingListItemDTO): number {
  return parseISO(a.startAt).getTime() - parseISO(b.startAt).getTime();
}

export async function listProfessionalAgenda(
  professionalId = mockProfessional.id,
): Promise<ProfessionalAgendaDTO> {
  const now = new Date();
  const weekStart = startOfWeek(now, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(now, { weekStartsOn: 1 });

  const all = mockBookings
    .filter((b) => b.professionalName === mockProfessional.displayName)
    .slice()
    .sort(sortByStart);

  const today = all.filter((b) => isSameDay(parseISO(b.startAt), now));

  const week = all.filter((b) =>
    isWithinInterval(parseISO(b.startAt), { start: weekStart, end: weekEnd }),
  );

  const upcoming = all.filter(
    (b) =>
      parseISO(b.startAt) >= startOfDay(now) &&
      parseISO(b.startAt) <= endOfDay(addDays(now, 14)) &&
      b.bookingStatus !== "CANCELLED" &&
      b.bookingStatus !== "EXPIRED",
  );

  return {
    professionalId,
    professionalName: mockProfessional.displayName,
    today,
    week,
    upcoming,
    all,
  };
}

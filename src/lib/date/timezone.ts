import { formatInTimeZone, toZonedTime } from "date-fns-tz";
import { addMinutes, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";

export const APP_TIMEZONE = "America/Sao_Paulo";

export function toSaoPaulo(date: Date | string): Date {
  const value = typeof date === "string" ? parseISO(date) : date;
  return toZonedTime(value, APP_TIMEZONE);
}

export function formatDateBR(date: Date | string): string {
  const value = typeof date === "string" ? parseISO(date) : date;
  return formatInTimeZone(value, APP_TIMEZONE, "dd/MM/yyyy", { locale: ptBR });
}

export function formatTimeBR(date: Date | string): string {
  const value = typeof date === "string" ? parseISO(date) : date;
  return formatInTimeZone(value, APP_TIMEZONE, "HH:mm", { locale: ptBR });
}

export function formatDateTimeBR(date: Date | string): string {
  const value = typeof date === "string" ? parseISO(date) : date;
  return formatInTimeZone(value, APP_TIMEZONE, "dd/MM/yyyy 'às' HH:mm", {
    locale: ptBR,
  });
}

export function calculateEndAt(startAt: Date, durationMinutes: number): Date {
  return addMinutes(startAt, durationMinutes);
}

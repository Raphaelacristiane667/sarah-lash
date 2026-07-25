import type { BookingStatus, PaymentStatus } from "@/types";

export interface BookingListItemDTO {
  id: string;
  publicCode: string;
  customerName: string;
  customerPhone: string;
  serviceName: string;
  professionalName: string;
  startAt: string;
  endAt: string;
  bookingStatus: BookingStatus;
  paymentStatus: PaymentStatus;
  totalAmountCents: number;
  depositAmountCents: number;
  paidAmountCents: number;
  remainingAmountCents: number;
}

export interface BookingDetailsDTO {
  booking: {
    id: string;
    publicCode: string;
    status: BookingStatus;
    startAt: string;
    endAt: string;
    totalAmountCents: number;
    depositPercentage: number;
    depositAmountCents: number;
    paidAmountCents: number;
    remainingAmountCents: number;
    customerNotes: string | null;
    expiresAt: string | null;
    confirmedAt: string | null;
  };
  customer: {
    id: string;
    name: string;
    email: string;
    phone: string;
  };
  service: {
    id: string;
    name: string;
    durationMinutes: number;
  };
  professional: {
    id: string;
    displayName: string;
  };
  payment: {
    id: string;
    status: PaymentStatus;
    amountCents: number;
    pixCopyPaste: string;
    pixQrCodeBase64: string | null;
    pixExpirationAt: string;
  } | null;
  statusHistory: Array<{
    previousStatus: BookingStatus | null;
    newStatus: BookingStatus;
    createdAt: string;
    reason: string | null;
  }>;
}

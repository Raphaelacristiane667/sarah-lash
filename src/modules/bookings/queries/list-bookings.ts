import { mockBookings } from "@/mocks/data";
import type { BookingDetailsDTO, BookingListItemDTO } from "@/modules/bookings/dtos/booking.dto";

export async function listBookings(): Promise<BookingListItemDTO[]> {
  return mockBookings;
}

export async function getBookingByCode(publicCode: string): Promise<BookingDetailsDTO | null> {
  const item =
    mockBookings.find((b) => b.publicCode === publicCode) ??
    (publicCode === "SLH-DEMO01" ? mockBookings[0] : undefined);

  if (!item) return null;

  return {
    booking: {
      id: item.id,
      publicCode: item.publicCode,
      status: item.bookingStatus,
      startAt: item.startAt,
      endAt: item.endAt,
      totalAmountCents: item.totalAmountCents,
      depositPercentage: 50,
      depositAmountCents: item.depositAmountCents,
      paidAmountCents: item.paidAmountCents,
      remainingAmountCents: item.remainingAmountCents,
      customerNotes: null,
      expiresAt:
        item.bookingStatus === "PENDING_PAYMENT"
          ? new Date(Date.now() + 15 * 60 * 1000).toISOString()
          : null,
      confirmedAt: item.bookingStatus === "CONFIRMED" ? item.startAt : null,
    },
    customer: {
      id: "cus-demo",
      name: item.customerName,
      email: "cliente.demo@email.com",
      phone: item.customerPhone,
    },
    service: {
      id: "svc-demo",
      name: item.serviceName,
      durationMinutes: 120,
    },
    professional: {
      id: "prof-001",
      displayName: item.professionalName,
    },
    payment: {
      id: "pay-demo",
      status: item.paymentStatus,
      amountCents: item.depositAmountCents,
      pixCopyPaste:
        "00020126580014BR.GOV.BCB.PIX0136123e4567-e12b-12d1-a456-4266141740005204000053039865405100.005802BR5925SARAH LASH DEMO6009SAO PAULO62070503***6304ABCD",
      pixQrCodeBase64: null,
      pixExpirationAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
    },
    statusHistory: [
      {
        previousStatus: null,
        newStatus: "PENDING_PAYMENT",
        createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
        reason: "Reserva criada",
      },
      ...(item.bookingStatus !== "PENDING_PAYMENT"
        ? [
            {
              previousStatus: "PENDING_PAYMENT" as const,
              newStatus: item.bookingStatus,
              createdAt: new Date().toISOString(),
              reason: "Pagamento confirmado",
            },
          ]
        : []),
    ],
  };
}

export async function getBookingById(id: string): Promise<BookingDetailsDTO | null> {
  const item = mockBookings.find((b) => b.id === id);
  if (!item) return null;
  return getBookingByCode(item.publicCode);
}

import type { BookingListItemDTO } from "@/modules/bookings/dtos/booking.dto";

export interface DashboardSummaryDTO {
  todayBookings: number;
  weekBookings: number;
  confirmedBookings: number;
  pendingBookings: number;
  cancelledBookings: number;
  monthlyRevenueCents: number;
  receivedDepositsCents: number;
  pendingReceivablesCents: number;
  upcomingBookings: BookingListItemDTO[];
  recentPayments: Array<{
    id: string;
    customerName: string;
    amountCents: number;
    status: string;
    paidAt: string | null;
  }>;
  topServices: Array<{
    serviceName: string;
    bookingCount: number;
    revenueCents: number;
  }>;
  recentCustomers: Array<{
    id: string;
    name: string;
    phone: string;
    lastBookingAt: string;
  }>;
}

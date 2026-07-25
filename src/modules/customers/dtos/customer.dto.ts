import type { BookingListItemDTO } from "@/modules/bookings/dtos/booking.dto";

export interface CustomerListItemDTO {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalBookings: number;
  totalSpentCents: number;
  lastBookingAt: string | null;
  active: boolean;
}

export interface CustomerHistoryDTO {
  customer: CustomerListItemDTO;
  totalBookings: number;
  completedBookings: number;
  cancelledBookings: number;
  noShowBookings: number;
  totalSpentCents: number;
  lastBookingAt: string | null;
  upcomingBookings: BookingListItemDTO[];
  bookingHistory: BookingListItemDTO[];
}

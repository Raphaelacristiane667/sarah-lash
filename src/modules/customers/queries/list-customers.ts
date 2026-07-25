import { mockBookings, mockCustomers } from "@/mocks/data";
import type {
  CustomerHistoryDTO,
  CustomerListItemDTO,
} from "@/modules/customers/dtos/customer.dto";

export async function listCustomers(): Promise<CustomerListItemDTO[]> {
  return mockCustomers;
}

export async function getCustomerHistory(id: string): Promise<CustomerHistoryDTO | null> {
  const customer = mockCustomers.find((c) => c.id === id);
  if (!customer) return null;

  const history = mockBookings.filter((b) => b.customerName === customer.name);

  return {
    customer,
    totalBookings: customer.totalBookings,
    completedBookings: history.filter((b) => b.bookingStatus === "COMPLETED").length,
    cancelledBookings: history.filter((b) => b.bookingStatus === "CANCELLED").length,
    noShowBookings: history.filter((b) => b.bookingStatus === "NO_SHOW").length,
    totalSpentCents: customer.totalSpentCents,
    lastBookingAt: customer.lastBookingAt,
    upcomingBookings: history.filter(
      (b) => b.bookingStatus === "CONFIRMED" || b.bookingStatus === "PENDING_PAYMENT",
    ),
    bookingHistory: history,
  };
}

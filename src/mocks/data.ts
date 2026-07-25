import type { ServiceDetailsDTO } from "@/modules/catalog/dtos/service.dto";
import type { BookingListItemDTO } from "@/modules/bookings/dtos/booking.dto";
import type { AvailableSlotDTO } from "@/modules/availability/dtos/available-slot.dto";
import type { DashboardSummaryDTO } from "@/modules/reports/dtos/dashboard.dto";
import type { CustomerListItemDTO } from "@/modules/customers/dtos/customer.dto";
import { calculateDepositCents, toCents } from "@/lib/money/currency";

const PROFESSIONAL = {
  id: "prof-001",
  displayName: "Sarah",
};

/** Placeholder images — Unsplash (demo) */
const IMG = {
  classic:
    "https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=800&q=80",
  brazilian:
    "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=800&q=80",
  russian:
    "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&q=80",
  hero: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1600&q=80",
  gallery1:
    "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80",
  gallery2:
    "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80",
  gallery3:
    "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80",
};

type ServiceSeed = {
  id: string;
  categoryId: string;
  categoryName: string;
  categorySlug: ServiceDetailsDTO["categorySlug"];
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  durationMinutes: number;
  priceReais: number;
  featured: boolean;
  imageUrl: string;
  displayOrder: number;
  maintenanceDeadlineDays?: number | null;
};

function buildService(partial: ServiceSeed): ServiceDetailsDTO {
  const defaultPriceCents = toCents(partial.priceReais);
  return {
    id: partial.id,
    categoryId: partial.categoryId,
    categoryName: partial.categoryName,
    categorySlug: partial.categorySlug,
    name: partial.name,
    slug: partial.slug,
    shortDescription: partial.shortDescription,
    description: partial.description,
    durationMinutes: partial.durationMinutes,
    intervalAfterMinutes: 10,
    defaultPriceCents,
    depositPercentage: 50,
    maintenanceDeadlineDays: partial.maintenanceDeadlineDays ?? null,
    featured: partial.featured,
    imageUrl: partial.imageUrl,
    gallery: [partial.imageUrl, IMG.gallery1, IMG.gallery2],
    displayOrder: partial.displayOrder,
  };
}

export const mockServices: ServiceDetailsDTO[] = [
  buildService({
    id: "svc-001",
    categoryId: "cat-nova",
    categoryName: "Aplicação nova",
    categorySlug: "aplicacao-nova",
    name: "Fio a Fio Clássico",
    slug: "fio-a-fio-classico",
    shortDescription: "Efeito natural e delicado para o dia a dia.",
    description:
      "Aplicação fio a fio com curvatura e comprimento personalizados. Ideal para quem deseja um olhar realçado com aparência natural e leveza.",
    durationMinutes: 120,
    priceReais: 160,
    featured: true,
    imageUrl: IMG.classic,
    displayOrder: 1,
  }),
  buildService({
    id: "svc-002",
    categoryId: "cat-nova",
    categoryName: "Aplicação nova",
    categorySlug: "aplicacao-nova",
    name: "Volume Brasileiro",
    slug: "volume-brasileiro",
    shortDescription: "Densidade média com acabamento sofisticado.",
    description:
      "Técnica de volume brasileiro que equilibra densidade e naturalidade. Perfeita para um olhar marcante sem exageros.",
    durationMinutes: 150,
    priceReais: 200,
    featured: true,
    imageUrl: IMG.brazilian,
    displayOrder: 2,
  }),
  buildService({
    id: "svc-003",
    categoryId: "cat-nova",
    categoryName: "Aplicação nova",
    categorySlug: "aplicacao-nova",
    name: "Volume Russo",
    slug: "volume-russo",
    shortDescription: "Máximo impacto com fãs leves e precisos.",
    description:
      "Volume russo com fãs ultraleves para densidade intensa, definição e sofisticação em cada olhar.",
    durationMinutes: 180,
    priceReais: 240,
    featured: true,
    imageUrl: IMG.russian,
    displayOrder: 3,
  }),
  buildService({
    id: "svc-004",
    categoryId: "cat-manut",
    categoryName: "Manutenção",
    categorySlug: "manutencao",
    name: "Manutenção Fio a Fio",
    slug: "manutencao-fio-a-fio",
    shortDescription: "Retoque para manter o efeito clássico.",
    description:
      "Manutenção recomendada entre 15 e 21 dias para renovar fios e preservar o acabamento natural.",
    durationMinutes: 90,
    priceReais: 110,
    featured: false,
    imageUrl: IMG.classic,
    displayOrder: 4,
    maintenanceDeadlineDays: 21,
  }),
  buildService({
    id: "svc-005",
    categoryId: "cat-manut",
    categoryName: "Manutenção",
    categorySlug: "manutencao",
    name: "Manutenção Volume Brasileiro",
    slug: "manutencao-volume-brasileiro",
    shortDescription: "Retoque para volume médio.",
    description:
      "Manutenção do volume brasileiro para recuperar densidade e simetria do mapeamento original.",
    durationMinutes: 100,
    priceReais: 140,
    featured: false,
    imageUrl: IMG.brazilian,
    displayOrder: 5,
    maintenanceDeadlineDays: 21,
  }),
  buildService({
    id: "svc-006",
    categoryId: "cat-manut",
    categoryName: "Manutenção",
    categorySlug: "manutencao",
    name: "Manutenção Volume Russo",
    slug: "manutencao-volume-russo",
    shortDescription: "Retoque para volume intenso.",
    description:
      "Manutenção do volume russo com reposição cuidadosa dos fãs, mantendo leveza e volume.",
    durationMinutes: 120,
    priceReais: 170,
    featured: false,
    imageUrl: IMG.russian,
    displayOrder: 6,
    maintenanceDeadlineDays: 21,
  }),
];

export const mockProfessional = PROFESSIONAL;

export const mockHeroImage = IMG.hero;
export const mockGalleryImages = [IMG.gallery1, IMG.gallery2, IMG.gallery3, IMG.classic];

/** Build ISO datetime relative to today at local hour:minute */
function atDay(dayOffset: number, hour: number, minute = 0, durationMinutes = 120): {
  startAt: string;
  endAt: string;
} {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() + dayOffset);
  start.setHours(hour, minute, 0, 0);
  const end = new Date(start.getTime() + durationMinutes * 60 * 1000);
  return { startAt: start.toISOString(), endAt: end.toISOString() };
}

const todayMorning = atDay(0, 9, 0, 150);
const todayAfternoon = atDay(0, 14, 0, 120);
const tomorrowMorning = atDay(1, 10, 0, 120);
const dayAfter = atDay(2, 15, 30, 150);
const yesterday = atDay(-1, 11, 0, 180);

export const mockBookings: BookingListItemDTO[] = [
  {
    id: "bk-001",
    publicCode: "SLH-8F2K9A",
    customerName: "Ana Clara Mendes",
    customerPhone: "11987654321",
    serviceName: "Volume Brasileiro",
    professionalName: PROFESSIONAL.displayName,
    startAt: todayMorning.startAt,
    endAt: todayMorning.endAt,
    bookingStatus: "CONFIRMED",
    paymentStatus: "APPROVED",
    totalAmountCents: toCents(200),
    depositAmountCents: calculateDepositCents(toCents(200), 50),
    paidAmountCents: calculateDepositCents(toCents(200), 50),
    remainingAmountCents: calculateDepositCents(toCents(200), 50),
  },
  {
    id: "bk-004",
    publicCode: "SLH-2P9R4D",
    customerName: "Daniela Rocha",
    customerPhone: "11954321098",
    serviceName: "Manutenção Volume Brasileiro",
    professionalName: PROFESSIONAL.displayName,
    startAt: todayAfternoon.startAt,
    endAt: todayAfternoon.endAt,
    bookingStatus: "CONFIRMED",
    paymentStatus: "APPROVED",
    totalAmountCents: toCents(140),
    depositAmountCents: calculateDepositCents(toCents(140), 50),
    paidAmountCents: calculateDepositCents(toCents(140), 50),
    remainingAmountCents: calculateDepositCents(toCents(140), 50),
  },
  {
    id: "bk-002",
    publicCode: "SLH-3H7Q1B",
    customerName: "Beatriz Souza",
    customerPhone: "11976543210",
    serviceName: "Fio a Fio Clássico",
    professionalName: PROFESSIONAL.displayName,
    startAt: tomorrowMorning.startAt,
    endAt: tomorrowMorning.endAt,
    bookingStatus: "PENDING_PAYMENT",
    paymentStatus: "PENDING",
    totalAmountCents: toCents(160),
    depositAmountCents: calculateDepositCents(toCents(160), 50),
    paidAmountCents: 0,
    remainingAmountCents: toCents(160),
  },
  {
    id: "bk-005",
    publicCode: "SLH-7K1W8E",
    customerName: "Elena Martins",
    customerPhone: "11943210987",
    serviceName: "Volume Russo",
    professionalName: PROFESSIONAL.displayName,
    startAt: dayAfter.startAt,
    endAt: dayAfter.endAt,
    bookingStatus: "CONFIRMED",
    paymentStatus: "APPROVED",
    totalAmountCents: toCents(240),
    depositAmountCents: calculateDepositCents(toCents(240), 50),
    paidAmountCents: calculateDepositCents(toCents(240), 50),
    remainingAmountCents: calculateDepositCents(toCents(240), 50),
  },
  {
    id: "bk-003",
    publicCode: "SLH-9M4T2C",
    customerName: "Camila Ferreira",
    customerPhone: "11965432109",
    serviceName: "Volume Russo",
    professionalName: PROFESSIONAL.displayName,
    startAt: yesterday.startAt,
    endAt: yesterday.endAt,
    bookingStatus: "COMPLETED",
    paymentStatus: "APPROVED",
    totalAmountCents: toCents(240),
    depositAmountCents: calculateDepositCents(toCents(240), 50),
    paidAmountCents: toCents(240),
    remainingAmountCents: 0,
  },
];

export const mockCustomers: CustomerListItemDTO[] = [
  {
    id: "cus-001",
    name: "Ana Clara Mendes",
    email: "ana.clara.demo@email.com",
    phone: "11987654321",
    totalBookings: 4,
    totalSpentCents: toCents(720),
    lastBookingAt: mockBookings[0].startAt,
    active: true,
  },
  {
    id: "cus-002",
    name: "Beatriz Souza",
    email: "beatriz.demo@email.com",
    phone: "11976543210",
    totalBookings: 1,
    totalSpentCents: 0,
    lastBookingAt: mockBookings[1].startAt,
    active: true,
  },
  {
    id: "cus-003",
    name: "Camila Ferreira",
    email: "camila.demo@email.com",
    phone: "11965432109",
    totalBookings: 6,
    totalSpentCents: toCents(1180),
    lastBookingAt: mockBookings[2].startAt,
    active: true,
  },
];

export function buildMockSlots(dateIso: string): AvailableSlotDTO[] {
  const day = dateIso.slice(0, 10);
  const hours = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00"];
  return hours.map((time, index) => {
    const start = new Date(`${day}T${time}:00-03:00`);
    const end = new Date(start.getTime() + 120 * 60 * 1000);
    return {
      startAt: start.toISOString(),
      endAt: end.toISOString(),
      professionalId: PROFESSIONAL.id,
      professionalName: PROFESSIONAL.displayName,
      available: index !== 2,
    };
  });
}

export const mockDashboard: DashboardSummaryDTO = {
  todayBookings: 3,
  weekBookings: 12,
  confirmedBookings: 8,
  pendingBookings: 2,
  cancelledBookings: 1,
  monthlyRevenueCents: toCents(4680),
  receivedDepositsCents: toCents(2340),
  pendingReceivablesCents: toCents(1860),
  upcomingBookings: mockBookings.filter((b) => b.bookingStatus === "CONFIRMED"),
  recentPayments: [
    {
      id: "pay-001",
      customerName: "Ana Clara Mendes",
      amountCents: calculateDepositCents(toCents(200), 50),
      status: "APPROVED",
      paidAt: new Date().toISOString(),
    },
    {
      id: "pay-002",
      customerName: "Beatriz Souza",
      amountCents: calculateDepositCents(toCents(160), 50),
      status: "PENDING",
      paidAt: null,
    },
  ],
  topServices: [
    { serviceName: "Volume Brasileiro", bookingCount: 18, revenueCents: toCents(3600) },
    { serviceName: "Volume Russo", bookingCount: 12, revenueCents: toCents(2880) },
    { serviceName: "Fio a Fio Clássico", bookingCount: 10, revenueCents: toCents(1600) },
  ],
  recentCustomers: mockCustomers.map((c) => ({
    id: c.id,
    name: c.name,
    phone: c.phone,
    lastBookingAt: c.lastBookingAt ?? new Date().toISOString(),
  })),
};

/** Fake Pix payload for Stage 1 UI only */
export const mockPixPayment = {
  bookingCode: "SLH-DEMO01",
  amountCents: calculateDepositCents(toCents(200), 50),
  totalAmountCents: toCents(200),
  expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
  pixCopyPaste:
    "00020126580014BR.GOV.BCB.PIX0136123e4567-e12b-12d1-a456-4266141740005204000053039865405100.005802BR5925SARAH LASH DEMO6009SAO PAULO62070503***6304ABCD",
  pixQrPlaceholder: true,
  serviceName: "Volume Brasileiro",
  professionalName: PROFESSIONAL.displayName,
  customerName: "Cliente Demonstração",
  startAt: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
};

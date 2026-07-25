import type { ServiceCategorySlug } from "@/types";

export interface ServiceListItemDTO {
  id: string;
  categoryId: string;
  categoryName: string;
  categorySlug: ServiceCategorySlug;
  name: string;
  slug: string;
  shortDescription: string;
  durationMinutes: number;
  defaultPriceCents: number;
  depositPercentage: number;
  featured: boolean;
  imageUrl: string;
  displayOrder: number;
}

export interface ServiceDetailsDTO extends ServiceListItemDTO {
  description: string;
  intervalAfterMinutes: number;
  maintenanceDeadlineDays: number | null;
  gallery: string[];
}

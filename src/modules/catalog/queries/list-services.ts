import { mockServices } from "@/mocks/data";
import type { ServiceDetailsDTO, ServiceListItemDTO } from "@/modules/catalog/dtos/service.dto";

function toListItem(service: ServiceDetailsDTO): ServiceListItemDTO {
  return {
    id: service.id,
    categoryId: service.categoryId,
    categoryName: service.categoryName,
    categorySlug: service.categorySlug,
    name: service.name,
    slug: service.slug,
    shortDescription: service.shortDescription,
    durationMinutes: service.durationMinutes,
    defaultPriceCents: service.defaultPriceCents,
    depositPercentage: service.depositPercentage,
    featured: service.featured,
    imageUrl: service.imageUrl,
    displayOrder: service.displayOrder,
  };
}

export async function listActiveServices(): Promise<ServiceListItemDTO[]> {
  return mockServices
    .slice()
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map(toListItem);
}

export async function listFeaturedServices(): Promise<ServiceListItemDTO[]> {
  const services = await listActiveServices();
  return services.filter((s) => s.featured);
}

export async function getServiceBySlug(slug: string): Promise<ServiceDetailsDTO | null> {
  return mockServices.find((s) => s.slug === slug) ?? null;
}

export async function getServiceById(id: string): Promise<ServiceDetailsDTO | null> {
  return mockServices.find((s) => s.id === id) ?? null;
}

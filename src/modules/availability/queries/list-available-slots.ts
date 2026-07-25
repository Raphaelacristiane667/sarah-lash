import { buildMockSlots } from "@/mocks/data";
import type { AvailableSlotDTO } from "@/modules/availability/dtos/available-slot.dto";

export async function listAvailableSlots(dateIso: string): Promise<AvailableSlotDTO[]> {
  return buildMockSlots(dateIso);
}

import { mockDashboard } from "@/mocks/data";
import type { DashboardSummaryDTO } from "@/modules/reports/dtos/dashboard.dto";

export async function getDashboardSummary(): Promise<DashboardSummaryDTO> {
  return mockDashboard;
}

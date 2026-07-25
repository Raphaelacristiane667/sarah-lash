import Link from "next/link";
import { SectionHeading } from "@/components/public/section-heading";
import { ServiceCard } from "@/components/catalog/service-card";
import { listActiveServices } from "@/modules/catalog/queries/list-services";

export const metadata = {
  title: "Agendar",
};

export default async function ScheduleSelectPage() {
  const services = await listActiveServices();

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <SectionHeading
        eyebrow="Agendamento"
        title="Escolha um serviço"
        description="Selecione o procedimento para ver horários disponíveis."
      />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <div key={service.id} className="relative">
            <ServiceCard service={service} />
            <div className="mt-3">
              <Link
                href={`/agendar/${service.id}`}
                className="text-sm font-medium text-gold underline-offset-4 hover:underline"
              >
                Agendar este serviço →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

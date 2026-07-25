import { notFound } from "next/navigation";
import { SectionHeading } from "@/components/public/section-heading";
import { BookingWizard } from "@/components/booking/booking-wizard";
import { getServiceById } from "@/modules/catalog/queries/list-services";

interface PageProps {
  params: Promise<{ serviceId: string }>;
}

export const metadata = {
  title: "Agendar horário",
};

export default async function BookServicePage({ params }: PageProps) {
  const { serviceId } = await params;
  const service = await getServiceById(serviceId);
  if (!service) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <SectionHeading
        eyebrow="Agendamento"
        title={`Agendar ${service.name}`}
        description="Escolha data, horário e confirme seus dados. O sinal de 50% será gerado via Pix."
      />
      <div className="mt-10">
        <BookingWizard service={service} />
      </div>
    </div>
  );
}

import { ServiceCard } from "@/components/catalog/service-card";
import { SectionHeading } from "@/components/public/section-heading";
import { listActiveServices } from "@/modules/catalog/queries/list-services";

export const metadata = {
  title: "Serviços",
};

export default async function ServicesPage() {
  const services = await listActiveServices();
  const novas = services.filter((s) => s.categorySlug === "aplicacao-nova");
  const manutencoes = services.filter((s) => s.categorySlug === "manutencao");

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <SectionHeading
        eyebrow="Catálogo"
        title="Nossos serviços"
        description="Aplicações novas e manutenções com valores e durações transparentes."
      />

      <section className="mt-14">
        <h2 className="font-heading text-2xl text-ink">Aplicação nova</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {novas.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-heading text-2xl text-ink">Manutenção</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {manutencoes.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>
    </div>
  );
}

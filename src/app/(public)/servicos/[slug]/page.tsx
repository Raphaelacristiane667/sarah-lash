import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrencyBRL } from "@/lib/formatters";
import { calculateDepositCents } from "@/lib/money/currency";
import { getServiceBySlug } from "@/modules/catalog/queries/list-services";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  return { title: service?.name ?? "Serviço" };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  const deposit = calculateDepositCents(
    service.defaultPriceCents,
    service.depositPercentage,
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
            <Image
              src={service.imageUrl}
              alt={service.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {service.gallery.slice(0, 3).map((src) => (
              <div key={src} className="relative aspect-square overflow-hidden rounded-lg">
                <Image src={src} alt="" fill className="object-cover" sizes="150px" />
              </div>
            ))}
          </div>
        </div>

        <div>
          <Badge variant="secondary" className="bg-nude/40">
            {service.categoryName}
          </Badge>
          <h1 className="mt-4 font-heading text-4xl text-ink md:text-5xl">{service.name}</h1>
          <p className="mt-4 text-muted-foreground leading-relaxed">{service.description}</p>

          <dl className="mt-8 space-y-3 border-y border-border py-6 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Duração</dt>
              <dd className="inline-flex items-center gap-1.5 font-medium">
                <Clock className="size-3.5" aria-hidden />
                {service.durationMinutes} minutos
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Valor total</dt>
              <dd className="font-medium">{formatCurrencyBRL(service.defaultPriceCents)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">
                Sinal ({service.depositPercentage}%)
              </dt>
              <dd className="font-medium text-gold">{formatCurrencyBRL(deposit)}</dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href={`/agendar/${service.id}`}>Agendar agora</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/servicos">Voltar ao catálogo</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

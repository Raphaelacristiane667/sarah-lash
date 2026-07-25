import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import type { ServiceListItemDTO } from "@/modules/catalog/dtos/service.dto";
import { formatCurrencyBRL } from "@/lib/formatters";
import { Badge } from "@/components/ui/badge";

interface ServiceCardProps {
  service: ServiceListItemDTO;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group overflow-hidden rounded-xl border border-border bg-white transition-shadow hover:shadow-md">
      <Link href={`/servicos/${service.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={service.imageUrl}
            alt={`Resultado do serviço ${service.name}`}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
        <div className="space-y-3 p-5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-heading text-2xl text-ink">{service.name}</h3>
            <Badge variant="secondary" className="shrink-0 bg-nude/40 text-ink">
              {service.categoryName}
            </Badge>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {service.shortDescription}
          </p>
          <div className="flex items-center justify-between pt-1 text-sm">
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <Clock className="size-3.5" aria-hidden />
              {service.durationMinutes} min
            </span>
            <span className="font-medium text-ink">
              {formatCurrencyBRL(service.defaultPriceCents)}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

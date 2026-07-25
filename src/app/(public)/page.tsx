import Image from "next/image";
import Link from "next/link";
import {
  CalendarCheck,
  CreditCard,
  Heart,
  ShieldCheck,
  Sparkles,
  Clock3,
} from "lucide-react";
import { HomeHero } from "@/components/public/home-hero";
import { SectionHeading } from "@/components/public/section-heading";
import { ServiceCard } from "@/components/catalog/service-card";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { listFeaturedServices } from "@/modules/catalog/queries/list-services";
import { mockGalleryImages } from "@/mocks/data";

const benefits = [
  {
    icon: Sparkles,
    title: "Técnicas personalizadas",
    description: "Mapeamento do olhar para um resultado único e harmonioso.",
  },
  {
    icon: Heart,
    title: "Atendimento exclusivo",
    description: "Ambiente acolhedor com foco total na sua experiência.",
  },
  {
    icon: ShieldCheck,
    title: "Materiais premium",
    description: "Fios leves e adesivos de alta qualidade para conforto e retenção.",
  },
  {
    icon: CalendarCheck,
    title: "Agenda online",
    description: "Reserve horários reais com confirmação após o sinal via Pix.",
  },
];

const steps = [
  { title: "Escolha o serviço", text: "Aplicação nova ou manutenção." },
  { title: "Selecione data e horário", text: "Veja apenas horários disponíveis." },
  { title: "Pague o sinal", text: "50% via Pix para garantir sua reserva." },
  { title: "Receba a confirmação", text: "E-mail com todos os detalhes." },
];

const faqs = [
  {
    q: "O sinal é obrigatório?",
    a: "Sim. Para confirmar o horário, é necessário o pagamento de 50% do valor via Pix. O restante é pago no dia do atendimento.",
  },
  {
    q: "Quanto tempo tenho para pagar?",
    a: "A reserva temporária fica disponível por 15 minutos. Após esse prazo, o horário é liberado.",
  },
  {
    q: "Posso remarcar?",
    a: "Remarcações seguem a política de cancelamento do estúdio, com antecedência mínima de 24 horas.",
  },
  {
    q: "As fotos e depoimentos são reais?",
    a: "Nesta versão de demonstração, imagens e depoimentos são fictícios e marcados como demo.",
  },
];

export default async function HomePage() {
  const featured = await listFeaturedServices();

  return (
    <>
      <HomeHero />

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow="Catálogo"
          title="Serviços em destaque"
          description="Escolha a técnica ideal para o olhar que você deseja."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button asChild variant="outline">
            <Link href="/servicos">Ver todos os serviços</Link>
          </Button>
        </div>
      </section>

      <section className="border-y border-border bg-white/50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Experiência"
            title="Por que escolher a Sarah Lash"
            align="center"
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((item) => (
              <div key={item.title} className="text-center sm:text-left">
                <item.icon className="mx-auto size-6 text-gold sm:mx-0" aria-hidden />
                <h3 className="mt-4 font-heading text-xl text-ink">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading eyebrow="Galeria" title="Olhares que inspiram" />
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {mockGalleryImages.map((src, index) => (
            <div
              key={src}
              className="relative aspect-[3/4] overflow-hidden rounded-lg md:first:col-span-2 md:first:row-span-2 md:first:aspect-auto md:first:min-h-full"
            >
              <Image
                src={src}
                alt={`Galeria demonstrativa ${index + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Imagens fictícias de demonstração.
        </p>
      </section>

      <section className="border-y border-border bg-ink py-20 text-ivory">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Passo a passo"
            title="Como funciona"
            description="Do catálogo à confirmação em poucos minutos."
            tone="dark"
          />
          <ol className="mt-12 grid gap-8 md:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="font-heading text-4xl text-gold/80">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-heading text-xl">{step.title}</h3>
                <p className="mt-2 text-sm text-ivory/70">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <SectionHeading
            eyebrow="Política de sinal"
            title="Garanta seu horário com 50%"
            description="O sinal reserva seu horário por 15 minutos via Pix. Após a confirmação do pagamento, o agendamento fica confirmado e você recebe um e-mail."
          />
          <div className="space-y-4 rounded-xl border border-border bg-white p-6">
            <div className="flex items-start gap-3">
              <CreditCard className="mt-0.5 size-5 text-gold" aria-hidden />
              <div>
                <p className="font-medium text-ink">Sinal de 50%</p>
                <p className="text-sm text-muted-foreground">
                  Calculado automaticamente sobre o valor do serviço.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock3 className="mt-0.5 size-5 text-gold" aria-hidden />
              <div>
                <p className="font-medium text-ink">15 minutos para pagar</p>
                <p className="text-sm text-muted-foreground">
                  Sem pagamento, o horário volta a ficar disponível.
                </p>
              </div>
            </div>
            <Button asChild className="w-full sm:w-auto">
              <Link href="/politica-de-cancelamento">Ver política completa</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-white/50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Depoimentos"
            title="O que dizem nossas clientes"
            description="Depoimentos fictícios — demonstração."
            align="center"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Marina (demo)",
                text: "Atendimento impecável e resultado natural. Já virei cliente fiel.",
              },
              {
                name: "Júlia (demo)",
                text: "O agendamento online com Pix foi super prático. Amei o volume brasileiro.",
              },
              {
                name: "Larissa (demo)",
                text: "Ambiente elegante e técnica precisa. Meu olhar nunca esteve tão bonito.",
              },
            ].map((item) => (
              <blockquote
                key={item.name}
                className="border-l-2 border-gold/60 bg-ivory/80 px-5 py-6"
              >
                <p className="text-sm leading-relaxed text-ink/80">&ldquo;{item.text}&rdquo;</p>
                <footer className="mt-4 text-xs tracking-wide text-gold uppercase">
                  {item.name}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <SectionHeading eyebrow="Dúvidas" title="Perguntas frequentes" align="center" />
        <Accordion className="mt-10">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.q} value={`item-${index}`}>
              <AccordionTrigger className="text-left font-medium">{faq.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="border-t border-border bg-nude/20 py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="font-heading text-3xl text-ink">Pronta para realçar seu olhar?</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Agende online em poucos passos.
            </p>
          </div>
          <Button asChild size="lg">
            <Link href="/agendar">Agendar agora</Link>
          </Button>
        </div>
      </section>
    </>
  );
}

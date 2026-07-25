import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { mockHeroImage } from "@/mocks/data";

export function HomeHero() {
  return (
    <section className="relative min-h-[88vh] overflow-hidden bg-ink text-ivory">
      <Image
        src={mockHeroImage}
        alt="Close-up sofisticado de olhar com extensão de cílios"
        fill
        priority
        className="object-cover object-center opacity-70"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/25" />

      <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6 md:pb-24">
        <p className="animate-fade-in text-xs tracking-[0.3em] text-gold uppercase">
          Sarah Lash
        </p>
        <h1 className="animate-slide-up mt-4 max-w-3xl font-heading text-4xl leading-[1.1] md:text-6xl lg:text-7xl text-balance">
          Realce sua beleza com um olhar inesquecível.
        </h1>
        <p className="animate-fade-in-delay mt-5 max-w-xl text-base leading-relaxed text-ivory/80 md:text-lg">
          Extensões de cílios personalizadas, atendimento exclusivo e agendamento
          online seguro.
        </p>
        <div className="animate-fade-in-delay mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg" className="bg-gold text-ink hover:bg-gold/90">
            <Link href="/agendar">Agendar agora</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-ivory/40 bg-transparent text-ivory hover:bg-ivory/10 hover:text-ivory"
          >
            <Link href="/servicos">Ver serviços</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

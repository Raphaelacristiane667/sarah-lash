import { SectionHeading } from "@/components/public/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const metadata = {
  title: "Contato",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="grid gap-12 lg:grid-cols-2">
        <SectionHeading
          eyebrow="Contato"
          title="Fale com o estúdio"
          description="Esta é uma página de demonstração. Em produção, o formulário enviará a mensagem para a equipe."
        />
        <form className="space-y-4 rounded-xl border border-border bg-white p-6">
          <div className="space-y-2">
            <Label htmlFor="contact-name">Nome</Label>
            <Input id="contact-name" name="name" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact-email">E-mail</Label>
            <Input id="contact-email" name="email" type="email" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact-message">Mensagem</Label>
            <Textarea id="contact-message" name="message" rows={5} required />
          </div>
          <Button type="button">Enviar mensagem (demo)</Button>
          <p className="text-xs text-muted-foreground">
            WhatsApp demo: (11) 90000-0000 · contato@sarahlash.demo
          </p>
        </form>
      </div>
    </div>
  );
}

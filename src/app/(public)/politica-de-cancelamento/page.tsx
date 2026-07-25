import { LegalPage } from "@/components/public/legal-page";

export const metadata = { title: "Política de cancelamento" };

export default function CancellationPage() {
  return (
    <LegalPage title="Política de cancelamento" updatedAt="25/07/2026">
      <p>
        Para cancelamentos ou remarcações, solicitamos aviso com antecedência mínima de 24
        horas.
      </p>
      <h2 className="font-heading text-2xl text-ink">Sinal</h2>
      <p>
        O sinal de 50% garante o horário. Em caso de não comparecimento sem aviso prévio,
        o sinal poderá ser retido conforme política do estúdio.
      </p>
      <h2 className="font-heading text-2xl text-ink">Remarcação</h2>
      <p>
        Remarcações sujeitas à disponibilidade da agenda. A solicitação pode ser feita
        pelo canal de contato do estúdio.
      </p>
      <p className="text-xs text-muted-foreground">
        Texto demonstrativo da Etapa 1.
      </p>
    </LegalPage>
  );
}

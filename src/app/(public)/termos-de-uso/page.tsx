import { LegalPage } from "@/components/public/legal-page";

export const metadata = { title: "Termos de uso" };

export default function TermsPage() {
  return (
    <LegalPage title="Termos de uso" updatedAt="25/07/2026">
      <p>
        Ao utilizar a plataforma de agendamento da Sarah Lash, você concorda com estes
        termos.
      </p>
      <h2 className="font-heading text-2xl text-ink">Agendamento</h2>
      <p>
        A reserva só é confirmada após a aprovação do pagamento do sinal. Horários
        reservados temporariamente expiram em 15 minutos sem pagamento.
      </p>
      <h2 className="font-heading text-2xl text-ink">Responsabilidades</h2>
      <p>
        A cliente deve informar dados verdadeiros e comparecer no horário confirmado. O
        estúdio compromete-se a prestar o serviço com qualidade e segurança.
      </p>
      <p className="text-xs text-muted-foreground">
        Texto demonstrativo da Etapa 1.
      </p>
    </LegalPage>
  );
}

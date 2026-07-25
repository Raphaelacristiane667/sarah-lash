import { LegalPage } from "@/components/public/legal-page";

export const metadata = { title: "Política de privacidade" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Política de privacidade" updatedAt="25/07/2026">
      <p>
        Esta política descreve como a Sarah Lash trata dados pessoais no contexto do
        agendamento online, em conformidade com a LGPD.
      </p>
      <h2 className="font-heading text-2xl text-ink">Dados coletados</h2>
      <p>
        Nome, e-mail, telefone, preferências de agendamento, consentimentos e dados de
        pagamento necessários à confirmação do sinal (processados pelo Mercado Pago).
      </p>
      <h2 className="font-heading text-2xl text-ink">Finalidades</h2>
      <p>
        Prestação do serviço de agendamento, comunicação sobre o atendimento, cumprimento
        de obrigações legais e melhoria da experiência.
      </p>
      <h2 className="font-heading text-2xl text-ink">Seus direitos</h2>
      <p>
        Você pode solicitar acesso, correção, portabilidade, revogação de consentimento e
        exclusão lógica dos dados, observando obrigações legais de retenção.
      </p>
      <p className="text-xs text-muted-foreground">
        Texto demonstrativo da Etapa 1 — será revisado juridicamente antes da produção.
      </p>
    </LegalPage>
  );
}

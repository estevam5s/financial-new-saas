import { PageHero } from "@/components/landing/page-hero";
import { ContentSection } from "@/components/landing/content-section";

export default function LgpdPage() {
  return (
    <>
      <PageHero
        badge="Legal"
        title="Conformidade com a"
        highlight="LGPD"
        description="Como a FinFlow cumpre a Lei Geral de Proteção de Dados (Lei 13.709/2018)."
      />
      <section className="px-6 md:px-12 lg:px-16 pb-24">
        <div className="container-max max-w-3xl space-y-6">
          <ContentSection title="1. Princípios adotados">
            <p>Seguimos os princípios da LGPD: finalidade, adequação, necessidade, transparência, segurança e não-discriminação. Todos os tratamentos têm base legal.</p>
          </ContentSection>
          <ContentSection title="2. Bases legais" alternate>
            <p>Tratamos dados com base em: execução de contrato, cumprimento de obrigação legal, exercício regular de direitos e consentimento (quando aplicável).</p>
          </ContentSection>
          <ContentSection title="3. Encarregado (DPO)">
            <p>Designamos um Encarregado pelo Tratamento de Dados Pessoais (DPO) para atender solicitações e garantir conformidade. Contato: dpo@finflow.com.br.</p>
          </ContentSection>
          <ContentSection title="4. Direitos do titular" alternate>
            <p>Confirmação de tratamento, acesso, correção, anonimização, portabilidade, eliminação e informação sobre compartilhamento. Solicitações respondidas em até 15 dias.</p>
          </ContentSection>
          <ContentSection title="5. Medidas de segurança">
            <p>Criptografia em trânsito (TLS 1.3) e em repouso (AES-256), controle de acesso baseado em função, auditoria, monitoramento de segurança e backups criptografados.</p>
          </ContentSection>
          <ContentSection title="6. Incidentes" alternate>
            <p>Em caso de incidente que possa acarretar risco aos titulares, a ANPD e os titulares afetados serão comunicados em prazo razoável, conforme exige a LGPD.</p>
          </ContentSection>
          <ContentSection title="7. Contato">
            <p>Encarregado: dpo@finflow.com.br</p>
          </ContentSection>
        </div>
      </section>
    </>
  );
}

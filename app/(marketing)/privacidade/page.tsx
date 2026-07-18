import { PageHero } from "@/components/landing/page-hero";
import { ContentSection } from "@/components/landing/content-section";

export default function PrivacidadePage() {
  return (
    <>
      <PageHero
        badge="Legal"
        title="Política de"
        highlight="privacidade"
        description="Como coletamos, usamos e protegemos seus dados. Última atualização: 15 de janeiro de 2026."
      />
      <section className="px-6 md:px-12 lg:px-16 pb-24">
        <div className="container-max max-w-3xl space-y-6">
          <ContentSection title="1. Dados que coletamos">
            <p><strong>Dados de cadastro:</strong> nome, e-mail, CNPJ. <strong>Dados financeiros:</strong> transações importadas, saldos, categorias. <strong>Dados de uso:</strong> logs de acesso, métricas de utilização.</p>
          </ContentSection>
          <ContentSection title="2. Como usamos seus dados" alternate>
            <p>Utilizamos os dados para prestar o Serviço, melhorar a plataforma, gerar indicadores, prevenir fraudes e cumprir obrigações legais. Não vendemos seus dados a terceiros.</p>
          </ContentSection>
          <ContentSection title="3. Compartilhamento">
            <p>Compartilhamos dados apenas com provedores essenciais (nuvem, infraestrutura), instituições financeiras (mediante autorização via Open Finance) e autoridades quando legalmente exigido.</p>
          </ContentSection>
          <ContentSection title="4. Seus direitos" alternate>
            <p>Você pode acessar, corrigir, exportar ou excluir seus dados a qualquer momento. Para exercer seus direitos, contate privacidade@finflow.com.br.</p>
          </ContentSection>
          <ContentSection title="5. Retenção">
            <p>Mantemos seus dados enquanto sua conta estiver ativa. Após exclusão, dados são removidos em até 90 dias, exceto quando retenção for exigida por lei.</p>
          </ContentSection>
          <ContentSection title="6. Transferência internacional" alternate>
            <p>Alguns provedores podem estar localizados fora do Brasil. Garantimos que a transferência segue as diretrizes da LGPD e utiliza cláusulas contratuais padrão.</p>
          </ContentSection>
          <ContentSection title="7. Contato">
            <p>Dúvidas: privacidade@finflow.com.br</p>
          </ContentSection>
        </div>
      </section>
    </>
  );
}

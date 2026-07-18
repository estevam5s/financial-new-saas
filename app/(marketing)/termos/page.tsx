import { PageHero } from "@/components/landing/page-hero";
import { ContentSection } from "@/components/landing/content-section";

export default function TermosPage() {
  return (
    <>
      <PageHero
        badge="Legal"
        title="Termos de"
        highlight="uso"
        description="Os termos que regem o uso da plataforma FinFlow. Última atualização: 15 de janeiro de 2026."
      />
      <section className="px-6 md:px-12 lg:px-16 pb-24">
        <div className="container-max max-w-3xl space-y-6">
          <ContentSection title="1. Aceitação dos termos">
            <p>Ao acessar e utilizar a plataforma FinFlow ("Serviço"), você concorda com estes Termos de Uso. Caso não concorde, não utilize o Serviço.</p>
          </ContentSection>
          <ContentSection title="2. Definições" alternate>
            <p><strong>Plataforma</strong>: o software FinFlow disponível via web e aplicativo. <strong>Usuário</strong>: pessoa física ou jurídica que utiliza o Serviço. <strong>Conta</strong>: o acesso criado pelo Usuário.</p>
          </ContentSection>
          <ContentSection title="3. Uso permitido">
            <p>O Usuário compromete-se a utilizar a plataforma de forma lícita, fornecendo informações verdadeiras e mantendo a confidencialidade de suas credenciais de acesso.</p>
          </ContentSection>
          <ContentSection title="4. Planos e cobrança" alternate>
            <p>Oferecemos planos gratuitos e pagos. Cobranças são mensais ou anuais conforme o plano escolhido. O Usuário pode cancelar a qualquer momento, mantendo o acesso até o fim do período pago.</p>
          </ContentSection>
          <ContentSection title="5. Responsabilidade">
            <p>A FinFlow não se responsabiliza por decisões financeiras tomadas com base nos dados apresentados. A plataforma fornece informações e ferramentas, mas a responsabilidade pela gestão financeira é do Usuário.</p>
          </ContentSection>
          <ContentSection title="6. Suspensão" alternate>
            <p>Reservamo-nos o direito de suspender contas que violem estes Termos, utilizem a plataforma para fins ilícitos ou tentem comprometer a segurança do sistema.</p>
          </ContentSection>
          <ContentSection title="7. Alterações">
            <p>Estes Termos podem ser atualizados periodicamente. Notificaremos os Usuários sobre alterações materiais com pelo menos 30 dias de antecedência.</p>
          </ContentSection>
          <ContentSection title="8. Contato" alternate>
            <p>Dúvidas: legal@finflow.com.br</p>
          </ContentSection>
        </div>
      </section>
    </>
  );
}

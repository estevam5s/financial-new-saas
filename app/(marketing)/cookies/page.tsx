import { PageHero } from "@/components/landing/page-hero";
import { ContentSection } from "@/components/landing/content-section";

export default function CookiesPage() {
  return (
    <>
      <PageHero
        badge="Legal"
        title="Política de"
        highlight="cookies"
        description="Como utilizamos cookies e tecnologias similares para melhorar sua experiência."
      />
      <section className="px-6 md:px-12 lg:px-16 pb-24">
        <div className="container-max max-w-3xl space-y-6">
          <ContentSection title="1. O que são cookies">
            <p>Cookies são pequenos arquivos de texto armazenados no seu dispositivo quando você visita um site. Eles permitem lembrar preferências e analisar o uso.</p>
          </ContentSection>
          <ContentSection title="2. Tipos que utilizamos" alternate>
            <p><strong>Essenciais:</strong> autenticação e segurança. <strong>Funcionais:</strong> preferências de idioma e tema. <strong>Analíticos:</strong> métricas de uso anônimas. Não utilizamos cookies de publicidade de terceiros.</p>
          </ContentSection>
          <ContentSection title="3. Gerenciamento">
            <p>Você pode gerenciar cookies nas configurações do seu navegador. Cookies essenciais são necessários para o funcionamento da plataforma e não podem ser desativados.</p>
          </ContentSection>
          <ContentSection title="4. Armazenamento local" alternate>
            <p>Também utilizamos localStorage e sessionStorage para guardar preferências de interface e cache de dados não sensíveis, melhorando a performance.</p>
          </ContentSection>
          <ContentSection title="5. Contato">
            <p>Dúvidas: privacidade@finflow.com.br</p>
          </ContentSection>
        </div>
      </section>
    </>
  );
}

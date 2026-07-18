import { PageHero } from "@/components/landing/page-hero";
import { ContentSection } from "@/components/landing/content-section";
import { Handshake, Building2, Code2, Users } from "lucide-react";

const programas = [
  { icon: Building2, titulo: "Parceiros Contábeis", description: "Contadores e escritórios de contabilidade que oferecem FinFlow aos seus clientes.", beneficios: ["Comissão recorrente de 20%", "Treinamento certificado", "Painel de gestão", "Suporte dedicado"] },
  { icon: Handshake, titulo: "Parceiros Revendedores", description: "Distribuidores que revendem FinFlow em mercados verticais e regionais.", beneficios: ["Margens atrativas", "Material de marketing", "Co-branding", "Onboarding assistido"] },
  { icon: Code2, titulo: "Parceiros de Tecnologia", description: "Integrações e apps que ampliam o ecossistema FinFlow.", beneficios: ["Acesso à API", "Documentação completa", "Certificação de integração", "Listagem no marketplace"] },
  { icon: Users, titulo: "Parceiros de Consultoria", description: "Consultorias que implementam FinFlow para seus clientes corporativos.", beneficios: ["Programa de implementação", "Royalty por projeto", "Treinamento oficial", "Créditos para clientes"] },
];

export default function ParceirosPage() {
  return (
    <>
      <PageHero
        badge="Parceiros"
        title="Cresça junto com"
        highlight="o ecossistema FinFlow"
        description="Programas de parceria para contadores, revendedores, consultorias e desenvolvedores."
      />

      <section className="px-6 md:px-12 lg:px-16 pb-24">
        <div className="container-max space-y-6">
          <div className="grid md:grid-cols-2 gap-5">
            {programas.map((p, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-[#e2e8f0] card-glow-hover">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-[#dbeafe] flex items-center justify-center">
                    <p.icon className="w-5 h-5 text-[#0f4c81]" />
                  </div>
                  <h3 className="text-base font-semibold text-[#0a2d4d]">{p.titulo}</h3>
                </div>
                <p className="text-sm text-[#64748b] leading-relaxed mb-4">{p.description}</p>
                <ul className="space-y-2">
                  {p.beneficios.map((b, j) => (
                    <li key={j} className="flex items-center gap-2 text-xs text-[#475569]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0f4c81]" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <ContentSection title="Como se tornar um parceiro" alternate>
            <p>O processo de credenciamento leva em média 2 semanas. Após análise do perfil, assinatura do contrato e treinamento, você recebe acesso ao painel de parceiro e materiais oficiais.</p>
            <p className="font-medium text-[#0a2d4d]">Interessado? Escreva para parceiros@finflow.com.br</p>
          </ContentSection>
        </div>
      </section>
    </>
  );
}

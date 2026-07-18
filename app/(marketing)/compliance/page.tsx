import { PageHero } from "@/components/landing/page-hero";
import { ContentSection } from "@/components/landing/content-section";
import { FileCheck, Scale, Banknote, Users } from "lucide-react";

const pilares = [
  { icon: Scale, titulo: "Conformidade legal", descricao: "Cumprimos a legislação financeira brasileira, incluindo Lei 4.595/64, Lei 13.709/18 (LGPD) e normativas do Banco Central." },
  { icon: Banknote, titulo: "Prevenção a fraudes (PLD)", descricao: "Seguimos a Lei 9.613/98 (Prevenção à Lavagem de Dinheiro) com monitoramento de transações suspeitas." },
  { icon: FileCheck, titulo: "Auditoria contínua", descricao: "Auditorias internas e externas periódicas, com relatórios disponíveis para clientes Enterprise." },
  { icon: Users, titulo: "Treinamento contínuo", descricao: "Todos os colaboradores recebem treinamento anual em conformidade, ética e segurança da informação." },
];

export default function CompliancePage() {
  return (
    <>
      <PageHero
        badge="Legal"
        title="Compliance e"
        highlight="governança"
        description="Compromisso com a conformidade regulatória, ética e transparência em todas as operações."
      />
      <section className="px-6 md:px-12 lg:px-16 pb-24">
        <div className="container-max space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            {pilares.map((p, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-[#e2e8f0] card-glow-hover">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-xl bg-[#dbeafe] flex items-center justify-center">
                    <p.icon className="w-5 h-5 text-[#0f4c81]" />
                  </div>
                  <h3 className="text-base font-semibold text-[#0a2d4d]">{p.titulo}</h3>
                </div>
                <p className="text-sm text-[#64748b] leading-relaxed">{p.descricao}</p>
              </div>
            ))}
          </div>

          <ContentSection title="Política Anticorrupção" alternate>
            <p>A FinFlow mantém política de tolerância zero contra corrupção, suborno e fraudes, em conformidade com a Lei 12.846/13 (Lei Anticorrupção) e a Lei 8.429/92 (Improbidade Administrativa).</p>
          </ContentSection>

          <ContentSection title="Canal de denúncias">
            <p>Mantemos um canal anônimo e seguro para reportar condutas inadequadas: etica@finflow.com.br. Toda denúncia é tratada com confidencialidade e investigada pela Comissão de Ética.</p>
          </ContentSection>

          <ContentSection title="Comitês de governança" alternate>
            <p>Possuímos Comitê de Ética, Comitê de Riscos e Comitê de Segurança da Informação, que se reúnem mensalmente para revisar políticas, incidentes e melhorias contínuas.</p>
          </ContentSection>
        </div>
      </section>
    </>
  );
}

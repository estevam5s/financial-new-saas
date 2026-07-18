import { PageHero } from "@/components/landing/page-hero";
import { ContentSection } from "@/components/landing/content-section";
import { Target, Heart, Shield, Zap } from "lucide-react";

const values = [
  { icon: Shield, title: "Segurança", description: "Proteger os dados financeiros dos nossos clientes é nossa obrigação não-negociável." },
  { icon: Zap, title: "Inovação", description: "Construímos tecnologia de ponta para resolver problemas reais das empresas brasileiras." },
  { icon: Heart, title: "Cliente em primeiro lugar", description: "Cada decisão começa pela pergunta: isso ajuda nosso cliente a crescer?" },
  { icon: Target, title: "Excelência", description: "Buscamos o mais alto padrão em cada linha de código e cada pixel." },
];

export default function SobrePage() {
  return (
    <>
      <PageHero
        badge="Sobre nós"
        title="Construímos o futuro da"
        highlight="gestão financeira"
        description="Somos uma empresa de tecnologia com a missão de transformar a forma como empresas brasileiras gerem suas finanças."
      />

      <section className="px-6 md:px-12 lg:px-16 pb-24">
        <div className="container-max space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <ContentSection title="Nossa missão">
              <p>Democratizar o acesso a gestão financeira de nível enterprise para empresas de todos os tamanhos. Acreditamos que toda empresa merece ter visibilidade total de seu caixa, indicadores em tempo real e ferramentas inteligentes para tomar decisões melhores.</p>
            </ContentSection>
            <ContentSection title="Nossa história" alternate>
              <p>Fundada em 2023 por um time de ex-CFOs e engenheiros de software, a FinFlow nasceu da frustração de gerir finanças em planilhas. Hoje atendemos mais de 12.000 empresas em todo o Brasil, processando milhões de transações todos os meses com segurança e inteligência.</p>
            </ContentSection>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map((v, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-[#e2e8f0] card-glow-hover">
                <div className="w-10 h-10 rounded-xl bg-[#dbeafe] flex items-center justify-center mb-3">
                  <v.icon className="w-5 h-5 text-[#0f4c81]" />
                </div>
                <h3 className="text-sm font-semibold text-[#0a2d4d] mb-1.5">{v.title}</h3>
                <p className="text-xs text-[#64748b] leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { n: "12.000+", l: "Empresas ativas" },
              { n: "R$ 4.8Bi", l: "Processados/ano" },
              { n: "98%", l: "Satisfação" },
              { n: "180+", l: "Profissionais" },
            ].map((s, i) => (
              <div key={i} className="bg-gradient-to-br from-[#0a2d4d] to-[#0f4c81] rounded-2xl p-6 text-center text-white">
                <div className="text-2xl md:text-3xl font-bold mb-1">{s.n}</div>
                <div className="text-xs text-[#bfdbfe]">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

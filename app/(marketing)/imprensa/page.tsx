import { PageHero } from "@/components/landing/page-hero";
import { ContentSection } from "@/components/landing/content-section";
import { FileText, Image, Mic, Mail } from "lucide-react";

const releases = [
  { titulo: "FinFlow levanta R$ 80 milhões em Série B", data: "10 Jan 2026", excerpt: "Rodada liderada por fundos globais acelera expansão internacional e investimentos em IA." },
  { titulo: "FinFlow atinge marca de 12.000 empresas ativas", data: "02 Jan 2026", excerpt: "Plataleta cresce 240% em 2025 e processa mais de R$ 4 bilhões em transações." },
  { titulo: "Lançamento de FinFlow AI: análise preditiva para finanças", data: "15 Nov 2025", excerpt: "Nova suíte de IA oferece previsões de fluxo de caixa com 94% de precisão." },
];

const assets = [
  { icon: FileText, label: "Press Kit (PDF)", description: "Documento institucional com fatos e números." },
  { icon: Image, label: "Logos e imagens", description: "Assets visuais em alta resolução para uso editorial." },
  { icon: Mic, label: "Entrevistas", description: "Disponibilidade de fundadores e executivos para entrevistas." },
];

export default function ImprensaPage() {
  return (
    <>
      <PageHero
        badge="Imprensa"
        title="Materiais para"
        highlight="imprensa e mídia"
        description="Recursos oficiais, releases e contatos para jornalistas e profissionais de mídia."
      />

      <section className="px-6 md:px-12 lg:px-16 pb-24">
        <div className="container-max space-y-6">
          <div className="grid md:grid-cols-3 gap-4">
            {assets.map((a, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 border border-[#e2e8f0] card-glow-hover">
                <div className="w-10 h-10 rounded-xl bg-[#dbeafe] flex items-center justify-center mb-3">
                  <a.icon className="w-5 h-5 text-[#0f4c81]" />
                </div>
                <h3 className="text-sm font-semibold text-[#0a2d4d] mb-1">{a.label}</h3>
                <p className="text-xs text-[#64748b]">{a.description}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-[#0a2d4d] pt-4">Releases recentes</h2>
          <div className="space-y-3">
            {releases.map((r, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 border border-[#e2e8f0] card-glow-hover">
                <div className="text-xs text-[#64748b] mb-1">{r.data}</div>
                <h3 className="text-base font-semibold text-[#0a2d4d] mb-2">{r.titulo}</h3>
                <p className="text-sm text-[#64748b] leading-relaxed">{r.excerpt}</p>
              </div>
            ))}
          </div>

          <ContentSection title="Contato para imprensa" alternate>
            <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#0f4c81]" /> imprensa@finflow.com.br</p>
            <p>Resposta em até 24 horas úteis. Para entrevistas com fundadores, agende com antecedência.</p>
          </ContentSection>
        </div>
      </section>
    </>
  );
}

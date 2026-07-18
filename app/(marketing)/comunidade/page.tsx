import { PageHero } from "@/components/landing/page-hero";
import { ContentSection } from "@/components/landing/content-section";
import { Users, MessageCircle, Github, Calendar, Trophy } from "lucide-react";

const canais = [
  { icon: MessageCircle, titulo: "Forum da comunidade", descricao: "Tire dúvidas e compartilhe conhecimento com outros usuários FinFlow.", membros: "8.400+" },
  { icon: Github, titulo: "Open Source", descricao: "Contribua com SDKs, integrações e ferramentas open source.", membros: "1.200+" },
  { icon: Calendar, titulo: "Eventos e meetups", descricao: "Encontros online e presenciais para a comunidade FinFlow.", membros: "320+" },
  { icon: Trophy, titulo: "Desafios FinFlow", descricao: "Hackathons e desafios com prêmios para a comunidade.", membros: "540+" },
];

export default function ComunidadePage() {
  return (
    <>
      <PageHero
        badge="Comunidade"
        title="Junte-se a milhares de"
        highlight="líderes financeiros"
        description="Uma comunidade ativa de profissionais que compartilham conhecimento, dúvidas e melhores práticas."
      />

      <section className="px-6 md:px-12 lg:px-16 pb-24">
        <div className="container-max space-y-6">
          <div className="grid md:grid-cols-2 gap-5">
            {canais.map((c, i) => (
              <div key={i} className="group bg-white rounded-2xl p-6 border border-[#e2e8f0] card-glow-hover">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-[#dbeafe] flex items-center justify-center">
                    <c.icon className="w-5 h-5 text-[#0f4c81]" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#0a2d4d]">{c.titulo}</h3>
                    <span className="text-xs text-[#64748b]">{c.membros} membros</span>
                  </div>
                </div>
                <p className="text-sm text-[#64748b] leading-relaxed">{c.descricao}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { n: "12.000+", l: "Membros ativos" },
              { n: "48", l: "Países" },
              { n: "1.800+", l: "Tópicos no fórum" },
              { n: "320+", l: "Contribuidores OSS" },
            ].map((s, i) => (
              <div key={i} className="bg-gradient-to-br from-[#0a2d4d] to-[#0f4c81] rounded-2xl p-6 text-center text-white">
                <div className="text-2xl font-bold mb-1">{s.n}</div>
                <div className="text-xs text-[#bfdbfe]">{s.l}</div>
              </div>
            ))}
          </div>

          <ContentSection title="Código de conduta" alternate>
            <p>Nossa comunidade é um espaço respeitoso e inclusivo. Esperamos que todos os membros tratem uns aos outros com profissionalismo, empatia e abertura. Discriminação, assédio ou discurso de ódio não são tolerados.</p>
            <p className="flex items-center gap-2 font-medium text-[#0a2d4d]"><Users className="w-4 h-4" /> Acesse o fórum em comunidade.finflow.com.br</p>
          </ContentSection>
        </div>
      </section>
    </>
  );
}

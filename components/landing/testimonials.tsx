"use client";

import { motion } from "framer-motion";
import { useAnimeScrollReveal } from "@/hooks/use-anime-scroll";
import { Star } from "lucide-react";

const testimonials = [
  { name: "Mariana Costa", role: "CFO, Nimbus Tech", content: "Reduzimos em 72% o tempo gasto com conciliação bancária. A automação de cobranças via PIX recuperou receitas que nem sabíamos que tínhamos perdido.", rating: 5, avatar: "MC", color: "from-blue-500 to-blue-700" },
  { name: "Rafael Mendes", role: "Diretor Financeiro, Vortex Log", content: "Pela primeira vez temos visibilidade total do caixa das 3 empresas do grupo em um único painel. As projeções com IA são impressionantemente precisas.", rating: 5, avatar: "RM", color: "from-emerald-500 to-emerald-700" },
  { name: "Juliana Ferreira", role: "Controller, Quantia S/A", content: "Substituímos 14 planilhas por uma plataforma. O DRE sai pronto, os relatórios são confiáveis e a auditoria ficou trivial. Mudança de patamar.", rating: 5, avatar: "JF", color: "from-amber-500 to-amber-700" },
  { name: "Bruno Almeida", role: "CEO, Cortex Digital", content: "Os alertas inteligentes nos avisam antes que problemas aconteçam. Economizamos R$ 340K em 6 meses apenas evitando multas e juros.", rating: 5, avatar: "BA", color: "from-purple-500 to-purple-700" },
  { name: "Camila Rocha", role: "Head Financeiro, Aurora Group", content: "A integração bancária foi plug-and-play. Em uma semana estávamos operando com indicadores em tempo real. Suporte excelente.", rating: 5, avatar: "CR", color: "from-rose-500 to-rose-700" },
  { name: "Diego Santos", role: "CFO, Strata Engenharia", content: "Centros de custo e orçamentos por obra finalmente funcionam como deveriam. A gestão multiempresa é robusta e flexível.", rating: 5, avatar: "DS", color: "from-cyan-500 to-cyan-700" },
  { name: "Patrícia Lima", role: "CFO, Helix Labs", content: "A IA categoriza lançamentos automaticamente com 98% de precisão. Nossa equipe foca em análise, não em digitação.", rating: 5, avatar: "PL", color: "from-indigo-500 to-indigo-700" },
  { name: "Eduardo Pinto", role: "CEO, Lumen Tech", content: "Em 3 meses recuperamos o investimento. A previsão de caixa evitou um rombo que teria custado R$ 500K.", rating: 5, avatar: "EP", color: "from-teal-500 to-teal-700" },
  { name: "Fernanda Dias", role: "Controller, Caldera Group", content: "A exportação de relatórios em Excel e PDF salvou nosso fechamento mensal. O que levava 3 dias agora leva 2 horas.", rating: 5, avatar: "FD", color: "from-orange-500 to-orange-700" },
];

function TestimonialCard({ t }: { t: (typeof testimonials)[0] }) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-[#e2e8f0] shadow-sm flex flex-col h-fit min-h-[260px]">
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: t.rating }).map((_, j) => (
          <Star key={j} className="w-3.5 h-3.5 fill-[#fbbf24] text-[#fbbf24]" />
        ))}
      </div>
      <p className="text-sm text-[#334155] leading-relaxed mb-5 flex-1">"{t.content}"</p>
      <div className="flex items-center gap-3 pt-3 border-t border-[#e2e8f0]">
        <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold`}>
          {t.avatar}
        </div>
        <div>
          <div className="text-sm font-semibold text-[#0a2d4d]">{t.name}</div>
          <div className="text-xs text-[#64748b]">{t.role}</div>
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  const ref = useAnimeScrollReveal<HTMLDivElement>();

  // Split into 3 columns for infinite scroll
  const col1 = testimonials.slice(0, 3);
  const col2 = testimonials.slice(3, 6);
  const col3 = testimonials.slice(6, 9);

  const columns = [col1, col2, col3];
  const durations = [28, 35, 32];

  return (
    <section className="section-padding bg-[#f8fafc] overflow-hidden">
      <div ref={ref} className="container-max">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <span data-reveal className="inline-block px-3 py-1 rounded-full bg-[#dbeafe] text-[#0f4c81] text-xs font-semibold mb-4">
            DEPOIMENTOS
          </span>
          <h2 data-reveal className="text-3xl md:text-4xl font-bold text-[#0a2d4d] mb-4 tracking-tight">
            O que dizem os líderes financeiros
          </h2>
          <p data-reveal className="text-lg text-[#64748b]">
            Empresas que transformaram sua gestão financeira conosco.
          </p>
        </div>

        {/* 3-column infinite scroll */}
        <div data-reveal className="grid md:grid-cols-3 gap-5 h-[480px] overflow-hidden relative">
          {/* Fade overlays */}
          <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-[#f8fafc] to-transparent z-10 pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#f8fafc] to-transparent z-10 pointer-events-none" />

          {columns.map((col, colIdx) => (
            <div key={colIdx} className="overflow-hidden h-full">
              <motion.div
                className="flex flex-col gap-5"
                animate={{ y: ["-50%", "0%"] }}
                transition={{
                  duration: durations[colIdx],
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                {[...col, ...col].map((t, i) => (
                  <TestimonialCard key={`${colIdx}-${i}`} t={t} />
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

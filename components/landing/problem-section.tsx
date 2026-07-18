"use client";

import { useAnimeScrollReveal } from "@/hooks/use-anime-scroll";
import { FileSpreadsheet, EyeOff, AlertTriangle, TrendingDown, BrainCircuit, Gauge } from "lucide-react";

const problems = [
  { icon: FileSpreadsheet, title: "Planilhas desorganizadas", description: "Dados espalhados em múltiplas planilhas, sem padronização e propensas a erros manuais." },
  { icon: EyeOff, title: "Falta de visibilidade", description: "Impossibilidade de visualizar indicadores financeiros em tempo real para decisões ágeis." },
  { icon: AlertTriangle, title: "Inadimplência sem controle", description: "Sem automação de cobranças, receitas se perdem e o impacto no caixa é imprevisível." },
  { icon: TrendingDown, title: "Fluxo de caixa imprevisível", description: "Sem projeções confiáveis, sua empresa opera no escuro e sofre com sobressaltos." },
  { icon: BrainCircuit, title: "Processos manuais", description: "Conciliação, lançamentos e relatórios feitos à mão consomem tempo da equipe." },
  { icon: Gauge, title: "Indicadores invisíveis", description: "Sem métricas claras, é impossível medir performance e planejar o crescimento." },
];

export function ProblemSection() {
  const ref = useAnimeScrollReveal<HTMLDivElement>();

  return (
    <section className="section-padding bg-white">
      <div ref={ref} className="container-max">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <span data-reveal className="inline-block px-3 py-1 rounded-full bg-[#fee2e2] text-[#dc2626] text-xs font-semibold mb-4">
            O PROBLEMA
          </span>
          <h2 data-reveal className="text-3xl md:text-4xl font-bold text-[#0a2d4d] mb-4 tracking-tight">
            A gestão financeira tradicional está quebrada
          </h2>
          <p data-reveal className="text-lg text-[#64748b]">
            Empresas perdem dinheiro, tempo e oportunidades todos os dias por falta de controle financeiro moderno.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {problems.map((problem, i) => (
            <div
              key={i}
              data-reveal
              className="group bg-[#f8fafc] rounded-2xl p-6 border border-[#e2e8f0] card-glow-hover"
            >
              <div className="w-11 h-11 rounded-xl bg-[#fee2e2] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <problem.icon className="w-5 h-5 text-[#dc2626]" />
              </div>
              <h3 className="text-base font-semibold text-[#0a2d4d] mb-2">{problem.title}</h3>
              <p className="text-sm text-[#64748b] leading-relaxed">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

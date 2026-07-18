"use client";

import { useAnimeScrollReveal } from "@/hooks/use-anime-scroll";
import { Check, Layers, Zap, BarChart3, Bell, Bot } from "lucide-react";

const pillars = [
  {
    icon: Layers,
    title: "Centralização total",
    description: "Toda a operação financeira em uma única plataforma, eliminando fragmentação.",
  },
  {
    icon: Zap,
    title: "Automação inteligente",
    description: "Lançamentos, conciliação e cobranças automatizados, sem esforço manual.",
  },
  {
    icon: BarChart3,
    title: "Indicadores em tempo real",
    description: "Dashboards executivos com métricas atualizadas instantaneamente.",
  },
  {
    icon: Bell,
    title: "Alertas proativos",
    description: "Notificações inteligentes sobre vencimentos, saldos e anomalias.",
  },
  {
    icon: Bot,
    title: "Inteligência Artificial",
    description: "Análises preditivas e recomendações para otimizar sua gestão.",
  },
  {
    icon: Check,
    title: "Conformidade e segurança",
    description: "Auditoria completa, controle de permissões e segurança bancária.",
  },
];

export function SolutionSection() {
  const ref = useAnimeScrollReveal<HTMLDivElement>();

  return (
    <section className="section-padding bg-gradient-to-b from-[#f0f7ff] to-white">
      <div ref={ref} className="container-max">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: heading */}
          <div className="lg:sticky lg:top-24">
            <span data-reveal className="inline-block px-3 py-1 rounded-full bg-[#dbeafe] text-[#0f4c81] text-xs font-semibold mb-4">
              A SOLUÇÃO
            </span>
            <h2 data-reveal className="text-3xl md:text-4xl font-bold text-[#0a2d4d] mb-4 tracking-tight">
              Uma plataforma única para{" "}
              <span className="text-gradient">toda sua finanças</span>
            </h2>
            <p data-reveal className="text-lg text-[#64748b] mb-6 leading-relaxed">
              Centralizamos fluxo de caixa, contas, conciliação, relatórios e inteligência artificial em uma solução corporativa de nível enterprise.
            </p>
            <ul className="space-y-3">
              {["Multiempresa e multi-contas", "Integração bancária nativa", "PIX, boletos e cobranças", "API e webhooks"].map((item) => (
                <li key={item} data-reveal className="flex items-center gap-2 text-[#334155]">
                  <span className="w-5 h-5 rounded-full bg-[#059669] flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-white" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: pillars grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {pillars.map((pillar, i) => (
              <div
                key={i}
                data-reveal
                className="bg-white rounded-2xl p-5 border border-[#e2e8f0] card-glow-hover"
              >
                <div className="w-10 h-10 rounded-xl bg-[#dbeafe] flex items-center justify-center mb-3">
                  <pillar.icon className="w-5 h-5 text-[#0f4c81]" />
                </div>
                <h3 className="text-sm font-semibold text-[#0a2d4d] mb-1.5">{pillar.title}</h3>
                <p className="text-xs text-[#64748b] leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

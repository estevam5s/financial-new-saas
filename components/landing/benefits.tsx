"use client";

import { useAnimeScrollReveal } from "@/hooks/use-anime-scroll";
import { X, Check, Clock, AlertCircle, TrendingUp, ShieldCheck } from "lucide-react";

const before = [
  { icon: Clock, text: "Horas perdidas em planilhas manuais" },
  { icon: AlertCircle, text: "Erros de lançamento frequentes" },
  { icon: X, text: "Falta de visibilidade do caixa" },
  { icon: X, text: "Conciliação demorada e imprecisa" },
  { icon: X, text: "Decisões baseadas em intuição" },
];

const after = [
  { icon: TrendingUp, text: "Indicadores em tempo real" },
  { icon: ShieldCheck, text: "Conciliação automática 98.7%" },
  { icon: Check, text: "Processos automatizados" },
  { icon: Check, text: "Projeções preditivas com IA" },
  { icon: Check, text: "Decisões baseadas em dados" },
];

export function Benefits() {
  const ref = useAnimeScrollReveal<HTMLDivElement>();

  return (
    <section className="section-padding bg-white">
      <div ref={ref} className="container-max">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <span data-reveal className="inline-block px-3 py-1 rounded-full bg-[#dbeafe] text-[#0f4c81] text-xs font-semibold mb-4">
            BENEFÍCIOS
          </span>
          <h2 data-reveal className="text-3xl md:text-4xl font-bold text-[#0a2d4d] mb-4 tracking-tight">
            O antes e o depois da sua gestão
          </h2>
          <p data-reveal className="text-lg text-[#64748b]">
            Veja a transformação que sua empresa alcança com a plataforma.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Before */}
          <div data-reveal className="bg-[#f8fafc] rounded-2xl p-6 border border-[#e2e8f0]">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-lg bg-[#fee2e2] flex items-center justify-center">
                <X className="w-4 h-4 text-[#dc2626]" />
              </div>
              <h3 className="text-lg font-semibold text-[#475569]">Antes da plataforma</h3>
            </div>
            <ul className="space-y-3">
              {before.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-[#64748b]">
                  <item.icon className="w-4 h-4 text-[#dc2626] mt-0.5 flex-shrink-0" />
                  {item.text}
                </li>
              ))}
            </ul>
          </div>

          {/* After */}
          <div data-reveal className="bg-gradient-to-br from-[#0f4c81] to-[#0a2d4d] rounded-2xl p-6 border border-[#0f4c81] shadow-xl shadow-[#0f4c81]/20">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center">
                <Check className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white">Depois da plataforma</h3>
            </div>
            <ul className="space-y-3">
              {after.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-[#dbeafe]">
                  <item.icon className="w-4 h-4 text-[#60a5fa] mt-0.5 flex-shrink-0" />
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useAnimeScrollReveal } from "@/hooks/use-anime-scroll";
import { Building2, Landmark, Bot, LineChart } from "lucide-react";

const steps = [
  {
    icon: Building2,
    step: "01",
    title: "Cadastre sua empresa",
    description: "Configure sua conta em minutos. Adicione empresas, contas bancárias e centros de custo.",
  },
  {
    icon: Landmark,
    step: "02",
    title: "Conecte suas contas financeiras",
    description: "Integre bancos via Open Finance e importe extratos automaticamente.",
  },
  {
    icon: Bot,
    step: "03",
    title: "Automatize sua gestão",
    description: "Configure regras, alertas e automações para lançamentos e conciliação.",
  },
  {
    icon: LineChart,
    step: "04",
    title: "Tome decisões baseadas em dados",
    description: "Acompanhe indicadores em tempo real e use IA para prever cenários.",
  },
];

export function Timeline() {
  const ref = useAnimeScrollReveal<HTMLDivElement>();

  return (
    <section className="section-padding bg-gradient-to-b from-white to-[#f0f7ff]">
      <div ref={ref} className="container-max">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span data-reveal className="inline-block px-3 py-1 rounded-full bg-[#dbeafe] text-[#0f4c81] text-xs font-semibold mb-4">
            COMO FUNCIONA
          </span>
          <h2 data-reveal className="text-3xl md:text-4xl font-bold text-[#0a2d4d] mb-4 tracking-tight">
            Comece em 4 etapas simples
          </h2>
          <p data-reveal className="text-lg text-[#64748b]">
            Da configuração à decisão, em minutos sua empresa estará operando com gestão financeira de nível enterprise.
          </p>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#1a6fb0]/30 to-transparent hidden md:block" />

          <div className="space-y-8 md:space-y-0">
            {steps.map((step, i) => (
              <div
                key={i}
                data-reveal
                className={`md:grid md:grid-cols-2 md:gap-12 md:items-center ${i % 2 === 0 ? "" : "md:[direction:rtl]"}`}
              >
                <div className={`md:[direction:ltr] ${i % 2 === 0 ? "md:text-right md:pr-12" : "md:pl-12"}`}>
                  <div className="bg-white rounded-2xl p-6 border border-[#e2e8f0] card-glow-hover">
                    <div className={`flex items-center gap-3 mb-3 ${i % 2 === 0 ? "md:justify-end" : ""}`}>
                      <div className="w-11 h-11 rounded-xl bg-[#dbeafe] flex items-center justify-center">
                        <step.icon className="w-5 h-5 text-[#0f4c81]" />
                      </div>
                      <span className="text-3xl font-bold text-[#e2e8f0]">{step.step}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#0a2d4d] mb-2">{step.title}</h3>
                    <p className="text-sm text-[#64748b] leading-relaxed">{step.description}</p>
                  </div>
                </div>
                {/* Node */}
                <div className="hidden md:flex justify-center relative">
                  <div className="w-4 h-4 rounded-full bg-[#1a6fb0] ring-4 ring-[#dbeafe] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

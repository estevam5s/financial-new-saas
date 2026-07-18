"use client";

import { useState } from "react";
import Link from "next/link";
import { useAnimeScrollReveal } from "@/hooks/use-anime-scroll";
import { Check, Sparkles, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Starter",
    description: "Para pequenas empresas começando a organizar suas finanças.",
    monthlyPrice: 99,
    annualPrice: 79,
    features: [
      "1 empresa",
      "Fluxo de caixa",
      "Contas a pagar e receber",
      "1 conta bancária",
      "Relatórios básicos",
      "Suporte por e-mail",
    ],
    cta: "Começar grátis",
    highlighted: false,
  },
  {
    name: "Pro",
    description: "Para empresas em crescimento que precisam de automação.",
    monthlyPrice: 299,
    annualPrice: 239,
    features: [
      "3 empresas",
      "Tudo do Starter",
      "Conciliação bancária automática",
      "PIX e boletos",
      "5 contas bancárias",
      "Centros de custo",
      "Orçamentos e metas",
      "Relatórios avançados e DRE",
      "Suporte prioritário",
    ],
    cta: "Iniciar trial de 14 dias",
    highlighted: true,
  },
  {
    name: "Enterprise",
    description: "Para grupos corporativos com operações complexas.",
    monthlyPrice: null,
    annualPrice: null,
    features: [
      "Empresas ilimitadas",
      "Tudo do Pro",
      "Inteligência Artificial",
      "Contas bancárias ilimitadas",
      "API e webhooks",
      "Controle de permissões",
      "Auditoria completa",
      "Dashboard executivo",
      "Gerente de contas dedicado",
      "SLA 99.9%",
    ],
    cta: "Falar com vendas",
    highlighted: false,
  },
];

export function PricingSection() {
  const [annual, setAnnual] = useState(true);
  const ref = useAnimeScrollReveal<HTMLDivElement>({ staggerDelay: 100 });

  return (
    <section className="section-padding bg-gradient-to-b from-white to-[#f0f7ff]">
      <div ref={ref} className="container-max">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <span data-reveal className="inline-block px-3 py-1 rounded-full bg-[#dbeafe] text-[#0f4c81] text-xs font-semibold mb-4">
            PREÇOS
          </span>
          <h2 data-reveal className="text-3xl md:text-4xl font-bold text-[#0a2d4d] mb-4 tracking-tight">
            Planos que crescem com{" "}
            <span className="text-gradient">sua empresa</span>
          </h2>
          <p data-reveal className="text-lg text-[#64748b]">
            Transparência total. Sem taxas escondidas. Cancele quando quiser.
          </p>
        </div>

        {/* Billing toggle */}
        <div data-reveal className="flex items-center justify-center gap-4 mb-12">
          <span className={`text-sm font-medium ${!annual ? "text-[#0a2d4d]" : "text-[#94a3b8]"}`}>Mensal</span>
          <button
            onClick={() => setAnnual((v) => !v)}
            className="relative w-14 h-7 rounded-full bg-[#e2e8f0] transition-colors"
            aria-label="Alternar cobrança anual"
          >
            <span className={`absolute top-1 w-5 h-5 rounded-full bg-[#0f4c81] transition-transform ${annual ? "translate-x-8" : "translate-x-1"}`} />
          </button>
          <span className={`text-sm font-medium ${annual ? "text-[#0a2d4d]" : "text-[#94a3b8]"}`}>
            Anual <span className="text-xs text-[#059669] font-semibold">-20%</span>
          </span>
        </div>

        {/* Plans */}
        <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={i}
              data-reveal
              className={`group relative rounded-3xl p-7 border transition-all duration-500 hover:-translate-y-2 ${
                plan.highlighted
                  ? "bg-gradient-to-br from-[#0a2d4d] to-[#0f4c81] border-[#0f4c81] shadow-2xl shadow-[#0f4c81]/30 lg:scale-105"
                  : "bg-white border-[#e2e8f0] hover:shadow-xl hover:border-[#1a6fb0]/30"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#60a5fa] text-white text-xs font-semibold flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Mais popular
                </div>
              )}

              <h3 className={`text-lg font-bold mb-2 ${plan.highlighted ? "text-white" : "text-[#0a2d4d]"}`}>{plan.name}</h3>
              <p className={`text-sm mb-5 leading-relaxed ${plan.highlighted ? "text-[#bfdbfe]" : "text-[#64748b]"}`}>{plan.description}</p>

              <div className="mb-5">
                {plan.monthlyPrice !== null ? (
                  <>
                    <div className="flex items-end gap-1">
                      <span className={`text-4xl font-bold ${plan.highlighted ? "text-white" : "text-[#0a2d4d]"}`}>
                        R$ {annual ? plan.annualPrice : plan.monthlyPrice}
                      </span>
                      <span className={`text-sm mb-1.5 ${plan.highlighted ? "text-[#bfdbfe]" : "text-[#64748b]"}`}>/mês</span>
                    </div>
                    {annual && (
                      <div className={`text-xs mt-1 ${plan.highlighted ? "text-[#60a5fa]" : "text-[#059669]"}`}>
                        Cobrado anualmente
                      </div>
                    )}
                  </>
                ) : (
                  <div className={`text-4xl font-bold ${plan.highlighted ? "text-white" : "text-[#0a2d4d]"}`}>Sob consulta</div>
                )}
              </div>

              <Link href="/dashboard" className="block">
                <button
                  className={`w-full mb-6 rounded-xl font-semibold py-3 transition ${
                    plan.highlighted
                      ? "bg-white text-[#0f4c81] hover:bg-[#f0f7ff]"
                      : "bg-[#0f4c81] text-white hover:bg-[#0a3d6a]"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4 inline ml-2" />
                </button>
              </Link>

              <ul className="space-y-3">
                {plan.features.map((f, j) => (
                  <li key={j} className={`flex items-start gap-2.5 text-sm ${plan.highlighted ? "text-[#dbeafe]" : "text-[#475569]"}`}>
                    <span className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      plan.highlighted ? "bg-white/15" : "bg-[#d1fae5]"
                    }`}>
                      <Check className={`w-2.5 h-2.5 ${plan.highlighted ? "text-white" : "text-[#059669]"}`} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div data-reveal className="mt-12 text-center">
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-[#64748b]">
            <span>✓ 14 dias de trial grátis</span>
            <span>✓ Sem cartão de crédito</span>
            <span>✓ Cancele quando quiser</span>
            <span>✓ Suporte em português</span>
          </div>
        </div>
      </div>
    </section>
  );
}

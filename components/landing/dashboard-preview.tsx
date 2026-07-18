"use client";

import { useAnimeScrollReveal } from "@/hooks/use-anime-scroll";
import { useMouseParallax } from "@/hooks/use-mouse-parallax";
import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight, Calendar, Bell, Sparkles } from "lucide-react";

/**
 * Dashboard preview with realistic financial mockups and 3D depth.
 */
export function DashboardPreview() {
  const ref = useAnimeScrollReveal<HTMLDivElement>();
  const parallaxRef = useMouseParallax<HTMLDivElement>(10);

  return (
    <section className="section-padding bg-[#0a2d4d] relative overflow-hidden">
      {/* subtle grid */}
      <div className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }} />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #1a6fb0 0%, transparent 70%)" }} />

      <div ref={ref} className="container-max relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span data-reveal className="inline-block px-3 py-1 rounded-full bg-white/10 text-[#bfdbfe] text-xs font-semibold mb-4">
            DASHBOARD EM DESTAQUE
          </span>
          <h2 data-reveal className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
            Visualize toda a sua operação financeira
          </h2>
          <p data-reveal className="text-lg text-[#94a3b8]">
            Indicadores, gráficos interativos, projeções e alertas em um único painel executivo.
          </p>
        </div>

        <div ref={parallaxRef} data-reveal className="perspective-1000">
          <div
            className="preserve-3d transition-transform duration-500"
            style={{ transform: "rotateX(8deg)" }}
          >
            <DashboardMockup />
          </div>
        </div>
      </div>
    </section>
  );
}

function DashboardMockup() {
  return (
    <div className="glass-dark rounded-2xl p-5 md:p-6 shadow-2xl border border-white/10" data-parallax-depth="1">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="text-white font-semibold text-sm">Visão Geral Financeira</div>
          <div className="text-[#94a3b8] text-xs">Janeiro 2026</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="px-2.5 py-1 rounded-lg bg-white/10 text-[#bfdbfe] text-xs flex items-center gap-1.5">
            <Calendar className="w-3 h-3" />
            Mês
          </div>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1a6fb0] to-[#0f4c81] flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        {[
          { label: "Saldo Disponível", value: "R$ 847.320", change: "+12.4%", up: true, icon: Wallet },
          { label: "Receitas", value: "R$ 1.24M", change: "+18.6%", up: true, icon: TrendingUp },
          { label: "Despesas", value: "R$ 412.8K", change: "-3.2%", up: false, icon: TrendingDown },
          { label: "Resultado", value: "R$ 834.5K", change: "+24.8%", up: true, icon: ArrowUpRight },
        ].map((kpi, i) => (
          <div key={i} className="bg-white/5 rounded-xl p-3 border border-white/10" data-parallax-depth={0.4 + i * 0.1}>
            <div className="flex items-center justify-between mb-2">
              <kpi.icon className="w-4 h-4 text-[#bfdbfe]" />
              <span className={`text-[10px] font-medium flex items-center gap-0.5 ${kpi.up ? "text-green-400" : "text-red-400"}`}>
                {kpi.up ? <ArrowUpRight className="w-2.5 h-2.5" /> : <ArrowDownRight className="w-2.5 h-2.5" />}
                {kpi.change}
              </span>
            </div>
            <div className="text-[10px] text-[#94a3b8] mb-0.5">{kpi.label}</div>
            <div className="text-sm md:text-base font-bold text-white">{kpi.value}</div>
          </div>
        ))}
      </div>

      {/* Charts grid */}
      <div className="grid md:grid-cols-3 gap-3 mb-4">
        {/* Cash flow chart */}
        <div className="md:col-span-2 bg-white/5 rounded-xl p-4 border border-white/10">
          <div className="flex items-center justify-between mb-3">
            <div className="text-white text-xs font-semibold">Fluxo de Caixa — Projeção</div>
            <div className="flex gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#1a6fb0]" />
              <span className="text-[10px] text-[#94a3b8]">Realizado</span>
              <span className="w-2 h-2 rounded-full bg-[#60a5fa] ml-2" />
              <span className="text-[10px] text-[#94a3b8]">Previsto</span>
            </div>
          </div>
          <CashFlowChart />
        </div>

        {/* DRE / categories */}
        <div className="bg-white/5 rounded-xl p-4 border border-white/10">
          <div className="text-white text-xs font-semibold mb-3">DRE Resumido</div>
          <div className="space-y-2.5">
            {[
              { label: "Receita Bruta", value: "1.24M", pct: 100, color: "#059669" },
              { label: "Custos", value: "412K", pct: 33, color: "#d97706" },
              { label: "Despesas", value: "286K", pct: 23, color: "#dc2626" },
              { label: "Lucro Líquido", value: "542K", pct: 44, color: "#1a6fb0" },
            ].map((row, i) => (
              <div key={i}>
                <div className="flex justify-between text-[10px] mb-1">
                  <span className="text-[#94a3b8]">{row.label}</span>
                  <span className="text-white font-medium">R$ {row.value}</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${row.pct}%`, background: row.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row: calendar + alerts */}
      <div className="grid md:grid-cols-2 gap-3">
        <div className="bg-white/5 rounded-xl p-4 border border-white/10">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="w-3.5 h-3.5 text-[#bfdbfe]" />
            <div className="text-white text-xs font-semibold">Calendário Financeiro</div>
          </div>
          <div className="grid grid-cols-7 gap-1">
            {["S", "T", "Q", "Q", "S", "S", "D"].map((d, i) => (
              <div key={i} className="text-center text-[9px] text-[#64748b] mb-1">{d}</div>
            ))}
            {Array.from({ length: 28 }, (_, i) => {
              const hasEvent = [3, 8, 12, 15, 20, 24].includes(i + 1);
              const isToday = i + 1 === 15;
              return (
                <div
                  key={i}
                  className={`aspect-square rounded-md flex items-center justify-center text-[10px] relative ${
                    isToday ? "bg-[#1a6fb0] text-white font-bold" :
                    hasEvent ? "bg-white/10 text-[#bfdbfe]" :
                    "text-[#64748b]"
                  }`}
                >
                  {i + 1}
                  {hasEvent && !isToday && (
                    <span className="absolute bottom-0.5 w-1 h-1 rounded-full bg-[#1a6fb0]" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white/5 rounded-xl p-4 border border-white/10">
          <div className="flex items-center gap-2 mb-3">
            <Bell className="w-3.5 h-3.5 text-[#fbbf24]" />
            <div className="text-white text-xs font-semibold">Alertas Inteligentes</div>
          </div>
          <div className="space-y-2">
            {[
              { text: "Boleto vence em 2 dias", value: "R$ 48K", color: "#fbbf24" },
              { text: "Saldo abaixo do limite", value: "R$ 120K", color: "#dc2626" },
              { text: "Receita 24% acima da meta", value: "+R$ 280K", color: "#059669" },
              { text: "Conciliação pendente", value: "12 itens", color: "#1a6fb0" },
            ].map((alert, i) => (
              <div key={i} className="flex items-center justify-between bg-white/5 rounded-lg p-2 border border-white/5">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: alert.color }} />
                  <span className="text-[10px] text-[#cbd5e1]">{alert.text}</span>
                </div>
                <span className="text-[10px] font-medium text-white">{alert.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CashFlowChart() {
  return (
    <svg viewBox="0 0 400 140" className="w-full h-32" preserveAspectRatio="none">
      <defs>
        <linearGradient id="cfGrad1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a6fb0" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#1a6fb0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="cfGrad2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Grid lines */}
      {[0, 35, 70, 105].map((y) => (
        <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
      ))}
      {/* Projected area */}
      <path d="M200,60 L240,50 L280,40 L320,35 L360,25 L400,15 L400,140 L200,140 Z" fill="url(#cfGrad2)" />
      <path d="M200,60 L240,50 L280,40 L320,35 L360,25 L400,15" fill="none" stroke="#60a5fa" strokeWidth="2" strokeDasharray="4 4" />
      {/* Realized area */}
      <path d="M0,100 L40,90 L80,75 L120,80 L160,65 L200,60 L200,140 L0,140 Z" fill="url(#cfGrad1)" />
      <path d="M0,100 L40,90 L80,75 L120,80 L160,65 L200,60" fill="none" stroke="#1a6fb0" strokeWidth="2.5" />
      {/* Divider */}
      <line x1="200" y1="0" x2="200" y2="140" stroke="rgba(255,255,255,0.15)" strokeWidth="1" strokeDasharray="2 4" />
    </svg>
  );
}

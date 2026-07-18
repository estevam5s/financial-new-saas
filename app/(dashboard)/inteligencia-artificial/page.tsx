import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { ChartCard } from "@/components/dashboard/chart-card";
import { LineChart } from "@/components/dashboard/line-chart";
import { aiInsights, aiForecast } from "@/lib/mock-data";
import { Bot, TrendingUp, AlertTriangle, Sparkles, Lightbulb, Activity } from "lucide-react";

const tipoStyles = {
  previsao: { icon: TrendingUp, color: "#0f4c81", bg: "#dbeafe", label: "Previsão" },
  recomendacao: { icon: Lightbulb, color: "#059669", bg: "#d1fae5", label: "Recomendação" },
  alerta: { icon: AlertTriangle, color: "#d97706", bg: "#fef3c7", label: "Alerta" },
  anomalia: { icon: Activity, color: "#dc2626", bg: "#fee2e2", label: "Anomalia" },
};

export default function IAPage() {
  return (
    <DashboardShell title="Inteligência Artificial">
      {/* Hero banner */}
      <div className="relative rounded-2xl bg-gradient-to-br from-[#0a2d4d] via-[#0f4c81] to-[#1a6fb0] p-6 md:p-8 mb-6 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-20 blur-3xl" style={{ background: "radial-gradient(circle, #60a5fa 0%, transparent 70%)" }} />
        <div className="relative z-10 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-white">Análise Inteligente</h2>
            <p className="text-sm text-[#bfdbfe]">Insights preditivos e recomendações automáticas para sua gestão financeira</p>
          </div>
        </div>
      </div>

      {/* Forecast chart */}
      <ChartCard title="Previsão de Fluxo de Caixa com IA" subtitle="Modelo preditivo baseado em 24 meses de histórico (em milhares)" className="mb-6">
        <LineChart
          data={aiForecast.map((d) => ({ label: d.mes, value: d.real ?? d.previsto }))}
          secondSeries={aiForecast.map((d) => ({ label: d.mes, value: d.real === null ? d.previsto : null }))}
          height={240}
          color="#0f4c81"
          secondColor="#60a5fa"
        />
        <div className="flex items-center gap-4 mt-3 text-xs">
          <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-[#0f4c81]" /> Realizado</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-[#60a5fa]" style={{ borderTop: "2px dashed" }} /> Previsto pela IA</span>
        </div>
      </ChartCard>

      {/* Insights */}
      <div className="grid md:grid-cols-2 gap-4">
        {aiInsights.map((insight, i) => {
          const style = tipoStyles[insight.tipo as keyof typeof tipoStyles];
          return (
            <div key={i} className="bg-white rounded-2xl p-5 border border-[#e2e8f0] card-glow-hover">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: style.bg }}>
                  <style.icon className="w-5 h-5" style={{ color: style.color }} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded" style={{ background: style.bg, color: style.color }}>
                      {style.label}
                    </span>
                    <span className="text-[10px] text-[#64748b]">{insight.confianca}% confiança</span>
                  </div>
                  <h3 className="text-sm font-semibold text-[#0a2d4d]">{insight.titulo}</h3>
                </div>
              </div>
              <p className="text-sm text-[#475569] leading-relaxed">{insight.descricao}</p>
              <div className="mt-3 flex items-center gap-2">
                <div className="flex-1 h-1.5 rounded-full bg-[#f1f5f9] overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${insight.confianca}%`, background: style.color }} />
                </div>
                <Sparkles className="w-3.5 h-3.5 text-[#94a3b8]" />
              </div>
            </div>
          );
        })}
      </div>
    </DashboardShell>
  );
}

"use client";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { ChartCard } from "@/components/dashboard/chart-card";
import { BarChart } from "@/components/dashboard/bar-chart";
import { DonutChart } from "@/components/dashboard/donut-chart";
import { dre, receitasVsDespesas, categorias, centrosCusto } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { FileBarChart, TrendingUp, Percent, FileDown } from "lucide-react";

export default function RelatoriosPage() {
  return (
    <DashboardShell title="Relatórios">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Receita Líquida" value={formatCurrency(1116000)} icon={TrendingUp} accent="success" />
        <KpiCard label="Lucro Líquido" value={formatCurrency(374550)} icon={TrendingUp} accent="primary" />
        <KpiCard label="Margem Líquida" value="30.2%" icon={Percent} accent="primary" />
        <KpiCard label="EBITDA" value={formatCurrency(458000)} icon={FileBarChart} accent="success" />
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        <ChartCard title="DRE — Demonstrativo de Resultado" subtitle="Janeiro 2026" action={<button className="text-xs text-[#0f4c81] font-semibold hover:underline flex items-center gap-1"><FileDown className="w-3 h-3" /> Exportar</button>}>
          <div className="space-y-2">
            {dre.map((row, i) => (
              <div key={i} className={`flex items-center justify-between p-2.5 rounded-lg ${row.tipo === "positivo" ? "bg-[#f0fdf4]" : "bg-[#fef2f2]"} border border-[#e2e8f0]`}>
                <span className={`text-sm ${row.tipo === "positivo" ? "text-[#0a2d4d] font-medium" : "text-[#dc2626] font-medium"}`}>{row.label}</span>
                <div className="flex items-center gap-3">
                  <div className="w-24 h-1.5 rounded-full bg-white/60 overflow-hidden">
                    <div className={`h-full rounded-full ${row.tipo === "positivo" ? "bg-[#059669]" : "bg-[#dc2626]"}`} style={{ width: `${row.pct}%` }} />
                  </div>
                  <span className={`text-sm font-bold ${row.valor < 0 ? "text-[#dc2626]" : "text-[#0a2d4d]"} w-24 text-right`}>
                    {row.valor < 0 ? "-" : ""}{formatCurrency(Math.abs(row.valor))}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ChartCard>

        <ChartCard title="Receitas vs Despesas" subtitle="Comparativo mensal (em milhares)">
          <BarChart
            data={receitasVsDespesas.flatMap((d) => [
              { label: d.mes, value: d.receitas, color: "#059669" },
              { label: d.mes, value: -d.despesas, color: "#dc2626" },
            ])}
            height={220}
            formatValue={(v) => `${Math.abs(v)}K`}
          />
        </ChartCard>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <ChartCard title="Despesas por Categoria" subtitle="Distribuição">
          <DonutChart data={categorias} size={170} />
        </ChartCard>

        <ChartCard title="Centros de Custo" subtitle="Execução orçamentária">
          <div className="space-y-4">
            {centrosCusto.map((c, i) => (
              <div key={i}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-[#475569] font-medium">{c.nome}</span>
                  <span className="text-[#64748b]">{formatCurrency(c.gasto)} / {formatCurrency(c.orcado)} ({c.pct}%)</span>
                </div>
                <div className="h-2.5 rounded-full bg-[#f1f5f9] overflow-hidden">
                  <div className={`h-full rounded-full ${c.pct > 80 ? "bg-[#dc2626]" : c.pct > 60 ? "bg-[#d97706]" : "bg-[#0f4c81]"}`} style={{ width: `${c.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>
    </DashboardShell>
  );
}

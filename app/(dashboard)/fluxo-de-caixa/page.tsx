"use client";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { ChartCard } from "@/components/dashboard/chart-card";
import { LineChart } from "@/components/dashboard/line-chart";
import { BarChart } from "@/components/dashboard/bar-chart";
import { cashFlow, receitasVsDespesas, centrosCusto } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { Wallet, TrendingUp, TrendingDown, ArrowLeftRight } from "lucide-react";

export default function FluxoCaixaPage() {
  const entradasTotal = cashFlow.reduce((s, d) => s + d.entradas, 0);
  const saidasTotal = cashFlow.reduce((s, d) => s + d.saidas, 0);
  const saldoProjetado = cashFlow[cashFlow.length - 1].saldo * 1000;

  return (
    <DashboardShell title="Fluxo de Caixa">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Entradas (7 meses)" value={formatCurrency(entradasTotal * 1000)} icon={TrendingUp} accent="success" />
        <KpiCard label="Saídas (7 meses)" value={formatCurrency(saidasTotal * 1000)} icon={TrendingDown} accent="warning" />
        <KpiCard label="Saldo Projetado (Jan)" value={formatCurrency(saldoProjetado)} icon={Wallet} accent="primary" />
        <KpiCard label="Saldo Médio Mensal" value={formatCurrency(732000)} icon={ArrowLeftRight} accent="primary" />
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        <ChartCard title="Entradas vs Saídas" subtitle="Comparativo mensal (em milhares)">
          <LineChart
            data={receitasVsDespesas.map((d) => ({ label: d.mes, value: d.receitas }))}
            secondSeries={receitasVsDespesas.map((d) => ({ label: d.mes, value: d.despesas }))}
            height={220}
            color="#059669"
            secondColor="#dc2626"
          />
        </ChartCard>

        <ChartCard title="Saldo Acumulado" subtitle="Evolução do saldo (em milhares)">
          <LineChart data={cashFlow.map((d) => ({ label: d.mes, value: d.saldo }))} height={220} color="#0f4c81" />
        </ChartCard>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <ChartCard title="Entradas por Mês" subtitle="Em milhares">
          <BarChart data={cashFlow.map((d) => ({ label: d.mes, value: d.entradas, color: "#059669" }))} height={200} formatValue={(v) => `${v}K`} />
        </ChartCard>

        <ChartCard title="Centros de Custo" subtitle="Orçado vs Gasto">
          <div className="space-y-4">
            {centrosCusto.map((c, i) => (
              <div key={i}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-[#475569] font-medium">{c.nome}</span>
                  <span className="text-[#64748b]">{formatCurrency(c.gasto)} / {formatCurrency(c.orcado)}</span>
                </div>
                <div className="h-2.5 rounded-full bg-[#f1f5f9] overflow-hidden">
                  <div
                    className={`h-full rounded-full ${c.pct > 80 ? "bg-[#dc2626]" : c.pct > 60 ? "bg-[#d97706]" : "bg-[#0f4c81]"}`}
                    style={{ width: `${c.pct}%`, transition: "width 1s ease" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>
    </DashboardShell>
  );
}

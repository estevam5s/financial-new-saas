import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { ChartCard } from "@/components/dashboard/chart-card";
import { LineChart } from "@/components/dashboard/line-chart";
import { DonutChart } from "@/components/dashboard/donut-chart";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { BarChart } from "@/components/dashboard/bar-chart";
import { kpis, cashFlow, categorias, contasBancarias, recentTransactions, alertas } from "@/lib/mock-data";
import { Wallet, TrendingUp, TrendingDown, ArrowUpRight, Bell, Landmark } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default function DashboardPage() {
  return (
    <DashboardShell title="Dashboard">
      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Saldo Disponível" value={formatCurrency(kpis.saldo)} change={kpis.saldoVariacao} icon={Wallet} accent="primary" />
        <KpiCard label="Receitas (mês)" value={formatCurrency(kpis.receitasMes)} change={kpis.receitasVariacao} icon={TrendingUp} accent="success" />
        <KpiCard label="Despesas (mês)" value={formatCurrency(kpis.despesasMes)} change={kpis.despesasVariacao} icon={TrendingDown} accent="warning" />
        <KpiCard label="Resultado (mês)" value={formatCurrency(kpis.resultadoMes)} change={kpis.resultadoVariacao} icon={ArrowUpRight} accent="primary" />
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <ChartCard
          title="Fluxo de Caixa"
          subtitle="Últimos 7 meses (em milhares)"
          className="lg:col-span-2"
          action={<span className="text-xs text-[#059669] font-semibold">+18.4%</span>}
        >
          <LineChart data={cashFlow.map((d) => ({ label: d.mes, value: d.saldo }))} height={220} />
        </ChartCard>

        <ChartCard title="Despesas por Categoria" subtitle="Janeiro 2026">
          <DonutChart data={categorias} size={160} />
        </ChartCard>
      </div>

      {/* Second row */}
      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <ChartCard title="Contas Bancárias" subtitle="Saldos consolidados" className="lg:col-span-2">
          <div className="space-y-3">
            {contasBancarias.map((conta, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-[#f8fafc] border border-[#e2e8f0]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#1a6fb0] to-[#0f4c81] flex items-center justify-center">
                    <Landmark className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#0a2d4d]">{conta.banco}</div>
                    <div className="text-xs text-[#64748b]">Ag {conta.agencia} • CC {conta.conta} • {conta.tipo}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-[#0a2d4d]">{formatCurrency(conta.saldo)}</div>
                  <div className="text-xs text-[#64748b]">Disponível</div>
                </div>
              </div>
            ))}
          </div>
        </ChartCard>

        <ChartCard title="Alertas Inteligentes" subtitle="Notificações ativas">
          <div className="space-y-2.5">
            {alertas.map((alerta, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-[#f8fafc] border border-[#e2e8f0]">
                <Bell className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                  alerta.severidade === "alta" ? "text-[#dc2626]" :
                  alerta.severidade === "media" ? "text-[#d97706]" : "text-[#059669]"
                }`} />
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-[#334155] leading-snug">{alerta.texto}</div>
                  <div className="text-xs font-semibold text-[#0a2d4d] mt-0.5">{alerta.valor}</div>
                </div>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Recent transactions */}
      <ChartCard title="Transações Recentes" subtitle="Últimas movimentações" action={<button className="text-xs text-[#0f4c81] font-semibold hover:underline">Ver todas</button>}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-[#64748b] border-b border-[#e2e8f0]">
                <th className="pb-3 font-medium">Data</th>
                <th className="pb-3 font-medium">Descrição</th>
                <th className="pb-3 font-medium hidden md:table-cell">Tipo</th>
                <th className="pb-3 font-medium text-right">Valor</th>
                <th className="pb-3 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((t) => (
                <tr key={t.id} className="border-b border-[#f1f5f9] last:border-0 hover:bg-[#f8fafc]">
                  <td className="py-3 text-xs text-[#64748b]">{new Date(t.data).toLocaleDateString("pt-BR")}</td>
                  <td className="py-3 text-sm text-[#0a2d4d] font-medium">{t.descricao}</td>
                  <td className="py-3 text-xs text-[#64748b] capitalize hidden md:table-cell">{t.tipo}</td>
                  <td className={`py-3 text-sm font-semibold text-right ${t.valor > 0 ? "text-[#059669]" : "text-[#dc2626]"}`}>
                    {t.valor > 0 ? "+" : ""}{formatCurrency(t.valor)}
                  </td>
                  <td className="py-3 text-right"><StatusBadge status={t.status as never} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>
    </DashboardShell>
  );
}

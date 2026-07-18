import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { ChartCard } from "@/components/dashboard/chart-card";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { conciliacao, contasBancarias } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { Landmark, CheckCircle, AlertTriangle, Clock } from "lucide-react";

export default function ConciliacaoPage() {
  const conciliados = conciliacao.filter((c) => c.status === "conciliado").length;
  const pendentes = conciliacao.filter((c) => c.status === "pendente").length;
  const divergentes = conciliacao.filter((c) => c.status === "divergente").length;
  const taxa = (conciliados / conciliacao.length) * 100;

  return (
    <DashboardShell title="Conciliação Bancária">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Taxa de Conciliação" value={`${taxa.toFixed(1)}%`} icon={CheckCircle} accent="success" />
        <KpiCard label="Conciliados" value={`${conciliados} itens`} icon={CheckCircle} accent="primary" />
        <KpiCard label="Pendentes" value={`${pendentes} itens`} icon={Clock} accent="warning" />
        <KpiCard label="Divergentes" value={`${divergentes} itens`} icon={AlertTriangle} accent="error" />
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <ChartCard title="Contas Bancárias" subtitle="Saldos para conciliação" className="lg:col-span-1">
          <div className="space-y-3">
            {contasBancarias.map((conta, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-[#f8fafc] border border-[#e2e8f0]">
                <div className="flex items-center gap-2">
                  <Landmark className="w-4 h-4 text-[#0f4c81]" />
                  <div>
                    <div className="text-xs font-semibold text-[#0a2d4d]">{conta.banco}</div>
                    <div className="text-[10px] text-[#64748b]">{conta.conta}</div>
                  </div>
                </div>
                <div className="text-xs font-bold text-[#0a2d4d]">{formatCurrency(conta.saldo)}</div>
              </div>
            ))}
          </div>
        </ChartCard>

        <ChartCard title="Extrato Bancário" subtitle="Lançamentos importados" className="lg:col-span-2" action={<button className="px-3 py-1.5 rounded-lg bg-[#0f4c81] text-white text-xs font-semibold hover:bg-[#0a3d6a]">Importar extrato</button>}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-[#64748b] border-b border-[#e2e8f0]">
                  <th className="pb-3 font-medium">Data</th>
                  <th className="pb-3 font-medium">Descrição</th>
                  <th className="pb-3 font-medium hidden md:table-cell">Banco</th>
                  <th className="pb-3 font-medium text-right">Valor</th>
                  <th className="pb-3 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody>
                {conciliacao.map((c) => (
                  <tr key={c.id} className="border-b border-[#f1f5f9] last:border-0 hover:bg-[#f8fafc]">
                    <td className="py-3 text-xs text-[#64748b]">{new Date(c.data).toLocaleDateString("pt-BR")}</td>
                    <td className="py-3 text-sm text-[#0a2d4d] font-medium">{c.descricao}</td>
                    <td className="py-3 text-xs text-[#64748b] hidden md:table-cell">{c.banco}</td>
                    <td className={`py-3 text-sm font-semibold text-right ${c.valor > 0 ? "text-[#059669]" : "text-[#dc2626]"}`}>
                      {c.valor > 0 ? "+" : ""}{formatCurrency(c.valor)}
                    </td>
                    <td className="py-3 text-right"><StatusBadge status={c.status as never} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ChartCard>
      </div>
    </DashboardShell>
  );
}

"use client";

import { useState } from "react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { ChartCard } from "@/components/dashboard/chart-card";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { contasAReceber } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { ArrowUpFromLine, Clock, CheckCircle, AlertTriangle, Search, Download, QrCode } from "lucide-react";

const tabs = ["Todas", "Pendentes", "Recebidas", "Atrasadas"] as const;
type Tab = (typeof tabs)[number];

export default function ContasAReceberPage() {
  const [activeTab, setActiveTab] = useState<Tab>("Todas");
  const [search, setSearch] = useState("");

  const total = contasAReceber.reduce((s, c) => s + c.valor, 0);
  const recebidos = contasAReceber.filter((c) => c.status === "recebido").reduce((s, c) => s + c.valor, 0);
  const pendentes = contasAReceber.filter((c) => c.status === "pendente" || c.status === "atrasado").reduce((s, c) => s + c.valor, 0);
  const atrasados = contasAReceber.filter((c) => c.status === "atrasado").reduce((s, c) => s + c.valor, 0);

  const filtered = contasAReceber.filter((c) => {
    const matchesSearch = c.cliente.toLowerCase().includes(search.toLowerCase()) || c.id.toLowerCase().includes(search.toLowerCase());
    if (!matchesSearch) return false;
    if (activeTab === "Todas") return true;
    if (activeTab === "Pendentes") return c.status === "pendente" || c.status === "agendado";
    if (activeTab === "Recebidas") return c.status === "recebido";
    if (activeTab === "Atrasadas") return c.status === "atrasado";
    return true;
  });

  return (
    <DashboardShell title="Contas a Receber">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Total a Receber" value={formatCurrency(total)} icon={ArrowUpFromLine} accent="primary" />
        <KpiCard label="Recebidos" value={formatCurrency(recebidos)} icon={CheckCircle} accent="success" />
        <KpiCard label="Pendentes" value={formatCurrency(pendentes)} icon={Clock} accent="warning" />
        <KpiCard label="Atrasados" value={formatCurrency(atrasados)} icon={AlertTriangle} accent="error" />
      </div>

      <ChartCard
        title="Contas a Receber"
        subtitle={`${filtered.length} registros • Janeiro 2026`}
        action={
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#e2e8f0] text-xs font-semibold text-[#475569] hover:bg-[#f8fafc]">
              <Download className="w-3.5 h-3.5" /> Exportar
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0f4c81] text-white text-xs font-semibold hover:bg-[#0a3d6a]">
              <QrCode className="w-3.5 h-3.5" /> Nova cobrança PIX
            </button>
          </div>
        }
      >
        <div className="flex flex-col md:flex-row gap-3 mb-4">
          <div className="flex gap-1 p-1 rounded-xl bg-[#f1f5f9] w-fit">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                  activeTab === tab ? "bg-white text-[#0a2d4d] shadow-sm" : "text-[#64748b] hover:text-[#0a2d4d]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#f1f5f9] border border-[#e2e8f0] flex-1 md:max-w-xs">
            <Search className="w-3.5 h-3.5 text-[#94a3b8]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar cliente ou ID..."
              className="bg-transparent text-xs outline-none flex-1 text-[#334155] placeholder:text-[#94a3b8]"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-[#64748b] border-b border-[#e2e8f0]">
                <th className="pb-3 font-medium">ID</th>
                <th className="pb-3 font-medium">Cliente</th>
                <th className="pb-3 font-medium hidden md:table-cell">Categoria</th>
                <th className="pb-3 font-medium hidden lg:table-cell">Centro de Custo</th>
                <th className="pb-3 font-medium">Vencimento</th>
                <th className="pb-3 font-medium text-right">Valor</th>
                <th className="pb-3 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-sm text-[#94a3b8]">
                    Nenhuma conta encontrada com os filtros atuais.
                  </td>
                </tr>
              ) : (
                filtered.map((c) => (
                  <tr key={c.id} className="border-b border-[#f1f5f9] last:border-0 hover:bg-[#f8fafc] transition">
                    <td className="py-3 text-xs text-[#94a3b8] font-mono">{c.id}</td>
                    <td className="py-3 text-sm text-[#0a2d4d] font-medium">{c.cliente}</td>
                    <td className="py-3 text-xs text-[#64748b] hidden md:table-cell">{c.categoria}</td>
                    <td className="py-3 text-xs text-[#64748b] hidden lg:table-cell">{c.centroCusto}</td>
                    <td className="py-3 text-xs text-[#64748b]">{new Date(c.vencimento).toLocaleDateString("pt-BR")}</td>
                    <td className="py-3 text-sm font-semibold text-right text-[#059669]">{formatCurrency(c.valor)}</td>
                    <td className="py-3 text-right"><StatusBadge status={c.status as never} /></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </ChartCard>
    </DashboardShell>
  );
}

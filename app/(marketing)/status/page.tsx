import { PageHero } from "@/components/landing/page-hero";
import { CheckCircle, AlertTriangle, Clock, Server } from "lucide-react";

const services = [
  { nome: "API REST", status: "operacional", uptime: "99.98%" },
  { nome: "Dashboard Web", status: "operacional", uptime: "99.99%" },
  { nome: "Integração Bancária", status: "operacional", uptime: "99.95%" },
  { nome: "Conciliação Automática", status: "operacional", uptime: "99.97%" },
  { nome: "Emissão de Boletos", status: "degraded", uptime: "99.80%" },
  { nome: "Cobrança PIX", status: "operacional", uptime: "99.99%" },
  { nome: "Webhooks", status: "operacional", uptime: "99.96%" },
  { nome: "Inteligência Artificial", status: "operacional", uptime: "99.94%" },
];

const incidents = [
  { data: "12 Jan 2026", titulo: "Degradada emissão de boletos no Banco Santander", status: "monitorando", descricao: "Identificamos lentidão na API do Santander. Equipe monitorando." },
  { data: "28 Dez 2025", titulo: "Manutenção programada - API", status: "resolvido", descricao: "Janela de manutenção concluída em 45 minutos. Sem impacto em clientes." },
  { data: "15 Dez 2025", titulo: "Indisponibilidade momentânea do dashboard", status: "resolvido", descricao: "Erro de cache corrigido. Serviço restabelecido em 12 minutos." },
];

const statusStyles: Record<string, { color: string; bg: string; label: string; icon: any }> = {
  operacional: { color: "#059669", bg: "#d1fae5", label: "Operacional", icon: CheckCircle },
  degraded: { color: "#d97706", bg: "#fef3c7", label: "Degradado", icon: AlertTriangle },
  monitorando: { color: "#d97706", bg: "#fef3c7", label: "Monitorando", icon: Clock },
  resolvido: { color: "#059669", bg: "#d1fae5", label: "Resolvido", icon: CheckCircle },
};

export default function StatusPage() {
  return (
    <>
      <PageHero
        badge="Status"
        title="Status do"
        highlight="sistema"
        description="Acompanhe em tempo real a disponibilidade de cada serviço da FinFlow."
      />

      <section className="px-6 md:px-12 lg:px-16 pb-24">
        <div className="container-max space-y-8">
          {/* Overall status */}
          <div className="bg-gradient-to-br from-[#059669] to-[#10b981] rounded-2xl p-6 text-white text-center">
            <CheckCircle className="w-10 h-10 mx-auto mb-3" />
            <h2 className="text-xl font-bold mb-1">Todos os sistemas operacionais</h2>
            <p className="text-sm text-white/80">Última atualização: há 3 minutos • SLA 99.9%</p>
          </div>

          {/* Services */}
          <div>
            <h2 className="text-2xl font-bold text-[#0a2d4d] mb-4">Serviços</h2>
            <div className="space-y-2">
              {services.map((s, i) => {
                const style = statusStyles[s.status];
                return (
                  <div key={i} className="bg-white rounded-xl p-4 border border-[#e2e8f0] flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Server className="w-4 h-4 text-[#94a3b8]" />
                      <span className="text-sm font-medium text-[#0a2d4d]">{s.nome}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-[#64748b] hidden md:block">Uptime 30d: {s.uptime}</span>
                      <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium" style={{ background: style.bg, color: style.color }}>
                        <style.icon className="w-3 h-3" />
                        {style.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Incidents */}
          <div>
            <h2 className="text-2xl font-bold text-[#0a2d4d] mb-4">Histórico de incidentes</h2>
            <div className="space-y-3">
              {incidents.map((inc, i) => {
                const style = statusStyles[inc.status];
                return (
                  <div key={i} className="bg-white rounded-2xl p-5 border border-[#e2e8f0]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-[#64748b]">{inc.data}</span>
                      <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium" style={{ background: style.bg, color: style.color }}>
                        <style.icon className="w-3 h-3" />
                        {style.label}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-[#0a2d4d] mb-1">{inc.titulo}</h3>
                    <p className="text-sm text-[#64748b]">{inc.descricao}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import { PageHero } from "@/components/landing/page-hero";
import { ContentSection } from "@/components/landing/content-section";
import { Shield, Lock, KeyRound, Server, Eye, FileCheck } from "lucide-react";

const pilares = [
  { icon: Lock, titulo: "Criptografia", descricao: "TLS 1.3 em trânsito e AES-256 em repouso para todos os dados financeiros." },
  { icon: KeyRound, titulo: "Controle de acesso", descricao: "RBAC granular, MFA obrigatório para usuários administradores, sessões com expiração." },
  { icon: Server, titulo: "Infraestrutura", descricao: "Hosting em datacenters certificados ISO 27001 e SOC 2 Type II." },
  { icon: Eye, titulo: "Monitoramento", descricao: "Detecção de intrusão 24/7, SIEM e resposta a incidentes em até 1 hora." },
  { icon: FileCheck, titulo: "Auditoria", descricao: "Logs imutáveis de todas as ações, exportáveis e retidos por 5 anos." },
  { icon: Shield, titulo: "Backups", descricao: "Backups criptografados a cada 4 horas, com retenção de 30 dias e testes de restore." },
];

const certificados = [
  "ISO 27001",
  "SOC 2 Type II",
  "PCI DSS Level 1",
  "LGPD Compliance",
  "ISO 27017 (Cloud)",
  "ISO 27018 (Privacidade)",
];

export default function SegurancaPage() {
  return (
    <>
      <PageHero
        badge="Legal"
        title="Segurança é"
        highlight="não-negociável"
        description="Tratamos a segurança dos seus dados financeiros com a maior seriedade."
      />
      <section className="px-6 md:px-12 lg:px-16 pb-24">
        <div className="container-max space-y-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pilares.map((p, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-[#e2e8f0] card-glow-hover">
                <div className="w-11 h-11 rounded-xl bg-[#dbeafe] flex items-center justify-center mb-3">
                  <p.icon className="w-5 h-5 text-[#0f4c81]" />
                </div>
                <h3 className="text-sm font-semibold text-[#0a2d4d] mb-1.5">{p.titulo}</h3>
                <p className="text-xs text-[#64748b] leading-relaxed">{p.descricao}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-[#0a2d4d] to-[#0f4c81] rounded-2xl p-6 md:p-8 text-white">
            <h2 className="text-xl font-bold mb-4">Certificações</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {certificados.map((c, i) => (
                <div key={i} className="flex items-center gap-2 bg-white/10 rounded-xl p-3">
                  <Shield className="w-4 h-4 text-[#60a5fa]" />
                  <span className="text-sm font-medium">{c}</span>
                </div>
              ))}
            </div>
          </div>

          <ContentSection title="Programa de divulgação de vulnerabilidades" alternate>
            <p>Mantemos um programa bug bounty. Pesquisadores de segurança que reportarem vulnerabilidades responsavelmente podem receber recompensas. Reporte para security@finflow.com.br com detalhes técnicos.</p>
            <p>Não realizamos pentest não autorizado. Para auditorias formais, contate security@finflow.com.br.</p>
          </ContentSection>
        </div>
      </section>
    </>
  );
}

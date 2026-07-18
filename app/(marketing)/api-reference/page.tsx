import { PageHero } from "@/components/landing/page-hero";
import { ContentSection } from "@/components/landing/content-section";
import { Code2, Key, Webhook, Check } from "lucide-react";

const endpoints = [
  { metodo: "GET", path: "/api/v1/transactions", descricao: "Lista transações com filtros por data, conta e categoria." },
  { metodo: "POST", path: "/api/v1/transactions", descricao: "Cria uma nova transação manual." },
  { metodo: "GET", path: "/api/v1/accounts", descricao: "Lista contas bancárias e seus saldos." },
  { metodo: "GET", path: "/api/v1/reports/dre", descricao: "Gera DRE para período especificado." },
  { metodo: "POST", path: "/api/v1/charges/pix", descricao: "Emite cobrança PIX com QR Code dinâmico." },
  { metodo: "POST", path: "/api/v1/charges/boleto", descricao: "Emite boleto bancário." },
  { metodo: "GET", path: "/api/v1/cash-flow/forecast", descricao: "Retorna previsão de fluxo de caixa com IA." },
  { metodo: "POST", path: "/api/v1/webhooks", descricao: "Cadastra webhook para eventos." },
];

const metodoColors: Record<string, string> = {
  GET: "bg-[#d1fae5] text-[#059669]",
  POST: "bg-[#dbeafe] text-[#0f4c81]",
  PUT: "bg-[#fef3c7] text-[#d97706]",
  DELETE: "bg-[#fee2e2] text-[#dc2626]",
};

export default function ApiReferencePage() {
  return (
    <>
      <PageHero
        badge="API Reference"
        title="API REST da"
        highlight="FinFlow"
        description="Integre seus sistemas com a FinFlow via API RESTful. Documentação completa com exemplos."
      />

      <section className="px-6 md:px-12 lg:px-16 pb-24">
        <div className="container-max space-y-6">
          {/* Auth */}
          <ContentSection title="Autenticação">
            <div className="flex items-center gap-2 text-sm"><Key className="w-4 h-4 text-[#0f4c81]" /> Todas as requisições exigem API key no header <code className="px-1.5 py-0.5 rounded bg-[#f1f5f9] text-[#0f4c81] text-xs">Authorization: Bearer YOUR_API_KEY</code></div>
            <p>Gere suas chaves no painel em Configurações → API. Limite de 1000 requisições/minuto por chave.</p>
          </ContentSection>

          {/* Code sample */}
          <div className="bg-[#0a2d4d] rounded-2xl p-6 overflow-x-auto">
            <div className="flex items-center gap-2 mb-4">
              <Code2 className="w-4 h-4 text-[#60a5fa]" />
              <span className="text-sm font-semibold text-white">Exemplo de requisição</span>
            </div>
            <pre className="text-xs text-[#bfdbfe] font-mono leading-relaxed">{`curl -X GET https://api.finflow.com.br/v1/transactions \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"

# Resposta
{
  "data": [
    {
      "id": "T-001",
      "descricao": "Recebimento PIX",
      "valor": 124000,
      "data": "2026-01-18",
      "status": "confirmado"
    }
  ],
  "total": 1
}`}</pre>
          </div>

          {/* Endpoints */}
          <h2 className="text-2xl font-bold text-[#0a2d4d] pt-4">Endpoints</h2>
          <div className="space-y-2">
            {endpoints.map((e, i) => (
              <div key={i} className="group bg-white rounded-xl p-4 border border-[#e2e8f0] card-glow-hover flex items-center gap-4">
                <span className={`px-2.5 py-1 rounded-lg text-xs font-bold w-16 text-center ${metodoColors[e.metodo]}`}>{e.metodo}</span>
                <code className="text-sm font-mono text-[#0a2d4d] font-medium">{e.path}</code>
                <span className="text-sm text-[#64748b] flex-1 hidden md:block">{e.descricao}</span>
              </div>
            ))}
          </div>

          {/* Webhooks */}
          <ContentSection title="Webhooks" alternate>
            <div className="flex items-center gap-2 text-sm"><Webhook className="w-4 h-4 text-[#0f4c81]" /> Eventos disponíveis:</div>
            <ul className="space-y-1.5 text-sm">
              {["transaction.created", "transaction.updated", "charge.paid", "charge.overdue", "conciliation.completed", "alert.triggered"].map((ev) => (
                <li key={ev} className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#059669]" /> <code className="text-xs px-1.5 py-0.5 rounded bg-[#f1f5f9]">{ev}</code></li>
              ))}
            </ul>
          </ContentSection>
        </div>
      </section>
    </>
  );
}

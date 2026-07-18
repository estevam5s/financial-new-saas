import { PageHero } from "@/components/landing/page-hero";
import { ContentSection } from "@/components/landing/content-section";
import { Webhook, Check, Code2, Zap } from "lucide-react";

const eventos = [
  { evento: "transaction.created", descricao: "Disparado quando uma transação é criada (manual ou importada).", payload: `{ "event": "transaction.created", "data": { "id": "T-001", "valor": 124000, "tipo": "credito" } }` },
  { evento: "transaction.updated", descricao: "Disparado quando uma transação é atualizada.", payload: `{ "event": "transaction.updated", "data": { "id": "T-001", "status": "confirmado" } }` },
  { evento: "charge.paid", descricao: "Disparado quando uma cobrança (PIX/boleto) é paga.", payload: `{ "event": "charge.paid", "data": { "id": "RC-002", "valor": 86000, "metodo": "pix" } }` },
  { evento: "charge.overdue", descricao: "Disparado quando uma cobrança vence sem pagamento.", payload: `{ "event": "charge.overdue", "data": { "id": "RC-006", "valor": 92400 } }` },
  { evento: "conciliation.completed", descricao: "Disparado quando a conciliação de um extrato é finalizada.", payload: `{ "event": "conciliation.completed", "data": { "banco": "Itaú", "itens": 48 } }` },
  { evento: "alert.triggered", descricao: "Disparado quando um alerta inteligente é ativado.", payload: `{ "event": "alert.triggered", "data": { "tipo": "saldo_baixo", "valor": 120000 } }` },
];

export default function WebhooksPage() {
  return (
    <>
      <PageHero
        badge="Webhooks"
        title="Eventos em"
        highlight="tempo real"
        description="Receba notificações automáticas sobre eventos financeiros da sua conta via HTTP POST."
      />

      <section className="px-6 md:px-12 lg:px-16 pb-24">
        <div className="container-max space-y-6">
          <ContentSection title="Como funcionam">
            <div className="flex items-center gap-2"><Webhook className="w-4 h-4 text-[#0f4c81]" /> Webhooks são notificações HTTP POST enviadas para uma URL sua quando eventos acontecem na FinFlow.</div>
            <p>Cadastre suas URLs em Configurações → Webhooks. Cada evento é enviado com assinatura HMAC no header <code className="px-1.5 py-0.5 rounded bg-[#f1f5f9] text-xs">X-FinFlow-Signature</code> para verificação.</p>
            <p>Tentamos entregar até 3 vezes com backoff exponencial (1m, 5m, 30m) caso sua API retorne erro.</p>
          </ContentSection>

          <div className="bg-[#0a2d4d] rounded-2xl p-6 overflow-x-auto">
            <div className="flex items-center gap-2 mb-4">
              <Code2 className="w-4 h-4 text-[#60a5fa]" />
              <span className="text-sm font-semibold text-white">Exemplo de verificação (Node.js)</span>
            </div>
            <pre className="text-xs text-[#bfdbfe] font-mono leading-relaxed">{`import crypto from "crypto";

function verifyWebhook(payload, signature, secret) {
  const expected = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("hex");
  return crypto.timingSafeEqual(
    Buffer.from(expected),
    Buffer.from(signature)
  );
}`}</pre>
          </div>

          <h2 className="text-2xl font-bold text-[#0a2d4d] pt-4">Eventos disponíveis</h2>
          <div className="space-y-3">
            {eventos.map((e, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 border border-[#e2e8f0] card-glow-hover">
                <div className="flex items-center gap-3 mb-2">
                  <Zap className="w-4 h-4 text-[#0f4c81]" />
                  <code className="text-sm font-mono font-semibold text-[#0a2d4d]">{e.evento}</code>
                </div>
                <p className="text-sm text-[#64748b] mb-3">{e.descricao}</p>
                <pre className="text-xs bg-[#f8fafc] rounded-lg p-3 font-mono text-[#475569] overflow-x-auto">{e.payload}</pre>
              </div>
            ))}
          </div>

          <ContentSection title="Boas práticas" alternate>
            <ul className="space-y-2">
              {["Responda com 200 em até 5 segundos", "Valide sempre a assinatura HMAC", "Idempotência: use o campo event_id", "Monitore falhas via endpoint /webhooks/:id/logs"].map((b, i) => (
                <li key={i} className="flex items-center gap-2 text-sm"><Check className="w-4 h-4 text-[#059669]" /> {b}</li>
              ))}
            </ul>
          </ContentSection>
        </div>
      </section>
    </>
  );
}

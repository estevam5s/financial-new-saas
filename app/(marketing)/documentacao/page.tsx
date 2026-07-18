import { PageHero } from "@/components/landing/page-hero";
import { BookOpen, Rocket, Database, Webhook, Shield, Code2, ArrowRight } from "lucide-react";

const sections = [
  { icon: Rocket, titulo: "Primeiros passos", descricao: "Configure sua conta, conecte bancos e faça o primeiro lançamento.", tempo: "15 min", itens: ["Criar conta", "Cadastrar empresa", "Conectar conta bancária", "Importar extrato"] },
  { icon: Database, titulo: "Fluxo de caixa", descricao: "Acompanhe entradas, saídas e projeções do seu caixa.", tempo: "20 min", itens: ["Categorias", "Centros de custo", "Orçamentos", "Previsões"] },
  { icon: Shield, titulo: "Conciliação bancária", descricao: "Automatize a conciliação de extratos com matching inteligente.", tempo: "25 min", itens: ["Importação OFX/CSV", "Regras de matching", "Divergências", "Fechamento mensal"] },
  { icon: Code2, titulo: "API & Webhooks", descricao: "Integre FinFlow com seus sistemas via API REST.", tempo: "30 min", itens: ["Autenticação", "Endpoints", "Webhooks", "SDKs"] },
];

export default function DocumentacaoPage() {
  return (
    <>
      <PageHero
        badge="Documentação"
        title="Tudo que você precisa para"
        highlight="começar"
        description="Guias, tutoriais e referências para dominar a plataforma FinFlow."
      />

      <section className="px-6 md:px-12 lg:px-16 pb-24">
        <div className="container-max">
          <div className="grid md:grid-cols-2 gap-5">
            {sections.map((s, i) => (
              <div key={i} className="group bg-white rounded-2xl p-6 border border-[#e2e8f0] card-glow-hover cursor-pointer">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-[#dbeafe] flex items-center justify-center">
                    <s.icon className="w-5 h-5 text-[#0f4c81]" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#0a2d4d]">{s.titulo}</h3>
                    <span className="text-xs text-[#64748b]">{s.tempo} de leitura</span>
                  </div>
                </div>
                <p className="text-sm text-[#64748b] leading-relaxed mb-4">{s.descricao}</p>
                <ul className="space-y-1.5 mb-4">
                  {s.itens.map((item, j) => (
                    <li key={j} className="flex items-center gap-2 text-xs text-[#475569]">
                      <BookOpen className="w-3 h-3 text-[#94a3b8]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <span className="text-xs font-semibold text-[#0f4c81] flex items-center gap-1 group-hover:gap-2 transition-all">
                  Abrir documentação <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

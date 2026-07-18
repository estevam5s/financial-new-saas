import { PageHero } from "@/components/landing/page-hero";
import { ContentSection } from "@/components/landing/content-section";
import { Search, BookOpen, MessageSquare, Mail, Video, ChevronRight } from "lucide-react";

const categorias = [
  { icon: BookOpen, titulo: "Primeiros passos", artigos: 12 },
  { icon: BookOpen, titulo: "Fluxo de caixa", artigos: 18 },
  { icon: BookOpen, titulo: "Contas a pagar/receber", artigos: 24 },
  { icon: BookOpen, titulo: "Conciliação bancária", artigos: 15 },
  { icon: BookOpen, titulo: "Relatórios e DRE", artigos: 20 },
  { icon: BookOpen, titulo: "Integração bancária", artigos: 9 },
];

const artigos = [
  "Como conectar minha conta bancária via Open Finance?",
  "Como configurar centros de custo?",
  "Como emitir uma cobrança PIX?",
  "Como importar extrato em formato OFX?",
  "Como configurar alertas de saldo baixo?",
  "Como exportar o DRE em Excel?",
  "Como criar um orçamento anual?",
  "Como convidar membros da equipe?",
];

export default function AjudaPage() {
  return (
    <>
      <PageHero
        badge="Central de ajuda"
        title="Como podemos"
        highlight="ajudar?"
        description="Encontre respostas rápidas, tutoriais e canais de suporte para sua dúvida."
      />

      <section className="px-6 md:px-12 lg:px-16 pb-24">
        <div className="container-max space-y-8">
          {/* Search */}
          <div className="max-w-xl mx-auto">
            <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-white border border-[#e2e8f0] shadow-sm">
              <Search className="w-5 h-5 text-[#94a3b8]" />
              <input type="text" placeholder="Busque por palavra-chave..." className="flex-1 bg-transparent outline-none text-sm text-[#0a2d4d]" />
            </div>
          </div>

          {/* Categories */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categorias.map((c, i) => (
              <div key={i} className="group bg-white rounded-2xl p-5 border border-[#e2e8f0] card-glow-hover cursor-pointer">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-[#dbeafe] flex items-center justify-center">
                    <c.icon className="w-5 h-5 text-[#0f4c81]" />
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#94a3b8] ml-auto group-hover:translate-x-1 transition-transform" />
                </div>
                <h3 className="text-sm font-semibold text-[#0a2d4d]">{c.titulo}</h3>
                <span className="text-xs text-[#64748b]">{c.artigos} artigos</span>
              </div>
            ))}
          </div>

          {/* Popular articles */}
          <div>
            <h2 className="text-2xl font-bold text-[#0a2d4d] mb-4">Artigos populares</h2>
            <div className="grid md:grid-cols-2 gap-3">
              {artigos.map((a, i) => (
                <div key={i} className="group flex items-center justify-between bg-white rounded-xl p-4 border border-[#e2e8f0] card-glow-hover cursor-pointer">
                  <span className="text-sm text-[#475569] group-hover:text-[#0f4c81] transition-colors">{a}</span>
                  <ChevronRight className="w-4 h-4 text-[#94a3b8] group-hover:translate-x-1 group-hover:text-[#0f4c81] transition-all flex-shrink-0 ml-3" />
                </div>
              ))}
            </div>
          </div>

          {/* Support channels */}
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { icon: MessageSquare, titulo: "Chat ao vivo", desc: "Seg-Sex, 9h-18h" },
              { icon: Mail, titulo: "E-mail", desc: "suporte@finflow.com.br" },
              { icon: Video, titulo: "Vídeos tutoriais", desc: "Aprenda no seu ritmo" },
            ].map((c, i) => (
              <div key={i} className="bg-gradient-to-br from-[#0a2d4d] to-[#0f4c81] rounded-2xl p-6 text-white">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-3">
                  <c.icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-semibold mb-1">{c.titulo}</h3>
                <p className="text-xs text-[#bfdbfe]">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

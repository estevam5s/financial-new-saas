import { PageHero } from "@/components/landing/page-hero";
import { ArrowRight, CalendarClock } from "lucide-react";

const posts = [
  { titulo: "Como automatizar conciliação bancária em 5 passos", categoria: "Produto", data: "15 Jan 2026", excerpt: "Aprenda a configurar importação de extratos e conciliação automática para eliminar trabalho manual.", tempo: "6 min" },
  { titulo: "DRE: o guia completo para empresas modernas", categoria: "Educação", data: "12 Jan 2026", excerpt: "Entenda como estruturar e interpretar o Demonstrativo de Resultado do Exercício na prática.", tempo: "12 min" },
  { titulo: "5 indicadores financeiros que todo CFO deve acompanhar", categoria: "Gestão", data: "08 Jan 2026", excerpt: "Os KPIs essenciais para tomar decisões estratégicas com confiança e velocidade.", tempo: "8 min" },
  { titulo: "Como reduzir inadimplência com cobrança via PIX", categoria: "Produto", data: "04 Jan 2026", excerpt: "Estratégias para automatizar cobranças e melhorar sua taxa de recebimento.", tempo: "5 min" },
  { titulo: "Previsão de fluxo de caixa com Inteligência Artificial", categoria: "Tecnologia", data: "28 Dez 2025", excerpt: "Como modelos preditivos podem antecipar cenários de caixa com 94% de precisão.", tempo: "10 min" },
  { titulo: "Multiempresa: centralize finanças de grupos corporativos", categoria: "Produto", data: "20 Dez 2025", excerpt: "Gerencie múltiplas empresas em uma única plataforma com visão consolidada.", tempo: "7 min" },
];

export default function BlogPage() {
  return (
    <>
      <PageHero
        badge="Blog"
        title="Insights para"
        highlight="líderes financeiros"
        description="Conteúdo prático sobre gestão financeira, tecnologia e boas práticas para empresas modernas."
      />

      <section className="px-6 md:px-12 lg:px-16 pb-24">
        <div className="container-max">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {posts.map((post, i) => (
              <article key={i} className="group bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden card-glow-hover cursor-pointer">
                <div className="aspect-video bg-gradient-to-br from-[#0a2d4d] to-[#1a6fb0] relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/15 backdrop-blur text-white text-xs font-medium">{post.categoria}</span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 text-xs text-[#64748b] mb-2">
                    <span className="flex items-center gap-1"><CalendarClock className="w-3 h-3" /> {post.data}</span>
                    <span>{post.tempo} de leitura</span>
                  </div>
                  <h3 className="text-base font-semibold text-[#0a2d4d] mb-2 group-hover:text-[#0f4c81] transition-colors">{post.titulo}</h3>
                  <p className="text-sm text-[#64748b] leading-relaxed mb-3">{post.excerpt}</p>
                  <span className="text-xs font-semibold text-[#0f4c81] flex items-center gap-1 group-hover:gap-2 transition-all">
                    Ler artigo <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

import { useAnimeScrollReveal } from "@/hooks/use-anime-scroll";
import {
  Wallet, FileClock, FileCheck2, Landmark, QrCode, Barcode,
  FileBarChart, Bot, Gauge, LayoutDashboard, Building2, Boxes,
  Target, TrendingUp, Code2, FileDown,
} from "lucide-react";

const features = [
  { icon: Wallet, title: "Fluxo de Caixa", description: "Acompanhe entradas e saídas em tempo real com projeções inteligentes." },
  { icon: FileClock, title: "Contas a Pagar", description: "Gerencie vencimentos, aprovações e pagamentos centralizados." },
  { icon: FileCheck2, title: "Contas a Receber", description: "Automatize cobranças e acompanhe recebimentos por canal." },
  { icon: Landmark, title: "Conciliação Bancária", description: "Importação de extratos e conciliação automática inteligente." },
  { icon: QrCode, title: "Cobrança via PIX", description: "Emita cobranças PIX instantâneas com QR Code dinâmico." },
  { icon: Barcode, title: "Emissão de Boletos", description: "Gere boletos bancários com integração direta aos bancos." },
  { icon: FileBarChart, title: "Relatórios Financeiros", description: "DRE, demonstrativos e indicadores personalizáveis." },
  { icon: Bot, title: "Inteligência Artificial", description: "Análises preditivas e recomendações automatizadas." },
  { icon: Gauge, title: "Indicadores", description: "KPIs financeiros com metas e acompanhamento em tempo real." },
  { icon: LayoutDashboard, title: "Dashboard Executivo", description: "Visão consolidada para a alta administração da empresa." },
  { icon: Building2, title: "Multiempresa", description: "Gerencie múltiplas empresas em uma única conta." },
  { icon: Boxes, title: "Centros de Custo", description: "Organize despesas e receitas por áreas e projetos." },
  { icon: Target, title: "Orçamentos", description: "Crie orçamentos e acompanhe desvios em tempo real." },
  { icon: TrendingUp, title: "Previsões Financeiras", description: "Antecipe cenários de caixa com modelos preditivos." },
  { icon: Code2, title: "API & Webhooks", description: "Integre seus sistemas via API REST e webhooks." },
  { icon: FileDown, title: "Exportações", description: "Exporte relatórios em PDF e Excel com um clique." },
];

export function Features() {
  const ref = useAnimeScrollReveal<HTMLDivElement>({ staggerDelay: 40 });

  return (
    <section className="section-padding bg-white">
      <div ref={ref} className="container-max">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <span data-reveal className="inline-block px-3 py-1 rounded-full bg-[#dbeafe] text-[#0f4c81] text-xs font-semibold mb-4">
            RECURSOS
          </span>
          <h2 data-reveal className="text-3xl md:text-4xl font-bold text-[#0a2d4d] mb-4 tracking-tight">
            Tudo que sua empresa precisa para gerir finanças
          </h2>
          <p data-reveal className="text-lg text-[#64748b]">
            Uma suíte completa de recursos financeiros corporativos, integrados e automatizados.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, i) => (
            <div
              key={i}
              data-reveal
              className="group bg-[#f8fafc] rounded-2xl p-5 border border-[#e2e8f0] card-glow-hover"
            >
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center mb-3 shadow-sm group-hover:scale-110 transition-transform">
                <feature.icon className="w-5 h-5 text-[#0f4c81]" />
              </div>
              <h3 className="text-sm font-semibold text-[#0a2d4d] mb-1.5">{feature.title}</h3>
              <p className="text-xs text-[#64748b] leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

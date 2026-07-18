"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useAnimeScrollReveal } from "@/hooks/use-anime-scroll";

const faqs = [
  {
    q: "Como funciona a integração bancária?",
    a: "Conectamos sua conta via Open Finance e importação de extratos. A conciliação acontece automaticamente, sem necessidade de lançamentos manuais.",
  },
  {
    q: "A plataforma suporta múltiplas empresas?",
    a: "Sim. Gerencie quantas empresas precisar em uma única conta, com isolamento total de dados, permissões e relatórios consolidados.",
  },
  {
    q: "É possível emitir boletos e cobranças PIX?",
    a: "Sim. Emita boletos bancários e cobranças PIX com QR Code dinâmico diretamente da plataforma, com acompanhamento de pagamentos em tempo real.",
  },
  {
    q: "Como a Inteligência Artificial é aplicada?",
    a: "Nossa IA analisa padrões de fluxo de caixa, prevê cenários, categoriza lançamentos automaticamente e gera recomendações para otimizar sua gestão.",
  },
  {
    q: "Os dados estão seguros?",
    a: "Sim. Usamos criptografia em trânsito e em repouso, auditoria completa, controle de permissões granular e conformidade com a LGPD.",
  },
  {
    q: "Existe API para integração com meu ERP?",
    a: "Sim. Oferecemos API REST completa e webhooks para integrar com ERPs, sistemas de vendas e qualquer ferramenta da sua stack.",
  },
  {
    q: "Posso exportar relatórios?",
    a: "Todos os relatórios e demonstrativos podem ser exportados em PDF e Excel, com modelos personalizáveis para sua rotina contábil.",
  },
];

export function FAQ() {
  const ref = useAnimeScrollReveal<HTMLDivElement>();

  return (
    <section className="section-padding bg-white">
      <div ref={ref} className="container-max">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <span data-reveal className="inline-block px-3 py-1 rounded-full bg-[#dbeafe] text-[#0f4c81] text-xs font-semibold mb-4">
            PERGUNTAS FREQUENTES
          </span>
          <h2 data-reveal className="text-3xl md:text-4xl font-bold text-[#0a2d4d] mb-4 tracking-tight">
            Tudo que você precisa saber
          </h2>
          <p data-reveal className="text-lg text-[#64748b]">
            Ainda com dúvidas? Fale com nosso time.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                data-reveal
                value={`item-${i}`}
                className="bg-[#f8fafc] rounded-xl border border-[#e2e8f0] px-5 data-[state=open]:bg-white data-[state=open]:shadow-md transition-all"
              >
                <AccordionTrigger className="text-left text-sm md:text-base font-semibold text-[#0a2d4d] hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-[#64748b] leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

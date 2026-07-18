import { PageHero } from "@/components/landing/page-hero";
import { Button } from "@/components/ui/button";
import { MapPin, Briefcase, ArrowRight } from "lucide-react";

const vagas = [
  { titulo: "Engenheiro de Software Sênior", area: "Engenharia", local: "Remoto", tipo: "CLT" },
  { titulo: "Product Designer", area: "Produto", local: "São Paulo / Remoto", tipo: "CLT" },
  { titulo: "Analista Financeiro Sênior", area: "Financeiro", local: "São Paulo", tipo: "CLT" },
  { titulo: "Gerente de Produto", area: "Produto", local: "Remoto", tipo: "CLT" },
  { titulo: "Engenheiro de Dados", area: "Dados", local: "Remoto", tipo: "CLT" },
  { titulo: "Customer Success Manager", area: "Atendimento", local: "São Paulo / Remoto", tipo: "CLT" },
  { titulo: "Analista de Marketing", area: "Marketing", local: "Remoto", tipo: "CLT" },
  { titulo: "Desenvolvedor Mobile", area: "Engenharia", local: "Remoto", tipo: "CLT" },
];

const beneficios = [
  "Vale refeição R$ 1.200",
  "Vale alimentação R$ 800",
  "Plano de saúde Bradesco",
  "Plano odontológico",
  "Gympass",
  "Day off aniversário",
  "Licença maternidade/paternidade estendida",
  "Stock options",
];

export default function CarreirasPage() {
  return (
    <>
      <PageHero
        badge="Carreiras"
        title="Venha construir o futuro"
        highlight="financeiro do Brasil"
        description="Procuramos pessoas excepcionais para nos ajudar a transformar a gestão financeira de milhares de empresas."
      />

      <section className="px-6 md:px-12 lg:px-16 pb-24">
        <div className="container-max">
          {/* Benefits */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3 mb-12">
            {beneficios.map((b, i) => (
              <div key={i} className="bg-[#f8fafc] rounded-xl p-4 border border-[#e2e8f0] text-sm text-[#475569] flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0f4c81]" />
                {b}
              </div>
            ))}
          </div>

          {/* Open positions */}
          <h2 className="text-2xl font-bold text-[#0a2d4d] mb-6">Vagas abertas</h2>
          <div className="space-y-3">
            {vagas.map((v, i) => (
              <div key={i} className="group bg-white rounded-2xl p-5 border border-[#e2e8f0] card-glow-hover flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-semibold text-[#0a2d4d] mb-1">{v.titulo}</h3>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748b]">
                    <span className="px-2 py-0.5 rounded bg-[#dbeafe] text-[#0f4c81] font-medium">{v.area}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {v.local}</span>
                    <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" /> {v.tipo}</span>
                  </div>
                </div>
                <Button variant="outline" className="rounded-xl border-[#0f4c81]/20 text-[#0f4c81] hover:bg-[#f0f7ff] group-hover:bg-[#0f4c81] group-hover:text-white transition-all">
                  Aplicar
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

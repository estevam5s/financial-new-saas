"use client";

import { useAnimeScrollReveal } from "@/hooks/use-anime-scroll";
import { useCountUp } from "@/hooks/use-count-up";

const stats = [
  { target: 12000, suffix: "+", label: "Empresas utilizando", decimals: 0 },
  { target: 4.8, suffix: "M", label: "Transações processadas", decimals: 1 },
  { target: 72, suffix: "%", label: "Economia de tempo", decimals: 0 },
  { target: 98, suffix: "%", label: "Taxa de satisfação", decimals: 0 },
  { target: 87, suffix: "%", label: "Redução de erros", decimals: 0 },
];

export function Statistics() {
  const ref = useAnimeScrollReveal<HTMLDivElement>();

  return (
    <section className="section-padding bg-[#0a2d4d] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-15 blur-3xl"
        style={{ background: "radial-gradient(circle, #1a6fb0 0%, transparent 70%)" }} />

      <div ref={ref} className="container-max relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 data-reveal className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
            Números que comprovam a confiabilidade
          </h2>
          <p data-reveal className="text-lg text-[#94a3b8]">
            Empresas brasileiras confiam na nossa plataforma para gerir suas finanças com segurança.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {stats.map((stat, i) => (
            <StatCard key={i} {...stat} delay={i * 120} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({ target, suffix, label, decimals, delay }: { target: number; suffix: string; label: string; decimals: number; delay: number }) {
  const { ref, formatted } = useCountUp(target, { duration: 2000, decimals });

  return (
    <div className="text-center" style={{ transitionDelay: `${delay}ms` }}>
      <div className="text-3xl md:text-4xl font-bold text-white mb-1">
        <span ref={ref}>{formatted}</span>
        <span className="text-[#60a5fa]">{suffix}</span>
      </div>
      <div className="text-xs md:text-sm text-[#94a3b8]">{label}</div>
    </div>
  );
}

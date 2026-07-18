"use client";

import { useAnimeScrollReveal } from "@/hooks/use-anime-scroll";

const logos = [
  "Nimbus", "Vortex", "Quantia", "Cortex", "Aurora",
  "Helix", "Vertex", "Lumen", "Caldera", "Strata",
];

export function LogoCloud() {
  const ref = useAnimeScrollReveal<HTMLDivElement>({ staggerDelay: 50 });

  return (
    <section className="py-16 px-6 md:px-12 lg:px-16 border-y border-[#e2e8f0] bg-[#f8fafc]">
      <div ref={ref} className="container-max">
        <p data-reveal className="text-center text-sm font-medium text-[#64748b] mb-8 tracking-wide uppercase">
          Empresas que confiam na nossa plataforma
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-16">
          {logos.map((logo) => (
            <div
              key={logo}
              data-reveal
              className="text-xl md:text-2xl font-bold text-[#94a3b8] tracking-tight hover:text-[#0f4c81] transition-colors duration-300 cursor-default"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";

interface PageHeroProps {
  badge?: string;
  title: string;
  highlight?: string;
  description: string;
}

export function PageHero({ badge, title, highlight, description }: PageHeroProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  return (
    <section className="relative pt-32 pb-16 px-6 md:px-12 lg:px-16 overflow-hidden bg-gradient-to-b from-[#f0f7ff] to-white">
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #1a6fb0 0%, transparent 70%)" }} />
      <div ref={ref} className={`container-max relative z-10 text-center max-w-3xl mx-auto reveal ${isVisible ? "revealed" : ""}`}>
        {badge && (
          <span className="inline-block px-3 py-1 rounded-full bg-[#dbeafe] text-[#0f4c81] text-xs font-semibold mb-4 uppercase tracking-wide">
            {badge}
          </span>
        )}
        <h1 className="text-4xl md:text-5xl font-bold text-[#0a2d4d] mb-4 tracking-tight leading-[1.1]">
          {title} {highlight && <span className="text-gradient">{highlight}</span>}
        </h1>
        <p className="text-lg text-[#64748b] leading-relaxed">{description}</p>
      </div>
    </section>
  );
}

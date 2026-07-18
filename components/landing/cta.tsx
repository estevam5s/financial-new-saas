"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useAnimeScrollReveal } from "@/hooks/use-anime-scroll";
import { ArrowRight, ShieldCheck, Zap } from "lucide-react";

export function CTA() {
  const ref = useAnimeScrollReveal<HTMLDivElement>();

  return (
    <section className="section-padding bg-white">
      <div ref={ref} className="container-max">
        <div data-reveal className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#0a2d4d] via-[#0f4c81] to-[#1a6fb0] px-6 py-16 md:px-16 md:py-20 text-center">
          {/* decorative orbs */}
          <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full opacity-30 blur-3xl"
            style={{ background: "radial-gradient(circle, #60a5fa 0%, transparent 70%)" }} />
          <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full opacity-20 blur-3xl"
            style={{ background: "radial-gradient(circle, #ffffff 0%, transparent 70%)" }} />
          <div className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage: `linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)`,
              backgroundSize: "60px 60px",
            }} />

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight leading-tight">
              Transforme sua gestão financeira hoje
            </h2>
            <p className="text-lg text-[#bfdbfe] mb-8">
              Comece gratuitamente. Sem cartão de crédito. Configuração em minutos.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/dashboard">
                <Button
                  size="lg"
                  className="bg-white text-[#0f4c81] hover:bg-[#f0f7ff] px-8 h-13 py-3.5 text-base font-semibold rounded-xl shadow-lg"
                >
                  Começar gratuitamente
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/contato">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-white/30 text-white hover:bg-white/10 px-8 h-13 py-3.5 text-base font-medium rounded-xl"
                >
                  Agendar demonstração
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-sm text-[#bfdbfe]">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                Segurança bancária
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4" />
                Configuração em minutos
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                Conformidade LGPD
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { animate, createTimeline, stagger } from "animejs";
import { Sparkles, TrendingUp, Wallet, ShieldCheck, ArrowUpRight } from "lucide-react";

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const content = contentRef.current;
    const frame = frameRef.current;
    const bg = bgRef.current;
    const svg = svgRef.current;
    if (!content || !frame) return;

    // Page-load entrance timeline
    const tl = createTimeline({
      defaults: { ease: "out(3)", duration: 800 },
    });

    tl.add(content.querySelector("[data-hero-badge]")!, {
      opacity: [0, 1],
      translateY: [20, 0],
      scale: [0.9, 1],
    })
      .add(content.querySelector("[data-hero-title]")!, {
        opacity: [0, 1],
        translateY: [40, 0],
      }, "-=500")
      .add(content.querySelector("[data-hero-subtitle]")!, {
        opacity: [0, 1],
        translateY: [30, 0],
      }, "-=600")
      .add(content.querySelectorAll("[data-hero-cta]"), {
        opacity: [0, 1],
        translateY: [20, 0],
        scale: [0.95, 1],
        delay: stagger(120),
      }, "-=500")
      .add(content.querySelector("[data-hero-trust]")!, {
        opacity: [0, 1],
        translateY: [15, 0],
      }, "-=400")
      .add(frame, {
        opacity: [0, 1],
        translateY: [60, 0],
        scale: [0.97, 1],
        duration: 1000,
      }, "-=600");

    // Scroll parallax using requestAnimationFrame
    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        if (bg) {
          bg.style.transform = `translateY(${scrollY * 0.08}px) scale(1.1)`;
        }
        if (svg) {
          svg.style.transform = `translateY(${scrollY * -0.04}px)`;
        }
        const frameRect = frame.getBoundingClientRect();
        const frameProgress = 1 - Math.max(0, Math.min(1, frameRect.top / window.innerHeight));
        const rotate = frameProgress * 4 - 2;
        frame.style.transform = `perspective(1200px) rotateX(${rotate}deg)`;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section ref={sectionRef} className="min-h-screen bg-[#f7f9fc] text-[#1e293b] relative overflow-hidden flex flex-col items-center">
      {/* Background photo overlay */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 bg-cover bg-center opacity-50 will-change-transform"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1597200381847-30ec200eeb9a?q=80&w=1074&auto=format&fit=crop')",
        }}
      />

      {/* SVG decorative bars */}
      <svg
        ref={svgRef}
        width="358"
        height="483"
        viewBox="0 0 358 483"
        className="absolute top-0 z-[1] left-0 pointer-events-none will-change-transform"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <g filter="url(#filter0_f_0_1)">
          <rect x="-86.9961" y="-33.114" width="72" height="541" rx="36" transform="rotate(-30.8182 -86.9961 -33.114)" fill="url(#paint0_linear_0_1)" />
        </g>
        <g filter="url(#filter1_f_0_1)">
          <rect x="-17" y="-135.113" width="50.0937" height="541" rx="25.0469" transform="rotate(-30.8182 -17 -135.113)" fill="url(#paint1_linear_0_1)" />
        </g>
        <defs>
          <filter id="filter0_f_0_1" x="-137.641" y="-120.646" width="440.285" height="602.787" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="32" result="effect1_foregroundBlur_0_1" />
          </filter>
          <filter id="filter1_f_0_1" x="-71.707" y="-215.486" width="429.598" height="599.69" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="32" result="effect1_foregroundBlur_0_1" />
          </filter>
          <linearGradient id="paint0_linear_0_1" x1="-50.9961" y1="-33.114" x2="-50.9961" y2="507.886" gradientUnits="userSpaceOnUse">
            <stop stopColor="#91bbfb" />
            <stop offset="1" stopColor="#E6F1FF" />
          </linearGradient>
          <linearGradient id="paint1_linear_0_1" x1="8.04686" y1="-135.113" x2="8.04686" y2="405.887" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8dbafd" />
            <stop offset="1" stopColor="#c1d9f8" />
          </linearGradient>
        </defs>
      </svg>

      {/* Soft background gradient */}
      <div className="absolute top-0 left-0 w-full h-[600px] z-[1] bg-gradient-to-b from-blue-50 via-blue-100 to-transparent opacity-100 pointer-events-none" />

      {/* Hero content */}
      <div ref={contentRef} className="relative z-10 text-center pt-32 pb-16 px-4 flex flex-col gap-6 max-w-6xl mx-auto">
        <div data-hero-badge className="bg-white w-fit mx-auto text-black px-1.5 py-1 rounded-full inline-flex items-center gap-2 shadow-lg shadow-blue-500/20 border-2 border-white opacity-0">
          <span className="bg-gradient-to-br from-blue-500 to-blue-200 text-white px-2 py-0.5 rounded-full text-xs font-medium uppercase tracking-widest">
            Novo
          </span>
          <span className="text-sm font-medium">Inteligência Artificial para finanças</span>
        </div>

        <h1 data-hero-title className="text-5xl sm:text-6xl md:text-7xl font-medium tracking-tight text-neutral-900 leading-[1.05] opacity-0">
          Gestão financeira <br /> sem complicações.
        </h1>

        <p data-hero-subtitle className="text-xl md:text-2xl text-neutral-500 font-medium max-w-3xl mx-auto leading-relaxed px-4 opacity-0">
          Centralize fluxo de caixa, contas, conciliação bancária e indicadores em tempo real. Automatize processos e tome decisões com confiança.
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <Link data-hero-cta href="/dashboard" className="opacity-0">
            <button className="px-6 bg-gradient-to-br from-blue-500 via-blue-400 to-blue-200 text-white text-lg rounded-lg shadow-sm transition py-3 border border-blue-300 hover:shadow-md hover:-translate-y-0.5">
              Começar gratuitamente
            </button>
          </Link>
          <Link data-hero-cta href="/precos" className="opacity-0">
            <button className="px-6 bg-gradient-to-br from-neutral-50 via-neutral-100 to-neutral-300 text-black text-lg rounded-lg shadow-sm transition py-3 border border-neutral-300 hover:shadow-md hover:-translate-y-0.5">
              Ver preços
            </button>
          </Link>
        </div>

        <div data-hero-trust className="flex items-center justify-center gap-6 pt-2 text-sm text-neutral-500 opacity-0">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-green-600" /> Segurança bancária
          </span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-blue-500" /> Sem cartão de crédito
          </span>
        </div>
      </div>

      {/* Dashboard UI frame */}
      <div ref={frameRef} className="w-full max-w-7xl mx-auto rounded-xl relative mt-4 px-4 pb-12 opacity-0 will-change-transform">
        <div className="rounded-2xl bg-white/50 backdrop-blur-lg p-4 shadow-xl">
          <HeroDashboardFrame />
        </div>
      </div>
    </section>
  );
}

function HeroDashboardFrame() {
  return (
    <div className="rounded-2xl bg-white shadow-2xl overflow-hidden border border-neutral-200">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-200 bg-neutral-50">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 mx-4 px-3 py-1 rounded-md bg-white border border-neutral-200 text-xs text-neutral-400 text-center">
          app.finflow.com.br/dashboard
        </div>
      </div>

      <div className="flex">
        <div className="hidden md:flex w-16 lg:w-48 flex-col bg-[#0a2d4d] text-white p-3 min-h-[400px]">
          <div className="flex items-center gap-2 mb-6 px-1">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
              <Wallet className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-bold hidden lg:block">FinFlow</span>
          </div>
          <div className="space-y-1">
            {["Dashboard", "Fluxo", "Contas", "Relatórios", "IA"].map((item, i) => (
              <div key={i} className={`px-2 py-2 rounded-lg text-xs ${i === 0 ? "bg-blue-600 text-white" : "text-white/60 hidden lg:block"}`}>
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 p-4 md:p-6 bg-[#f8fafc]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
            {[
              { label: "Saldo", value: "R$ 847K", icon: Wallet, color: "from-blue-500 to-blue-700" },
              { label: "Receitas", value: "R$ 1.2M", icon: TrendingUp, color: "from-green-500 to-green-700" },
              { label: "Despesas", value: "R$ 412K", icon: ArrowUpRight, color: "from-amber-500 to-amber-700" },
              { label: "Resultado", value: "R$ 834K", icon: Sparkles, color: "from-blue-400 to-blue-600" },
            ].map((kpi, i) => (
              <div key={i} className="bg-white rounded-xl p-3 border border-neutral-200">
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${kpi.color} flex items-center justify-center mb-2`}>
                  <kpi.icon className="w-4 h-4 text-white" />
                </div>
                <div className="text-[10px] text-neutral-500">{kpi.label}</div>
                <div className="text-sm font-bold text-neutral-900">{kpi.value}</div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-3">
            <div className="lg:col-span-2 bg-white rounded-xl p-4 border border-neutral-200">
              <div className="flex items-center justify-between mb-3">
                <div className="text-xs font-semibold text-neutral-900">Fluxo de Caixa</div>
                <div className="text-[10px] text-green-600 font-medium">+18.4%</div>
              </div>
              <MiniAreaChart />
            </div>
            <div className="bg-white rounded-xl p-4 border border-neutral-200">
              <div className="text-xs font-semibold text-neutral-900 mb-3">DRE Resumido</div>
              <div className="space-y-2.5">
                {[
                  { label: "Receita", pct: 100, color: "#059669" },
                  { label: "Custos", pct: 33, color: "#d97706" },
                  { label: "Lucro", pct: 44, color: "#1a6fb0" },
                ].map((row, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-[10px] mb-1">
                      <span className="text-neutral-500">{row.label}</span>
                      <span className="text-neutral-900 font-medium">{row.pct}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-neutral-100 overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${row.pct}%`, background: row.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MiniAreaChart() {
  return (
    <svg viewBox="0 0 400 120" className="w-full h-24" preserveAspectRatio="none">
      <defs>
        <linearGradient id="heroArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0,90 L50,80 L100,65 L150,70 L200,45 L250,50 L300,30 L350,20 L400,10 L400,120 L0,120 Z" fill="url(#heroArea)" />
      <path d="M0,90 L50,80 L100,65 L150,70 L200,45 L250,50 L300,30 L350,20 L400,10" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {[0, 50, 100, 150, 200, 250, 300, 350, 400].map((x, i) => {
        const ys = [90, 80, 65, 70, 45, 50, 30, 20, 10];
        return <circle key={i} cx={x} cy={ys[i]} r="2" fill="#3b82f6" />;
      })}
    </svg>
  );
}

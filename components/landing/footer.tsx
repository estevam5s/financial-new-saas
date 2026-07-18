"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";
import { Wallet, Twitter, Linkedin, Github, ArrowUp } from "lucide-react";

const columns = [
  {
    title: "Produto",
    links: [
      { label: "Preços", href: "/precos" },
      { label: "Fluxo de Caixa", href: "/fluxo-de-caixa" },
      { label: "Contas a Pagar", href: "/contas-a-pagar" },
      { label: "Contas a Receber", href: "/contas-a-receber" },
      { label: "Conciliação Bancária", href: "/conciliacao-bancaria" },
      { label: "Relatórios", href: "/relatorios" },
      { label: "Inteligência Artificial", href: "/inteligencia-artificial" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Sobre nós", href: "/sobre" },
      { label: "Carreiras", href: "/carreiras" },
      { label: "Blog", href: "/blog" },
      { label: "Imprensa", href: "/imprensa" },
      { label: "Parceiros", href: "/parceiros" },
      { label: "Contato", href: "/contato" },
    ],
  },
  {
    title: "Recursos",
    links: [
      { label: "Documentação", href: "/documentacao" },
      { label: "API Reference", href: "/api-reference" },
      { label: "Webhooks", href: "/webhooks" },
      { label: "Central de ajuda", href: "/ajuda" },
      { label: "Status", href: "/status" },
      { label: "Comunidade", href: "/comunidade" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Termos de uso", href: "/termos" },
      { label: "Privacidade", href: "/privacidade" },
      { label: "LGPD", href: "/lgpd" },
      { label: "Cookies", href: "/cookies" },
      { label: "Segurança", href: "/seguranca" },
      { label: "Compliance", href: "/compliance" },
    ],
  },
];

const socials = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Github, href: "#", label: "GitHub" },
];

export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(footer.querySelectorAll("[data-footer-item]"), {
              opacity: [0, 1],
              translateY: [20, 0],
              duration: 600,
              delay: stagger(80),
              ease: "out(2)",
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer ref={footerRef} className="bg-[#0a2d4d] text-[#94a3b8] relative overflow-hidden">
      {/* Decorative top gradient line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#1a6fb0]/50 to-transparent" />

      <div className="container-max px-6 md:px-12 lg:px-16 pt-16 pb-8">
        {/* Top section: brand + columns */}
        <div className="grid lg:grid-cols-6 gap-10 mb-12">
          {/* Brand */}
          <div data-footer-item className="lg:col-span-2 opacity-0">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1a6fb0] to-[#0f4c81] flex items-center justify-center">
                <Wallet className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">FinFlow</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs mb-5">
              A plataforma de gestão financeira corporativa que centraliza, automatiza e transforma a forma como sua empresa cuida do dinheiro.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#1a6fb0] hover:border-[#1a6fb0] transition-all hover:-translate-y-0.5"
                >
                  <s.icon className="w-4 h-4 text-white/70 group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title} data-footer-item className="opacity-0">
              <h4 className="text-sm font-semibold text-white mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#94a3b8] hover:text-white transition-colors duration-200 hover:translate-x-0.5 inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Dotted divider */}
        <div
          className="mb-8"
          style={{
            borderTop: "1px dashed rgba(255,255,255,0.15)",
          }}
        />

        {/* Bottom bar */}
        <div data-footer-item className="opacity-0 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-xs text-[#64748b]">
            <span>© 2026 FinFlow. Todos os direitos reservados.</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 text-xs text-[#64748b]">
              <span>Feito no Brasil</span>
              <span className="w-1 h-1 rounded-full bg-[#475569]" />
              <span>ISO 27001</span>
              <span className="w-1 h-1 rounded-full bg-[#475569]" />
              <span>LGPD</span>
            </div>

            {/* Scroll to top */}
            <button
              onClick={scrollToTop}
              aria-label="Voltar ao topo"
              className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#1a6fb0] hover:border-[#1a6fb0] transition-all hover:-translate-y-0.5 group"
            >
              <ArrowUp className="w-4 h-4 text-white/70 group-hover:text-white" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

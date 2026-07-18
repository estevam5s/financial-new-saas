"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Wallet, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Recursos", href: "/#recursos" },
  { label: "Solução", href: "/#solucao" },
  { label: "Preços", href: "/precos" },
  { label: "Como funciona", href: "/#como-funciona" },
  { label: "Depoimentos", href: "/#depoimentos" },
  { label: "FAQ", href: "/#faq" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-md border-b border-[#e2e8f0]/60" : "bg-transparent"
      }`}
    >
      <nav className="container-max px-6 md:px-12 lg:px-16 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1a6fb0] to-[#0f4c81] flex items-center justify-center">
            <Wallet className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-[#0a2d4d]">FinFlow</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#475569] hover:text-[#0f4c81] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/dashboard">
            <Button variant="ghost" className="text-sm font-medium text-[#0a2d4d] hover:bg-[#f0f7ff]">
              Entrar
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button className="bg-[#0f4c81] hover:bg-[#0a3d6a] text-white text-sm font-semibold rounded-xl">
              Começar grátis
            </Button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-[#0a2d4d]"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Abrir menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass border-t border-[#e2e8f0]/60">
          <div className="px-6 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-[#475569] hover:text-[#0f4c81] py-2"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex gap-3 pt-2 border-t border-[#e2e8f0]">
              <Link href="/dashboard" className="flex-1">
                <Button variant="outline" className="w-full text-sm">Entrar</Button>
              </Link>
              <Link href="/dashboard" className="flex-1">
                <Button className="w-full bg-[#0f4c81] hover:bg-[#0a3d6a] text-white text-sm">Começar grátis</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

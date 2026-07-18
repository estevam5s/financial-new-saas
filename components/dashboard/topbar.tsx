"use client";

import { useState } from "react";
import { Menu, Search, Bell, Plus, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TopbarProps {
  onMenuClick: () => void;
  title: string;
}

export function DashboardTopbar({ onMenuClick, title }: TopbarProps) {
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 h-16 bg-white/80 backdrop-blur-xl border-b border-[#e2e8f0] flex items-center px-4 md:px-6 gap-3">
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 text-[#0a2d4d]"
        aria-label="Abrir menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      <h1 className="text-base md:text-lg font-semibold text-[#0a2d4d] flex-1">{title}</h1>

      {/* Search */}
      <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl bg-[#f1f5f9] border border-[#e2e8f0] w-64">
        <Search className="w-4 h-4 text-[#94a3b8]" />
        <input
          type="text"
          placeholder="Buscar transações..."
          className="bg-transparent text-sm outline-none flex-1 text-[#334155] placeholder:text-[#94a3b8]"
        />
      </div>

      <Button className="hidden sm:flex bg-[#0f4c81] hover:bg-[#0a3d6a] text-white text-sm font-semibold rounded-xl h-9 px-4">
        <Plus className="w-4 h-4 mr-1" />
        Novo lançamento
      </Button>

      {/* Notifications */}
      <div className="relative">
        <button
          onClick={() => setNotifOpen((v) => !v)}
          className="relative p-2 rounded-xl hover:bg-[#f1f5f9] transition"
          aria-label="Notificações"
        >
          <Bell className="w-5 h-5 text-[#475569]" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#dc2626] ring-2 ring-white" />
        </button>
        {notifOpen && (
          <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-xl border border-[#e2e8f0] p-3 z-50">
            <div className="text-sm font-semibold text-[#0a2d4d] mb-2 px-2">Notificações</div>
            {[
              { t: "Boleto vence em 2 dias", v: "R$ 48.200", c: "#dc2626" },
              { t: "Receita acima da meta", v: "+R$ 280K", c: "#059669" },
              { t: "Conciliação pendente", v: "12 itens", c: "#d97706" },
            ].map((n, i) => (
              <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#f8fafc] cursor-pointer">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: n.c }} />
                <div className="flex-1 text-xs text-[#334155]">{n.t}</div>
                <div className="text-xs font-semibold text-[#0a2d4d]">{n.v}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="hidden md:flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-[#f1f5f9] cursor-pointer">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1a6fb0] to-[#60a5fa] flex items-center justify-center text-xs font-bold text-white">
          MC
        </div>
        <ChevronDown className="w-4 h-4 text-[#94a3b8]" />
      </div>
    </header>
  );
}

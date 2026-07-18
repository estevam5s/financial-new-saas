"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Wallet, LayoutDashboard, ArrowLeftRight, ArrowDownToLine, ArrowUpFromLine,
  Landmark, FileBarChart, Bot, CreditCard, X, ChevronLeft, ChevronDown,
  Search, Settings, LogOut, HelpCircle, Bell, Building2, FolderTree,
  Target, FileDown, Code2, QrCode, Barcode, Building, Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  icon: any;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const navGroups: NavGroup[] = [
  {
    title: "Visão Geral",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { label: "Fluxo de Caixa", href: "/fluxo-de-caixa", icon: ArrowLeftRight },
    ],
  },
  {
    title: "Operacional",
    items: [
      { label: "Contas a Pagar", href: "/contas-a-pagar", icon: ArrowDownToLine },
      { label: "Contas a Receber", href: "/contas-a-receber", icon: ArrowUpFromLine },
      { label: "Conciliação Bancária", href: "/conciliacao-bancaria", icon: Landmark },
    ],
  },
  {
    title: "Análises",
    items: [
      { label: "Relatórios", href: "/relatorios", icon: FileBarChart },
      { label: "Inteligência Artificial", href: "/inteligencia-artificial", icon: Bot },
    ],
  },
  {
    title: "Configurações",
    items: [
      { label: "Planos e Preços", href: "/planos", icon: CreditCard },
    ],
  },
];

const secondaryLinks = [
  { label: "Configurações", href: "#", icon: Settings },
  { label: "Ajuda", href: "/ajuda", icon: HelpCircle },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export function DashboardSidebar({ open, onClose, collapsed, onToggleCollapse }: SidebarProps) {
  const pathname = usePathname();
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    "Visão Geral": true,
    "Operacional": true,
    "Análises": true,
    "Configurações": true,
  });
  const [search, setSearch] = useState("");

  const toggleGroup = (title: string) => {
    setExpandedGroups((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const filterItems = (items: NavItem[]) => {
    if (!search) return items;
    return items.filter((item) => item.label.toLowerCase().includes(search.toLowerCase()));
  };

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden backdrop-blur-sm"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          "fixed lg:sticky top-0 left-0 z-40 h-screen flex-shrink-0 bg-[#0a2d4d] text-white flex flex-col transition-all duration-300 lg:translate-x-0",
          collapsed ? "lg:w-20" : "lg:w-64",
          "w-64",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo header */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-white/10 flex-shrink-0">
          <Link href="/" className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1a6fb0] to-[#0f4c81] flex items-center justify-center flex-shrink-0">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            {!collapsed && (
              <span className="text-xl font-bold whitespace-nowrap">FinFlow</span>
            )}
          </Link>
          <button onClick={onClose} className="lg:hidden text-white/70 hover:text-white p-1" aria-label="Fechar menu">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Company selector */}
        {!collapsed && (
          <div className="px-4 py-3 border-b border-white/10 flex-shrink-0">
            <div className="text-[10px] uppercase tracking-wide text-white/40 mb-1.5 px-1">Empresa ativa</div>
            <button className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1a6fb0] to-[#60a5fa] flex items-center justify-center text-xs font-bold flex-shrink-0">
                N
              </div>
              <div className="flex-1 min-w-0 text-left">
                <div className="text-sm font-medium truncate">Nimbus Tech</div>
                <div className="text-[10px] text-white/50 truncate">CNPJ 12.345.678/0001-90</div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-white/40 group-hover:text-white/70 flex-shrink-0" />
            </button>
          </div>
        )}

        {/* Search */}
        {!collapsed && (
          <div className="px-4 py-3 flex-shrink-0">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
              <Search className="w-3.5 h-3.5 text-white/40 flex-shrink-0" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar..."
                className="bg-transparent text-xs text-white outline-none flex-1 placeholder:text-white/40"
              />
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 px-3 py-2 overflow-y-auto scrollbar-thin">
          {navGroups.map((group) => {
            const filtered = filterItems(group.items);
            if (filtered.length === 0) return null;
            const isExpanded = expandedGroups[group.title];

            return (
              <div key={group.title} className="mb-1">
                {/* Group header */}
                {!collapsed && (
                  <button
                    onClick={() => toggleGroup(group.title)}
                    className="w-full flex items-center justify-between px-3 py-2 text-[10px] uppercase tracking-wide text-white/40 hover:text-white/60 transition"
                  >
                    <span>{group.title}</span>
                    <ChevronDown className={cn("w-3 h-3 transition-transform", isExpanded ? "" : "-rotate-90")} />
                  </button>
                )}

                {/* Group items */}
                <div className={cn("space-y-0.5", !isExpanded && !collapsed ? "hidden" : "")}>
                  {filtered.map((item) => {
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={onClose}
                        title={collapsed ? item.label : undefined}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all relative group",
                          collapsed && "lg:justify-center lg:px-0",
                          active
                            ? "bg-gradient-to-r from-[#1a6fb0] to-[#0f4c81] text-white shadow-lg shadow-[#0f4c81]/30"
                            : "text-white/60 hover:bg-white/5 hover:text-white"
                        )}
                      >
                        <item.icon className="w-4 h-4 flex-shrink-0" />
                        {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
                        {active && !collapsed && (
                          <span className="absolute right-2 w-1.5 h-1.5 rounded-full bg-white" />
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Secondary links */}
        <div className="px-3 py-2 border-t border-white/10 flex-shrink-0">
          {secondaryLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={onClose}
              title={collapsed ? link.label : undefined}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-white/50 hover:bg-white/5 hover:text-white transition",
                collapsed && "lg:justify-center lg:px-0"
              )}
            >
              <link.icon className="w-4 h-4 flex-shrink-0" />
              {!collapsed && <span>{link.label}</span>}
            </Link>
          ))}
        </div>

        {/* User */}
        <div className="px-3 py-3 border-t border-white/10 flex-shrink-0">
          <div className={cn("flex items-center gap-3", collapsed && "lg:justify-center")}>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#1a6fb0] to-[#60a5fa] flex items-center justify-center text-sm font-bold flex-shrink-0">
              MC
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">Mariana Costa</div>
                <div className="text-[10px] text-white/50">CFO</div>
              </div>
            )}
            {!collapsed && (
              <button className="p-1.5 rounded-lg text-white/40 hover:bg-white/5 hover:text-white transition" aria-label="Sair">
                <LogOut className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Collapse toggle (desktop only) */}
        <button
          onClick={onToggleCollapse}
          className="hidden lg:flex absolute -right-3 top-20 w-6 h-6 rounded-full bg-[#1a6fb0] text-white items-center justify-center shadow-lg hover:bg-[#0f4c81] transition z-50 border-2 border-[#0a2d4d]"
          aria-label={collapsed ? "Expandir menu" : "Recolher menu"}
        >
          <ChevronLeft className={cn("w-3.5 h-3.5 transition-transform", collapsed && "rotate-180")} />
        </button>
      </aside>
    </>
  );
}

"use client";

import { useState } from "react";
import { PageHero } from "@/components/landing/page-hero";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, MessageSquare, Check } from "lucide-react";

export default function ContatoPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageHero
        badge="Contato"
        title="Fale com"
        highlight="nosso time"
        description="Estamos aqui para ajudar. Escolha o canal mais adequado para você."
      />

      <section className="px-6 md:px-12 lg:px-16 pb-24">
        <div className="container-max grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-[#e2e8f0]">
            <h2 className="text-xl font-bold text-[#0a2d4d] mb-4">Envie sua mensagem</h2>
            {sent ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-14 h-14 rounded-full bg-[#d1fae5] flex items-center justify-center mb-4">
                  <Check className="w-7 h-7 text-[#059669]" />
                </div>
                <h3 className="text-lg font-semibold text-[#0a2d4d] mb-2">Mensagem enviada!</h3>
                <p className="text-sm text-[#64748b]">Nosso time responderá em até 24 horas úteis.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                className="space-y-4"
              >
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-[#475569] mb-1.5 block">Nome</label>
                    <input type="text" required className="w-full px-3 py-2.5 rounded-xl border border-[#e2e8f0] text-sm outline-none focus:border-[#0f4c81] focus:ring-2 focus:ring-[#0f4c81]/10" placeholder="Seu nome" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-[#475569] mb-1.5 block">Empresa</label>
                    <input type="text" className="w-full px-3 py-2.5 rounded-xl border border-[#e2e8f0] text-sm outline-none focus:border-[#0f4c81] focus:ring-2 focus:ring-[#0f4c81]/10" placeholder="Sua empresa" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-[#475569] mb-1.5 block">E-mail</label>
                  <input type="email" required className="w-full px-3 py-2.5 rounded-xl border border-[#e2e8f0] text-sm outline-none focus:border-[#0f4c81] focus:ring-2 focus:ring-[#0f4c81]/10" placeholder="voce@empresa.com" />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#475569] mb-1.5 block">Assunto</label>
                  <select className="w-full px-3 py-2.5 rounded-xl border border-[#e2e8f0] text-sm outline-none focus:border-[#0f4c81] focus:ring-2 focus:ring-[#0f4c81]/10 bg-white">
                    <option>Suporte técnico</option>
                    <option>Vendas</option>
                    <option>Parcerias</option>
                    <option>Imprensa</option>
                    <option>Outro</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-[#475569] mb-1.5 block">Mensagem</label>
                  <textarea required rows={4} className="w-full px-3 py-2.5 rounded-xl border border-[#e2e8f0] text-sm outline-none focus:border-[#0f4c81] focus:ring-2 focus:ring-[#0f4c81]/10 resize-none" placeholder="Como podemos ajudar?" />
                </div>
                <Button type="submit" className="w-full bg-[#0f4c81] hover:bg-[#0a3d6a] text-white rounded-xl h-11">
                  Enviar mensagem
                </Button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-[#0a2d4d] to-[#0f4c81] rounded-2xl p-6 text-white">
              <h2 className="text-xl font-bold mb-4">Canais diretos</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center"><Mail className="w-5 h-5" /></div>
                  <div>
                    <div className="text-sm font-semibold">E-mail</div>
                    <div className="text-xs text-[#bfdbfe]">contato@finflow.com.br</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center"><Phone className="w-5 h-5" /></div>
                  <div>
                    <div className="text-sm font-semibold">Telefone</div>
                    <div className="text-xs text-[#bfdbfe]">+55 11 4000-0000</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center"><MessageSquare className="w-5 h-5" /></div>
                  <div>
                    <div className="text-sm font-semibold">Chat</div>
                    <div className="text-xs text-[#bfdbfe]">Seg-Sex, 9h às 18h</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center"><MapPin className="w-5 h-5" /></div>
                  <div>
                    <div className="text-sm font-semibold">Escritório</div>
                    <div className="text-xs text-[#bfdbfe]">Av. Paulista, 1000 — São Paulo, SP</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

'use client';
import type { Factor, Session, User } from '@supabase/supabase-js';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { faltaCodigo } from '@/componentes/duas-etapas';
import { sb } from '@/lib/sb';

/** usuario só existe depois do login completo; fatores vem preenchido quando falta o código do aplicativo. */
type Estado = { usuario: User | null; pronto: boolean; fatores: Factor[] | null };
const VAZIO: Estado = { usuario: null, pronto: false, fatores: null };
const Ctx = createContext<Estado>(VAZIO);
export const useSessao = () => useContext(Ctx);
const de = (s: Session | null, u: User | null = s?.user ?? null): Estado => faltaCodigo(s, u) ? { usuario: null, pronto: true, fatores: (u!.factors ?? []).filter((f) => f.factor_type === 'totp' && f.status === 'verified') } : { usuario: u, pronto: true, fatores: null };
export function Sessao({ children }: { children: ReactNode }) {
  const [e, setE] = useState<Estado>(VAZIO);
  useEffect(() => {
    const poe = (n: Estado) => setE((a) => (a.pronto && a.usuario?.id === n.usuario?.id && !a.fatores === !n.fatores ? a : n));
    // a sessão guardada pode ser de antes de o código ser ligado em outro aparelho: pergunta ao servidor
    sb.auth.getSession().then(async ({ data }) => { poe(de(data.session)); if (!data.session) return; const { data: d } = await sb.auth.getUser(); if (d.user) { const { data: agora } = await sb.auth.getSession(); if (agora.session) poe(de(agora.session, d.user)); } });
    const { data } = sb.auth.onAuthStateChange((_, s) => poe(de(s)));
    return () => data.subscription.unsubscribe();
  }, []);
  return <Ctx.Provider value={e}>{children}</Ctx.Provider>;
}

/* eslint-disable @next/next/no-img-element */
import { Mail } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Marca } from '@/componentes/marca';
import { EMAIL, PRODUTO } from '@/lib/produto';
import { RESUMO } from '@/lib/conteudo';
import { LEGAL_LINKS } from '@/lib/legal-links';

const MENU = [['/recursos', 'Recursos'], ['/seguranca', 'Segurança'], ['/contato', 'Contato']];
export function Site({ children }: { children: ReactNode }) {
  return <div className="site flex min-h-dvh flex-col">
    <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:bg-white focus:px-4 focus:py-2">Ir para o conteúdo</a>
    <header className="border-b border-tinta/10"><div className="caixa flex h-[72px] items-center justify-between gap-4"><Link href="/" aria-label={`${PRODUTO}, início`}><Marca claro /></Link><nav aria-label="Principal" className="flex items-center gap-1 text-[15px] font-medium text-tinta sm:gap-2">{MENU.map(([h, n]) => <Link key={h} href={h} className="hidden min-h-[40px] items-center px-3 hover:text-marca md:flex">{n}</Link>)}<Link href="/login" className="ml-2 flex min-h-[42px] items-center rounded-lg bg-tinta px-5 text-white hover:bg-marca">Entrar</Link></nav></div>
      <nav aria-label="Páginas" className="caixa flex gap-5 pb-3 text-[15px] font-medium text-tinta md:hidden">{MENU.map(([h, n]) => <Link key={h} href={h} className="py-1.5">{n}</Link>)}</nav></header>
    <main id="conteudo" className="flex-1">{children}</main>
    <footer className="bg-tinta pt-14 text-[15px] text-white/70"><div className="caixa grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_.7fr_1.6fr]"><div className="max-w-[330px] sm:col-span-2 lg:col-span-1"><Marca escuro /><p className="mt-4">{RESUMO}</p><a href={`mailto:${EMAIL}`} className="mt-4 inline-flex items-center gap-2 text-white hover:underline"><Mail className="h-4 w-4" />{EMAIL}</a></div>
      <nav aria-label="Sistema"><p className="font-semibold text-white">Sistema</p><ul className="mt-3 space-y-2.5">{[...MENU, ['/login', 'Entrar']].map(([h, n]) => <li key={h}><Link href={h} className="hover:text-white">{n}</Link></li>)}</ul></nav>
      <nav aria-label="Documentos"><p className="font-semibold text-white">Documentos</p><ul className="mt-3 gap-x-8 space-y-2.5 lg:columns-2">{LEGAL_LINKS.map(([h, n]) => <li key={h}><Link href={h} className="hover:text-white">{n}</Link></li>)}</ul></nav></div>
      <div className="border-t border-white/15"><p className="caixa py-5 text-[14px]">© {new Date().getFullYear()} {PRODUTO}. Feito por <a href="https://www.estevamsouza.com.br" className="hover:text-white">Estevam Souza</a>.</p></div></footer>
  </div>;
}
export const Topo = ({ titulo, children }: { titulo: string; children?: ReactNode }) => <div className="bg-papel"><div className="caixa py-16 sm:py-20"><h1 className="max-w-[760px] text-[36px] leading-[1.12] sm:text-[50px]">{titulo}</h1>{children && <p className="mt-5 max-w-[600px] text-[18px]">{children}</p>}</div></div>;
export const Tela = ({ nome, alt, prioridade }: { nome: string; alt: string; prioridade?: boolean }) => <img src={`/telas/${nome}.webp`} alt={alt} width={1440} height={900} loading={prioridade ? 'eager' : 'lazy'} className="h-auto w-full rounded-xl border border-tinta/10" />;

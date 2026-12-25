import type { Metadata } from 'next';
import Link from 'next/link';
import { Tela } from '@/componentes/site';
import { HOME, PERGUNTAS } from '@/lib/conteudo';
export const metadata: Metadata = { alternates: { canonical: '/' } };
export default function Home() {
  return <>
    <section className="overflow-hidden bg-papel"><div className="caixa pt-16 sm:pt-24"><h1 className="max-w-[820px] text-[42px] leading-[1.06] tracking-tight sm:text-[64px]">{HOME.titulo}</h1><div className="mt-6 flex flex-wrap items-end justify-between gap-7"><p className="max-w-[540px] text-[19px]">{HOME.sub}</p><div className="flex flex-wrap gap-3"><Link href="/login" className="inline-flex h-[52px] items-center rounded-lg bg-tinta px-7 text-[16px] font-medium text-white hover:bg-marca">Entrar no painel</Link><Link href="/recursos" className="inline-flex h-[52px] items-center rounded-lg border border-tinta/25 px-6 text-[16px] font-medium text-tinta hover:border-tinta">O que ele faz</Link></div></div><div className="mt-14 h-[230px] overflow-hidden sm:h-[430px] lg:h-[560px]"><Tela nome="inicio" alt={HOME.alt} prioridade /></div></div></section>
    <section className="caixa py-20 sm:py-28"><h2 className="max-w-[620px] text-[30px] leading-[1.2] sm:text-[40px]">{HOME.porque[0]}</h2><p className="mt-5 max-w-[620px]">{HOME.porque[1]}</p>
      <p className="mt-3 text-[15px] opacity-70">As telas desta página usam dados de exemplo.</p>
      <div className="mt-16 space-y-20 sm:space-y-28">{HOME.telas.map((t, i) => <div key={t.tela} className={`grid items-center gap-8 lg:gap-14 ${i % 2 ? 'lg:grid-cols-[1.55fr_1fr]' : 'lg:grid-cols-[1fr_1.55fr]'}`}><div className={i % 2 ? 'lg:order-2' : ''}><h3 className="text-[24px] leading-snug sm:text-[28px]">{t.titulo}</h3><p className="mt-3.5">{t.texto}</p></div><Tela nome={t.tela} alt={t.alt} /></div>)}</div></section>
    <section className="bg-tinta py-20 text-white/75 sm:py-24"><div className="caixa grid gap-10 lg:grid-cols-[1fr_1.4fr]"><h2 className="!text-white text-[30px] leading-[1.2] sm:text-[38px]">{HOME.regras[0]}</h2><dl className="divide-y divide-white/15">{(HOME.regras[1] as [string, string][]).map(([a, b]) => <div key={a} className="grid gap-1 py-5 first:pt-0 sm:grid-cols-[190px_1fr] sm:gap-6"><dt className="font-medium text-white">{a}</dt><dd>{b}</dd></div>)}</dl></div></section>
    <section className="caixa grid gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_1.4fr]"><h2 className="text-[30px] leading-[1.2] sm:text-[38px]">Perguntas</h2><div className="divide-y divide-tinta/15 border-y border-tinta/15">{PERGUNTAS.map(([p, r]) => <details key={p} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[18px] font-medium text-tinta">{p}<span aria-hidden className="text-[24px] leading-none text-marca group-open:rotate-45">+</span></summary><p className="mt-3 max-w-[600px]">{r}</p></details>)}</div></section>
  </>;
}

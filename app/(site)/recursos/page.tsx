import type { Metadata } from 'next';
import { Tela, Topo } from '@/componentes/site';
import { RECURSOS } from '@/lib/conteudo';
export const metadata: Metadata = { title: 'Recursos', description: 'Contas a pagar e a receber, fluxo previsto, conciliação de extrato OFX e CSV, resultado e orçamento.', alternates: { canonical: '/recursos' } };
export default function P() { return <><Topo titulo={RECURSOS.titulo}>{RECURSOS.sub}</Topo><div className="caixa py-16 sm:py-24">{RECURSOS.partes.map((p) => <section key={p.nome} className="grid gap-8 border-t border-tinta/15 py-12 first:border-0 first:pt-0 lg:grid-cols-[260px_1fr] lg:gap-12"><h2 className="text-[26px]">{p.nome}</h2><div><dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">{p.itens.map(([a, b]) => <div key={a}><dt className="font-medium text-tinta">{a}</dt><dd className="mt-1 text-[16px]">{b}</dd></div>)}</dl>{p.tela && <div className="mt-10"><Tela nome={p.tela} alt={p.alt || ''} /></div>}</div></section>)}</div></>; }

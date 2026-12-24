'use client';
import { Plus } from 'lucide-react';
import Link from 'next/link';
import { useMemo } from 'react';
import { useDados } from '@/componentes/dados';
import { Grafico, Partes } from '@/componentes/graficos';
import { Numero, Selo, Titulo } from '@/componentes/pecas';
import { efetivo, porMes, projecao, saldos, soma, sugestoes, type Lanc } from '@/lib/calculos';
import { dia, hoje, nomeMes, reais, somaDias, somaMeses } from '@/lib/formato';

const quando = (d: string, h: string) => { const n = Math.round((Date.parse(d) - Date.parse(h)) / 864e5); return n < 0 ? { t: 'ruim' as const, x: `atrasada há ${-n} ${n === -1 ? 'dia' : 'dias'}` } : n === 0 ? { t: 'meio' as const, x: 'hoje' } : n === 1 ? { t: 'meio' as const, x: 'amanhã' } : { t: 'neutro' as const, x: `em ${n} dias` }; };
export default function Inicio() {
  const { lancs, contas, transf, cats, extrato, empresa, empresas, trocar } = useDados(); const h = hoje(), mes = h.slice(0, 7);
  const c = useMemo(() => {
    const s = saldos(contas, lancs, transf, h), total = soma(contas.filter((x) => x.ativa).map((x) => s[x.id])), proj = projecao(total, lancs, h, 60);
    const abertos = lancs.filter((l) => !l.pago_em).sort((a, b) => a.vencimento.localeCompare(b.vencimento)), ate7 = somaDias(h, 7);
    const gasto: Record<string, number> = {}; lancs.filter((l) => l.tipo === 'despesa' && l.pago_em?.startsWith(mes)).forEach((l) => { const n = cats.find((k) => k.id === l.categoria_id)?.nome || 'Sem categoria'; gasto[n] = soma([gasto[n] || 0, efetivo(l)]); });
    return { total, proj, menor: proj.reduce((a, b) => (b.saldo < a.saldo ? b : a)), meses: porMes(lancs, somaMeses(`${mes}-01`, -5), 6, h), agora: porMes(lancs, h, 1, h)[0], pagar: abertos.filter((l) => l.tipo === 'despesa'), receber: abertos.filter((l) => l.tipo === 'receita'), semana: abertos.filter((l) => l.vencimento <= ate7), gasto: Object.entries(gasto).map(([nome, valor]) => ({ nome, valor })).sort((a, b) => b.valor - a.valor).slice(0, 6), conc: Object.keys(sugestoes(extrato, lancs)).length, soltos: extrato.filter((e) => !e.lancamento_id && !e.ignorado).length };
  }, [lancs, contas, transf, cats, extrato, h, mes]);
  const lista = (l: Lanc[], href: string, vazio: string, nome: string) => <section className="cartao"><div className="mb-1 flex items-center justify-between"><h2 className="text-[17px] font-semibold">{nome}</h2><Link href={href} className="text-sm text-apagado hover:text-texto">Ver todas</Link></div>{l.length ? <ul className="divide-y divide-linha">{l.slice(0, 5).map((x) => { const q = quando(x.vencimento, h); return <li key={x.id} className="flex items-center justify-between gap-3 py-3"><div className="min-w-0"><p className="truncate text-sm font-medium">{x.descricao}</p><p className="mt-0.5 truncate text-xs text-apagado">{[x.pessoa, dia(x.vencimento)].filter(Boolean).join(', ')}</p></div><div className="text-right"><p className="numero text-sm">{reais(Number(x.valor))}</p><Selo tom={q.t}>{q.x}</Selo></div></li>; })}</ul> : <p className="py-10 text-center text-sm text-apagado">{vazio}</p>}</section>;
  const atrasadas = c.semana.filter((l) => l.vencimento < h);
  return <>
    <Titulo sub={empresas.length > 1 ? undefined : empresa.nome} acao={<>{empresas.length > 1 && <select aria-label="Empresa" className="campo !w-auto" value={empresa.id} onChange={(e) => trocar(e.target.value)}>{empresas.map((e) => <option key={e.id} value={e.id}>{e.nome}</option>)}</select>}<Link href="/dashboard/receber?novo" className="bt bt-2"><Plus className="h-4 w-4" />Receber</Link><Link href="/dashboard/pagar?novo" className="bt bt-1"><Plus className="h-4 w-4" />Pagar</Link></>}>Visão geral</Titulo>
    {!contas.length && <div className="cartao mb-4 flex flex-wrap items-center justify-between gap-3"><div><p className="font-semibold">Falta cadastrar uma conta bancária</p><p className="mt-1 text-sm text-apagado">Com o saldo de hoje, o painel calcula quanto vai sobrar.</p></div><Link href="/dashboard/contas" className="bt bt-1">Cadastrar conta</Link></div>}
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Numero nome="Saldo hoje" valor={reais(c.total)} tom={c.total < 0 ? 'ruim' : undefined} nota={`${contas.filter((x) => x.ativa).length} ${contas.length === 1 ? 'conta' : 'contas'}`} href="/dashboard/contas" />
      <Numero nome="Entrou neste mês" valor={reais(c.agora.entrou)} nota={`faltam ${reais(c.agora.vaiEntrar)}`} href="/dashboard/receber" />
      <Numero nome="Saiu neste mês" valor={reais(c.agora.saiu)} nota={`faltam ${reais(c.agora.vaiSair)}`} href="/dashboard/pagar" />
      <Numero nome="Menor saldo em 60 dias" valor={reais(c.menor.saldo)} tom={c.menor.saldo < 0 ? 'ruim' : undefined} nota={`previsto para ${dia(c.menor.dia)}`} href="/dashboard/fluxo" />
    </div>
    {(atrasadas.length > 0 || c.soltos > 0) && <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 rounded-[20px] border border-linha bg-cartao px-5 py-3.5 text-sm">{atrasadas.length > 0 && <p><b className="font-semibold text-ruim">{atrasadas.length}</b> {atrasadas.length === 1 ? 'conta passou' : 'contas passaram'} do vencimento, {reais(soma(atrasadas.map((l) => Number(l.valor))))} no total.</p>}{c.soltos > 0 && <p><Link href="/dashboard/conciliacao" className="underline underline-offset-4">{c.soltos} {c.soltos === 1 ? 'linha' : 'linhas'} do extrato</Link> sem conciliar{c.conc ? `, ${c.conc} com sugestão pronta` : ''}.</p>}</div>}
    <div className="mt-4 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
      <section className="cartao min-w-0"><h2 className="text-[17px] font-semibold">Saldo previsto</h2><p className="mb-2 mt-1 text-sm text-apagado">Próximos 60 dias, com tudo que está lançado.</p><Grafico titulo="Saldo previsto" rotulos={c.proj.map((p) => dia(p.dia).slice(0, 5))} formato={reais} series={[{ nome: 'Saldo', cor: 'rgb(var(--marca))', valores: c.proj.map((p) => p.saldo) }]} /></section>
      <section className="cartao"><h2 className="mb-4 text-[17px] font-semibold">Para onde foi o dinheiro</h2><Partes itens={c.gasto} formato={reais} vazio="Nenhuma despesa paga neste mês." /></section>
    </div>
    <section className="cartao mt-4"><h2 className="mb-1 text-[17px] font-semibold">Entradas e saídas</h2><Grafico tipo="barra" titulo="Entradas e saídas por mês" rotulos={c.meses.map((m) => nomeMes(m.mes))} formato={reais} altura={230} series={[{ nome: 'Entrou', cor: 'rgb(var(--marca))', valores: c.meses.map((m) => m.entrou) }, { nome: 'Saiu', cor: 'rgb(var(--segunda))', valores: c.meses.map((m) => m.saiu) }]} /></section>
    <div className="mt-4 grid gap-4 lg:grid-cols-2">{lista(c.pagar, '/dashboard/pagar', 'Nenhuma conta a pagar.', 'A pagar')}{lista(c.receber, '/dashboard/receber', 'Nenhuma conta a receber.', 'A receber')}</div>
  </>;
}

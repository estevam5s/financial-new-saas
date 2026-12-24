import { somaDias, somaMeses } from './formato.ts';

export type Lanc = { id: string; tipo: 'receita' | 'despesa'; descricao: string; pessoa: string | null; categoria_id: string | null; centro_id: string | null; conta_id: string | null; valor: number; vencimento: string; pago_em: string | null; valor_pago: number | null; documento?: string | null; serie?: string | null; parcela?: string | null; obs?: string | null };
export type Conta = { id: string; nome: string; banco: string | null; tipo: string; saldo_inicial: number; saldo_em: string; ativa: boolean };
export type Transf = { id: string; de_conta: string; para_conta: string; valor: number; data: string };
export type Categoria = { id: string; nome: string; grupo: string };
export type Extrato = { id: string; conta_id: string; data: string; descricao: string; valor: number; chave: string; lancamento_id: string | null; ignorado: boolean };

const cent = (v: number) => Math.round(v * 100);
export const soma = (vs: number[]) => vs.reduce((s, v) => s + cent(v), 0) / 100;
export const efetivo = (l: Lanc) => Number(l.valor_pago ?? l.valor);
export const comSinal = (l: Lanc) => (l.tipo === 'receita' ? efetivo(l) : -efetivo(l));
export const situacao = (l: Lanc, hoje: string) => (l.pago_em ? 'pago' : l.vencimento < hoje ? 'atrasado' : l.vencimento === hoje ? 'hoje' : 'aberto');

/** Saldo de cada conta: o informado no cadastro mais tudo que entrou e saiu dela desde aquele dia. */
export function saldos(contas: Conta[], lancs: Lanc[], transf: Transf[], ate = '9999-12-31'): Record<string, number> {
  return Object.fromEntries(contas.map((c) => [c.id, soma([Number(c.saldo_inicial),
    ...lancs.filter((l) => l.conta_id === c.id && l.pago_em && l.pago_em >= c.saldo_em && l.pago_em <= ate).map(comSinal),
    ...transf.filter((t) => t.data >= c.saldo_em && t.data <= ate).map((t) => (t.para_conta === c.id ? Number(t.valor) : t.de_conta === c.id ? -Number(t.valor) : 0))])]));
}

/** Entradas e saídas por mês: o que já foi pago entra no mês do pagamento; o que falta, no mês do vencimento (atrasados, no mês atual). */
export function porMes(lancs: Lanc[], inicio: string, meses: number, hoje: string) {
  return Array.from({ length: meses }, (_, i) => {
    const mes = somaMeses(`${inicio.slice(0, 7)}-01`, i).slice(0, 7);
    const pagos = lancs.filter((l) => l.pago_em?.startsWith(mes));
    const abertos = lancs.filter((l) => !l.pago_em && (l.vencimento < hoje ? hoje : l.vencimento).startsWith(mes));
    const s = (l: Lanc[], t: string) => soma(l.filter((x) => x.tipo === t).map(efetivo));
    return { mes, entrou: s(pagos, 'receita'), saiu: s(pagos, 'despesa'), vaiEntrar: s(abertos, 'receita'), vaiSair: s(abertos, 'despesa') };
  });
}

/** Saldo previsto dia a dia. O que está atrasado conta como se fosse resolvido hoje. */
export function projecao(saldo: number, lancs: Lanc[], hoje: string, dias: number) {
  const porDia: Record<string, number> = {};
  for (const l of lancs) if (!l.pago_em) { const d = l.vencimento < hoje ? hoje : l.vencimento; porDia[d] = (porDia[d] || 0) + cent(l.tipo === 'receita' ? Number(l.valor) : -Number(l.valor)); }
  let s = cent(saldo);
  return Array.from({ length: dias + 1 }, (_, i) => { const d = somaDias(hoje, i); s += porDia[d] || 0; return { dia: d, saldo: s / 100 }; });
}

export const GRUPOS: [string, string][] = [['receita', 'Receita bruta'], ['deducao', 'Deduções e devoluções'], ['custo', 'Custos'], ['despesa', 'Despesas operacionais'], ['financeiro', 'Resultado financeiro'], ['imposto', 'Impostos sobre o lucro']];
/** Demonstração do resultado do período. `base` escolhe a data: pagamento (caixa) ou vencimento. */
export function resultado(lancs: Lanc[], cats: Categoria[], de: string, ate: string, base: 'pagamento' | 'vencimento') {
  const mapa = new Map(cats.map((c) => [c.id, c]));
  const usa = lancs.filter((l) => { const d = base === 'pagamento' ? l.pago_em : l.vencimento; return !!d && d >= de && d <= ate; });
  const linhas: Record<string, Record<string, number>> = Object.fromEntries(GRUPOS.map(([g]) => [g, {}]));
  for (const l of usa) { const c = l.categoria_id ? mapa.get(l.categoria_id) : undefined; const g = c?.grupo ?? l.tipo, n = c?.nome ?? 'Sem categoria'; linhas[g][n] = (linhas[g][n] || 0) + cent(comSinal(l)); }
  const t = (g: string) => Object.values(linhas[g]).reduce((a, b) => a + b, 0);
  const liquida = t('receita') + t('deducao'), bruto = liquida + t('custo'), oper = bruto + t('despesa'), antes = oper + t('financeiro'), final = antes + t('imposto');
  return { grupos: GRUPOS.map(([id, nome]) => ({ id, nome, total: t(id) / 100, itens: Object.entries(linhas[id]).map(([n, v]) => ({ nome: n, valor: v / 100 })).sort((a, b) => Math.abs(b.valor) - Math.abs(a.valor)) })), liquida: liquida / 100, bruto: bruto / 100, operacional: oper / 100, final: final / 100, quantos: usa.length };
}

const distancia = (a: string, b: string) => Math.abs(Date.parse(`${a}T12:00Z`) - Date.parse(`${b}T12:00Z`)) / 864e5;
/** Para cada linha do extrato, o lançamento de mesmo valor e sentido com a data mais próxima (até 10 dias). Cada lançamento serve uma vez. */
export function sugestoes(ext: Extrato[], lancs: Lanc[]): Record<string, string> {
  const usados = new Set(ext.map((e) => e.lancamento_id).filter(Boolean)), pares: [number, string, string][] = [];
  for (const e of ext) if (!e.lancamento_id && !e.ignorado) for (const l of lancs) {
    if (usados.has(l.id) || (l.tipo === 'receita') !== Number(e.valor) > 0 || cent(efetivo(l)) !== Math.abs(cent(Number(e.valor))) || (l.pago_em && l.conta_id && l.conta_id !== e.conta_id)) continue;
    const d = distancia(e.data, l.pago_em ?? l.vencimento); if (d <= 10) pares.push([d, e.id, l.id]);
  }
  const r: Record<string, string> = {};
  for (const [, e, l] of pares.sort((a, b) => a[0] - b[0])) if (!r[e] && !usados.has(l)) { r[e] = l; usados.add(l); }
  return r;
}

/** Divide em parcelas sem perder centavos: a diferença fica na primeira. */
export function parcelas(total: number, n: number, primeiro: string) {
  const t = cent(total), base = Math.floor(t / n);
  return Array.from({ length: n }, (_, i) => ({ valor: (base + (i === 0 ? t - base * n : 0)) / 100, vencimento: somaMeses(primeiro, i), parcela: `${i + 1}/${n}` }));
}

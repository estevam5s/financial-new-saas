'use client';
import { Download, Printer } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useDados } from '@/componentes/dados';
import { Abas, Titulo } from '@/componentes/pecas';
import { resultado } from '@/lib/calculos';
import { baixar, hoje, nomeMes, pct, reais, somaDias, somaMeses } from '@/lib/formato';

export default function Resultado() {
  const { lancs, cats, empresa } = useDados(); const h = hoje(); const [mes, setMes] = useState(h.slice(0, 7)); const [per, setPer] = useState<'1' | '3' | '12'>('1'); const [base, setBase] = useState<'pagamento' | 'vencimento'>('pagamento');
  const n = Number(per), ini = somaMeses(`${mes}-01`, 1 - n), fim = somaDias(somaMeses(`${mes}-01`, 1), -1);
  const [r, a] = useMemo(() => [resultado(lancs, cats, ini, fim, base), resultado(lancs, cats, somaMeses(ini, -n), somaDias(ini, -1), base)], [lancs, cats, ini, fim, base, n]);
  const G = (id: string, x = r) => x.grupos.find((g) => g.id === id)!;
  type L = { nome: string; v: number; ant: number; forte?: boolean; sub?: boolean };
  const grupo = (id: string): L[] => [{ nome: G(id).nome, v: G(id).total, ant: G(id, a).total }, ...G(id).itens.map((i) => ({ nome: i.nome, v: i.valor, ant: G(id, a).itens.find((x) => x.nome === i.nome)?.valor || 0, sub: true }))];
  const linhas: L[] = [...grupo('receita'), ...grupo('deducao'), { nome: 'Receita líquida', v: r.liquida, ant: a.liquida, forte: true }, ...grupo('custo'), { nome: 'Lucro bruto', v: r.bruto, ant: a.bruto, forte: true }, ...grupo('despesa'), { nome: 'Resultado operacional', v: r.operacional, ant: a.operacional, forte: true }, ...grupo('financeiro'), ...grupo('imposto'), { nome: 'Resultado do período', v: r.final, ant: a.final, forte: true }];
  const rb = G('receita').total, titulo = n === 1 ? nomeMes(mes, true) : `${nomeMes(ini)} a ${nomeMes(mes)}`;
  return <><Titulo sub={`${empresa.nome}, ${titulo}. Relatório gerencial: não substitui a contabilidade.`} acao={<span className="flex gap-2 print:hidden"><button className="bt bt-2" onClick={() => window.print()}><Printer className="h-4 w-4" />Imprimir</button><button className="bt bt-2" onClick={() => baixar(`finflow-resultado-${mes}`, [['Linha', titulo, 'Período anterior'], ...linhas.map((l) => [l.nome, l.v, l.ant])])}><Download className="h-4 w-4" />Baixar</button></span>}>Resultado</Titulo>
    <div className="mb-4 flex flex-wrap gap-2 print:hidden"><input aria-label="Mês final" type="month" value={mes} onChange={(e) => e.target.value && setMes(e.target.value)} className="campo !w-auto" /><Abas atual={per} mudar={setPer} itens={[['1', 'Mês'], ['3', 'Trimestre'], ['12', '12 meses']]} /><Abas atual={base} mudar={setBase} itens={[['pagamento', 'Pela data do pagamento'], ['vencimento', 'Pelo vencimento']]} /></div>
    <section className="cartao overflow-x-auto !p-0"><table className="w-full text-sm"><thead><tr className="border-b border-linha text-xs text-apagado"><th className="px-4 py-3 text-left font-medium">Linha</th><th className="px-4 py-3 text-right font-medium">Valor</th><th className="px-4 py-3 text-right font-medium max-sm:hidden">Da receita</th><th className="px-4 py-3 text-right font-medium max-md:hidden">Período anterior</th></tr></thead><tbody>{linhas.map((l, i) => <tr key={i} className={`border-b border-linha last:border-0 ${l.forte ? 'bg-suave/60 font-semibold' : ''}`}><td className={`px-4 py-2.5 ${l.sub ? 'pl-9 text-apagado' : ''}`}>{l.nome}</td><td className={`numero whitespace-nowrap px-4 py-2.5 text-right ${l.forte && l.v < 0 ? 'text-ruim' : ''}`}>{reais(l.v)}</td><td className="numero px-4 py-2.5 text-right text-apagado max-sm:hidden">{rb > 0 ? pct((l.v / rb) * 100) : ''}</td><td className="numero px-4 py-2.5 text-right text-apagado max-md:hidden">{reais(l.ant)}</td></tr>)}</tbody></table></section>
    {!r.quantos && <p className="mt-4 text-center text-sm text-apagado">Nada {base === 'pagamento' ? 'pago ou recebido' : 'com vencimento'} neste período.</p>}</>;
}

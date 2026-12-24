'use client';
import { Download } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useDados } from '@/componentes/dados';
import { Grafico } from '@/componentes/graficos';
import { Abas, Titulo } from '@/componentes/pecas';
import { porMes, projecao, saldos, soma } from '@/lib/calculos';
import { baixar, dia, hoje, nomeMes, reais, somaDias, somaMeses } from '@/lib/formato';

export default function Fluxo() {
  const { lancs, contas, transf } = useDados(); const h = hoje(); const [dias, setDias] = useState<'30' | '60' | '90' | '180'>('90');
  const c = useMemo(() => {
    const ativas = contas.filter((x) => x.ativa), total = (ate: string) => { const s = saldos(ativas, lancs, transf, ate); return soma(ativas.map((x) => s[x.id])); };
    let ac = total(h); const mes = h.slice(0, 7);
    const linhas = porMes(lancs, somaMeses(`${mes}-01`, -5), 12, h).map((m) => { const fim = somaDias(somaMeses(`${m.mes}-01`, 1), -1); let saldo: number; if (m.mes < mes) saldo = total(fim); else { ac = soma([ac, m.vaiEntrar, -m.vaiSair]); saldo = ac; } return { ...m, id: m.mes, futuro: m.mes >= mes, saldo }; });
    return { linhas, proj: projecao(total(h), lancs, h, Number(dias)) };
  }, [lancs, contas, transf, h, dias]);
  const cols = ['Mês', 'Entrou', 'Saiu', 'Falta entrar', 'Falta sair', 'Saldo no fim'];
  return <><Titulo sub="Contas atrasadas entram na previsão como se fossem resolvidas hoje." acao={<button className="bt bt-2" onClick={() => baixar(`finflow-fluxo-${h}`, [cols, ...c.linhas.map((l) => [nomeMes(l.mes), l.entrou, l.saiu, l.vaiEntrar, l.vaiSair, l.saldo])])}><Download className="h-4 w-4" />Baixar</button>}>Fluxo de caixa</Titulo>
    <section className="cartao"><div className="mb-3 flex flex-wrap items-center justify-between gap-3"><h2 className="text-[17px] font-semibold">Saldo previsto</h2><Abas atual={dias} mudar={setDias} itens={[['30', '30 dias'], ['60', '60 dias'], ['90', '90 dias'], ['180', '6 meses']]} /></div><Grafico titulo="Saldo previsto" altura={300} rotulos={c.proj.map((p) => dia(p.dia).slice(0, 5))} formato={reais} series={[{ nome: 'Saldo', cor: 'rgb(var(--marca))', valores: c.proj.map((p) => p.saldo) }]} /></section>
    <section className="cartao mt-4 overflow-x-auto !p-0"><table className="w-full min-w-[720px] text-sm"><thead><tr className="border-b border-linha text-xs text-apagado">{cols.map((x, i) => <th key={x} className={`px-4 py-3 font-medium ${i ? 'text-right' : 'text-left'}`}>{x}</th>)}</tr></thead><tbody>{c.linhas.map((l) => <tr key={l.mes} className={`border-b border-linha last:border-0 ${l.mes === h.slice(0, 7) ? 'bg-marca/5' : ''}`}><td className="px-4 py-3 font-medium">{nomeMes(l.mes)}</td>{[l.entrou, l.saiu, l.vaiEntrar, l.vaiSair].map((v, i) => <td key={i} className={`numero px-4 py-3 text-right ${v ? '' : 'text-apagado'}`}>{reais(v)}</td>)}<td className={`numero px-4 py-3 text-right font-medium ${l.saldo < 0 ? 'text-ruim' : ''}`}>{reais(l.saldo)}</td></tr>)}</tbody></table></section></>;
}

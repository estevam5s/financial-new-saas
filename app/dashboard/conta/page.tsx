'use client';
import { Conta } from '@/componentes/conta';
import { useDados } from '@/componentes/dados';
import { efetivo } from '@/lib/calculos';
import { baixar, dia, hoje } from '@/lib/formato';
export default function P() { const { lancs, cats, centros, contas, empresa } = useDados(); const n = (l: any[], id: string | null) => l.find((x) => x.id === id)?.nome || '';
  return <Conta><section className="cartao lg:col-span-2"><h2 className="text-[17px] font-semibold">Levar os dados</h2><p className="mb-4 mt-1 text-sm text-apagado">Todos os lançamentos de {empresa.nome}, em planilha.</p><button className="bt bt-2" onClick={() => baixar(`finflow-lancamentos-${hoje()}`, [['Tipo', 'Descrição', 'Pessoa', 'Categoria', 'Centro de custo', 'Conta', 'Documento', 'Vencimento', 'Valor', 'Pago em', 'Valor pago', 'Observação'], ...lancs.map((l) => [l.tipo, l.descricao, l.pessoa, n(cats, l.categoria_id), n(centros, l.centro_id), n(contas, l.conta_id), l.documento, dia(l.vencimento), Number(l.valor), dia(l.pago_em), l.pago_em ? efetivo(l) : '', l.obs])])}>Baixar planilha</button></section></Conta>; }

'use client';
import { Download, Plus } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useDados } from '@/componentes/dados';
import { Abas, Apagar, Formulario, Janela, Numero, Selo, Tabela, Titulo, type Campo } from '@/componentes/pecas';
import { efetivo, parcelas, situacao, soma, type Lanc } from '@/lib/calculos';
import { baixar, dia, hoje, reais, somaMeses } from '@/lib/formato';

const SIT = { pago: 'bom', atrasado: 'ruim', hoje: 'meio', aberto: 'neutro' } as const;
export function useCampos(tipo: 'receita' | 'despesa'): Campo[] {
  const { cats, centros, lancs } = useDados(); const receita = tipo === 'receita';
  void lancs;
  return [
    { nome: 'descricao', rotulo: 'Descrição', obrigatorio: true }, { nome: 'valor', rotulo: 'Valor', tipo: 'valor', obrigatorio: true, meio: true }, { nome: 'vencimento', rotulo: 'Vencimento', tipo: 'data', obrigatorio: true, meio: true },
    { nome: 'pessoa', rotulo: receita ? 'Cliente' : 'Fornecedor', meio: true }, { nome: 'documento', rotulo: 'Nota ou boleto', meio: true },
    { nome: 'categoria_id', rotulo: 'Categoria', tipo: 'selecao', opcoes: cats.filter((c) => (receita ? ['receita', 'financeiro'] : ['deducao', 'custo', 'despesa', 'financeiro', 'imposto']).includes(c.grupo)).map((c) => [c.id, c.nome]), meio: true },
    { nome: 'centro_id', rotulo: 'Centro de custo', tipo: 'selecao', opcoes: centros.map((c) => [c.id, c.nome]), meio: true }, { nome: 'obs', rotulo: 'Observação', tipo: 'area' },
  ];
}
export function Lancamentos({ tipo }: { tipo: 'receita' | 'despesa' }) {
  const { lancs, contas, cats, gravar, apagar } = useDados(); const h = hoje(), receita = tipo === 'receita'; const campos = useCampos(tipo);
  const [aba, setAba] = useState<'abertas' | 'atrasadas' | 'pagas' | 'todas'>('abertas'); const [q, setQ] = useState(''); const [mes, setMes] = useState(''); const [form, setForm] = useState<Lanc | 'novo' | null>(null); const [baixa, setBaixa] = useState<Lanc | null>(null);
  useEffect(() => { if (location.search === '?novo') { setForm('novo'); history.replaceState(null, '', location.pathname); } }, []);
  const meus = useMemo(() => lancs.filter((l) => l.tipo === tipo), [lancs, tipo]);
  const nomeCat = (id: string | null) => cats.find((c) => c.id === id)?.nome || '';
  const abertas = meus.filter((l) => !l.pago_em), atras = abertas.filter((l) => l.vencimento < h), pagasMes = meus.filter((l) => l.pago_em?.startsWith(h.slice(0, 7)));
  const vis = meus.filter((l) => (aba === 'todas' || (aba === 'pagas' ? l.pago_em : !l.pago_em && (aba === 'abertas' || l.vencimento < h))) && (!mes || (aba === 'pagas' ? l.pago_em! : l.vencimento).startsWith(mes)) && `${l.descricao} ${l.pessoa || ''} ${l.documento || ''} ${nomeCat(l.categoria_id)}`.toLowerCase().includes(q.toLowerCase().trim()));
  if (aba === 'pagas' || aba === 'todas') vis.reverse();
  const S = (l: Lanc[]) => reais(soma(l.map(efetivo)));
  const sit = (l: Lanc) => ({ pago: receita ? 'Recebida' : 'Paga', atrasado: 'Atrasada', hoje: 'Vence hoje', aberto: 'Aberta' })[situacao(l, h)];
  async function salvar({ modo, vezes, ...v }: any) {
    if (v.valor <= 0) return 'O valor precisa ser maior que zero.';
    if (form !== 'novo') await gravar('ff_lancamentos', v, form!.id);
    else {
      const n = modo ? Math.round(vezes || 0) : 1; if (modo && (n < 2 || n > 120)) return 'Informe de 2 a 120 meses.';
      const serie = n > 1 ? crypto.randomUUID() : null;
      await gravar('ff_lancamentos', modo === 'parcelar' ? parcelas(v.valor, n, v.vencimento).map((p) => ({ ...v, ...p, serie, tipo })) : Array.from({ length: n }, (_, i) => ({ ...v, vencimento: somaMeses(v.vencimento, i), serie, tipo })));
    }
    setForm(null);
  }
  return <>
    <Titulo acao={<><button className="bt bt-2" onClick={() => baixar(`finflow-${receita ? 'receber' : 'pagar'}-${h}`, [['Descrição', receita ? 'Cliente' : 'Fornecedor', 'Categoria', 'Documento', 'Parcela', 'Vencimento', 'Valor', 'Situação', 'Pago em', 'Valor pago'], ...vis.map((l) => [l.descricao, l.pessoa, nomeCat(l.categoria_id), l.documento, l.parcela, dia(l.vencimento), Number(l.valor), sit(l), dia(l.pago_em), l.pago_em ? efetivo(l) : ''])])}><Download className="h-4 w-4" />Baixar</button><button className="bt bt-1" onClick={() => setForm('novo')}><Plus className="h-4 w-4" />Nova conta</button></>}>{receita ? 'Contas a receber' : 'Contas a pagar'}</Titulo>
    <div className="mb-4 grid gap-4 sm:grid-cols-3"><Numero nome="Em aberto" valor={S(abertas)} nota={`${abertas.length} no total`} /><Numero nome="Atrasadas" valor={S(atras)} tom={atras.length ? 'ruim' : undefined} nota={`${atras.length} depois do vencimento`} /><Numero nome={receita ? 'Recebidas neste mês' : 'Pagas neste mês'} valor={S(pagasMes)} nota={`${pagasMes.length} até hoje`} /></div>
    <div className="mb-4 flex flex-wrap items-center gap-2"><Abas atual={aba} mudar={setAba} itens={[['abertas', 'Abertas'], ['atrasadas', 'Atrasadas'], ['pagas', receita ? 'Recebidas' : 'Pagas'], ['todas', 'Todas']]} /><input aria-label="Procurar" placeholder="Descrição, nome ou categoria" value={q} onChange={(e) => setQ(e.target.value)} className="campo max-sm:w-full sm:!w-auto sm:flex-1" /><input aria-label="Mês" type="month" value={mes} onChange={(e) => setMes(e.target.value)} className="campo !w-auto max-sm:flex-1" /></div>
    <Tabela linhas={vis} vazio={meus.length ? 'Nada com esse filtro.' : 'Nenhuma conta ainda. Comece por uma que se repete todo mês.'} colunas={[
      { nome: 'Descrição', ver: (l) => <>{l.descricao}{l.parcela && <span className="numero ml-2 text-xs text-apagado">{l.parcela}</span>}{l.pessoa && <span className="block text-xs font-normal text-apagado">{l.pessoa}</span>}</> },
      { nome: 'Categoria', ver: (l) => nomeCat(l.categoria_id) || <span className="text-apagado">Sem categoria</span> }, { nome: 'Vencimento', ver: (l) => <span className="numero">{dia(l.vencimento)}</span> },
      { nome: 'Situação', ver: (l) => <Selo tom={SIT[situacao(l, h)]}>{sit(l)}</Selo> }, { nome: 'Valor', num: true, ver: (l) => reais(efetivo(l)) }]}
      acoes={(l) => <>{l.pago_em ? <button className="bt bt-3" onClick={() => gravar('ff_lancamentos', { pago_em: null, valor_pago: null }, l.id)}>Reabrir</button> : <button className="bt bt-3 !text-marca" onClick={() => setBaixa(l)}>{receita ? 'Receber' : 'Pagar'}</button>}<button className="bt bt-3" onClick={() => setForm(l)}>Editar</button><Apagar fazer={() => apagar('ff_lancamentos', l.id)} /></>} />
    {form && <Janela titulo={form === 'novo' ? (receita ? 'Nova conta a receber' : 'Nova conta a pagar') : 'Editar conta'} fechar={() => setForm(null)}><Formulario inicial={form === 'novo' ? { vencimento: h } : form} campos={form === 'novo' ? [...campos.slice(0, -1), { nome: 'modo', rotulo: 'Repetição', tipo: 'selecao', meio: true, opcoes: [['repetir', 'Repetir o valor todo mês'], ['parcelar', 'Dividir o valor em parcelas']] }, { nome: 'vezes', rotulo: 'Por quantos meses', tipo: 'numero', meio: true, se: (v) => !!v.modo }, campos.at(-1)!] : campos} enviar={salvar} /></Janela>}
    {baixa && <Janela titulo={receita ? 'Registrar recebimento' : 'Registrar pagamento'} fechar={() => setBaixa(null)}>{contas.length ? <Formulario inicial={{ pago_em: h, valor_pago: Number(baixa.valor), conta_id: baixa.conta_id || contas.find((c) => c.ativa)?.id }} botao="Confirmar" campos={[{ nome: 'pago_em', rotulo: 'Data', tipo: 'data', obrigatorio: true, meio: true }, { nome: 'valor_pago', rotulo: 'Valor pago', tipo: 'valor', obrigatorio: true, meio: true, ajuda: `Lançado: ${reais(Number(baixa.valor))}` }, { nome: 'conta_id', rotulo: 'Conta bancária', tipo: 'selecao', obrigatorio: true, opcoes: contas.filter((c) => c.ativa).map((c) => [c.id, c.nome]) }]} enviar={async (v) => { if (v.valor_pago <= 0) return 'O valor precisa ser maior que zero.'; if (v.pago_em > h) return 'A data não pode ser no futuro.'; await gravar('ff_lancamentos', v, baixa.id); setBaixa(null); }} /> : <p className="text-sm">Antes, cadastre a conta de onde o dinheiro {receita ? 'entra' : 'sai'}. <a className="underline" href="/dashboard/contas">Cadastrar conta</a></p>}</Janela>}
  </>;
}

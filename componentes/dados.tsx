'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Carregando, Falha, Formulario } from '@/componentes/pecas';
import { useSessao } from '@/componentes/sessao';
import type { Categoria, Conta, Extrato, Lanc, Transf } from '@/lib/calculos';
import { emPortugues, lerTudo, sb } from '@/lib/sb';

type Empresa = { id: string; nome: string; cnpj: string | null };
type Tudo = { lancs: Lanc[]; contas: Conta[]; transf: Transf[]; cats: Categoria[]; centros: { id: string; nome: string }[]; extrato: Extrato[]; orc: { id: string; categoria_id: string; mes: string; valor: number }[] };
type Api = Tudo & { empresa: Empresa; empresas: Empresa[]; trocar: (id: string) => void; recarregar: () => Promise<void>; gravar: (tabela: string, v: any, id?: string) => Promise<void>; apagar: (tabela: string, id: string) => Promise<void>; novaEmpresa: (v: any) => Promise<void> };
const Ctx = createContext<Api>(null as any);
export const useDados = () => useContext(Ctx);
const PADRAO: [string, string][] = [['Vendas', 'receita'], ['Serviços prestados', 'receita'], ['Impostos sobre vendas', 'deducao'], ['Mercadorias e insumos', 'custo'], ['Aluguel', 'despesa'], ['Salários e encargos', 'despesa'], ['Água, luz e internet', 'despesa'], ['Marketing', 'despesa'], ['Serviços de terceiros', 'despesa'], ['Tarifas bancárias', 'financeiro'], ['Juros', 'financeiro'], ['Imposto de renda e CSLL', 'imposto']];
const CHAVE = 'finflow-empresa';

export function Dados({ children }: { children: ReactNode }) {
  const { usuario } = useSessao();
  const [empresas, setEmpresas] = useState<Empresa[] | null>(null); const [atual, setAtual] = useState(''); const [t, setT] = useState<Tudo | null>(null); const [erro, setErro] = useState('');
  const listar = useCallback(async () => { try { const e = (await lerTudo('ff_empresas')) as unknown as Empresa[]; setEmpresas(e); let g = ''; try { g = localStorage.getItem(CHAVE) || ''; } catch { /* sem armazenamento */ } setAtual((a) => [a, g].find((x) => e.some((y) => y.id === x)) || e[0]?.id || ''); setErro(''); } catch (x: any) { setErro(x.message); } }, []);
  useEffect(() => { if (usuario) listar(); }, [usuario, listar]);
  const recarregar = useCallback(async () => {
    if (!atual) return; const f = { empresa_id: atual };
    try { const [lancs, contas, transf, cats, centros, extrato, orc] = await Promise.all([lerTudo('ff_lancamentos', f, 'vencimento'), lerTudo('ff_contas', f), lerTudo('ff_transferencias', f, 'data', true), lerTudo('ff_categorias', f, 'nome'), lerTudo('ff_centros', f, 'nome'), lerTudo('ff_extrato', f, 'data', true), lerTudo('ff_orcamentos', f)]); setT({ lancs, contas, transf, cats, centros, extrato, orc } as any); setErro(''); } catch (x: any) { setErro(x.message); }
  }, [atual]);
  useEffect(() => { setT(null); recarregar(); }, [recarregar]);
  const api = useMemo(() => {
    const gravar = async (tabela: string, v: any, id?: string) => { const { error } = id ? await sb.from(tabela).update(v).eq('id', id) : await sb.from(tabela).insert(Array.isArray(v) ? v.map((x) => ({ empresa_id: atual, ...x })) : { empresa_id: atual, ...v }); if (error) throw new Error(emPortugues(error)); await recarregar(); };
    const apagar = async (tabela: string, id: string) => { const { error } = await sb.from(tabela).delete().eq('id', id); if (error) return setErro(emPortugues(error)); if (tabela === 'ff_empresas') { setAtual(''); await listar(); } else await recarregar(); };
    const trocar = (id: string) => { try { localStorage.setItem(CHAVE, id); } catch { /* idem */ } setAtual(id); };
    const novaEmpresa = async (v: any) => { const { data, error } = await sb.from('ff_empresas').insert({ nome: v.nome, cnpj: v.cnpj || null }).select().single(); if (error) throw new Error(emPortugues(error)); const r = await sb.from('ff_categorias').insert(PADRAO.map(([nome, grupo]) => ({ empresa_id: data.id, nome, grupo }))); if (r.error) throw new Error(emPortugues(r.error)); await listar(); trocar(data.id); };
    return { gravar, apagar, trocar, novaEmpresa, recarregar, listar };
  }, [atual, recarregar, listar]);
  if (erro) return <Falha texto={erro} tentar={() => { setErro(''); listar(); recarregar(); }} />;
  if (empresas && !empresas.length) return <div className="mx-auto max-w-[440px] pt-[8vh]"><h1 className="text-[26px] font-semibold">Comece pela sua empresa</h1><p className="mb-6 mt-2 text-sm text-apagado">Ela já vem com categorias comuns, que você pode mudar depois.</p><div className="cartao"><Formulario campos={[{ nome: 'nome', rotulo: 'Nome da empresa', obrigatorio: true }, { nome: 'cnpj', rotulo: 'CNPJ (opcional)' }]} botao="Criar empresa" enviar={api.novaEmpresa} /></div></div>;
  const empresa = empresas?.find((e) => e.id === atual);
  if (!t || !empresa) return <Carregando />;
  return <Ctx.Provider value={{ ...t, empresa, empresas: empresas!, ...api }}>{children}</Ctx.Provider>;
}

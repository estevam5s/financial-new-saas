'use client';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { useDados } from '@/componentes/dados';
import { Abas, Apagar, Formulario, Janela, Tabela, Titulo, type Campo } from '@/componentes/pecas';
import { GRUPOS } from '@/lib/calculos';

type A = 'ff_categorias' | 'ff_centros' | 'ff_empresas';
export default function Cadastros() {
  const { cats, centros, empresas, empresa, lancs, gravar, apagar, novaEmpresa } = useDados(); const [aba, setAba] = useState<A>('ff_categorias'); const [form, setForm] = useState<any>(null);
  const campos: Record<A, Campo[]> = { ff_categorias: [{ nome: 'nome', rotulo: 'Nome', obrigatorio: true }, { nome: 'grupo', rotulo: 'Onde aparece no resultado', tipo: 'selecao', obrigatorio: true, opcoes: GRUPOS }], ff_centros: [{ nome: 'nome', rotulo: 'Nome', obrigatorio: true }], ff_empresas: [{ nome: 'nome', rotulo: 'Nome', obrigatorio: true }, { nome: 'cnpj', rotulo: 'CNPJ' }] };
  const usos = (id: string) => lancs.filter((l) => l.categoria_id === id || l.centro_id === id).length;
  const linhas: any[] = aba === 'ff_categorias' ? [...cats].sort((a, b) => GRUPOS.findIndex((g) => g[0] === a.grupo) - GRUPOS.findIndex((g) => g[0] === b.grupo)) : aba === 'ff_centros' ? centros : empresas;
  return <><Titulo acao={<button className="bt bt-1" onClick={() => setForm({})}><Plus className="h-4 w-4" />Adicionar</button>}>Cadastros</Titulo>
    <div className="mb-4"><Abas atual={aba} mudar={setAba} itens={[['ff_categorias', 'Categorias'], ['ff_centros', 'Centros de custo'], ['ff_empresas', 'Empresas']]} /></div>
    <Tabela linhas={linhas} vazio="Nada cadastrado. Centro de custo é opcional e serve para separar lojas, setores ou projetos." colunas={[{ nome: 'Nome', ver: (l) => l.nome }, aba === 'ff_categorias' ? { nome: 'Grupo', ver: (l) => GRUPOS.find((g) => g[0] === l.grupo)?.[1] } : aba === 'ff_empresas' ? { nome: 'CNPJ', ver: (l) => l.cnpj || <span className="text-apagado">Sem CNPJ</span> } : { nome: 'Lançamentos', ver: (l) => usos(l.id) }]} acoes={(l) => <><button className="bt bt-3" onClick={() => setForm(l)}>Editar</button>{(aba !== 'ff_empresas' ? !usos(l.id) : empresas.length > 1 && l.id !== empresa.id) && <Apagar nome={aba === 'ff_empresas' ? 'Excluir com tudo' : 'Excluir'} fazer={() => apagar(aba, l.id)} />}</>} />
    {form && <Janela titulo={form.id ? 'Editar' : 'Adicionar'} fechar={() => setForm(null)}><Formulario campos={campos[aba]} inicial={form} enviar={async (v) => { if (aba !== 'ff_empresas') await gravar(aba, v, form.id); else if (form.id) { await gravar(aba, v, form.id); location.reload(); } else await novaEmpresa(v); setForm(null); }} /></Janela>}</>;
}

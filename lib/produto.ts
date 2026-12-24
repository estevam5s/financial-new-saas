import { ArrowDownLeft, ArrowUpRight, FileBarChart2, FolderTree, GitCompareArrows, Landmark, LayoutDashboard, LineChart, Settings, Target, type LucideIcon } from 'lucide-react';
export const PRODUTO = 'FinFlow', INICIO = '/dashboard', SITE = 'https://financial.sysresearch.com.br', EMAIL = 'contato@estevamsouza.com.br';
export const TITULO = 'FinFlow: contas a pagar, a receber e fluxo de caixa';
export const DESCRICAO = 'Controle financeiro para pequenas empresas: contas a pagar e a receber, saldo previsto, conciliação de extrato e demonstração do resultado.';
export const FRASE_LOGIN = 'O que entra, o que sai e quanto sobra até o fim do mês.';
export const MENU: { nome: string; itens: [string, string, LucideIcon][] }[] = [
  { nome: 'Dia a dia', itens: [['/dashboard', 'Visão geral', LayoutDashboard], ['/dashboard/pagar', 'Contas a pagar', ArrowUpRight], ['/dashboard/receber', 'Contas a receber', ArrowDownLeft], ['/dashboard/contas', 'Contas bancárias', Landmark], ['/dashboard/conciliacao', 'Conciliação', GitCompareArrows]] },
  { nome: 'Análise', itens: [['/dashboard/fluxo', 'Fluxo de caixa', LineChart], ['/dashboard/resultado', 'Resultado', FileBarChart2], ['/dashboard/orcamento', 'Orçamento', Target]] },
  { nome: 'Ajustes', itens: [['/dashboard/cadastros', 'Cadastros', FolderTree], ['/dashboard/conta', 'Minha conta', Settings]] },
];

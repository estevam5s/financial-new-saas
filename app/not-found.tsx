import type { Metadata } from 'next';
import { PaginaNaoEncontrada } from '@/componentes/documentos';
import { Site } from '@/componentes/site';

export const metadata: Metadata = { title: 'Página não encontrada', robots: { index: false, follow: true } };
const PAGINAS: [string, string, string][] = [
  ['/recursos', 'Recursos', 'O que o sistema faz, tela por tela'],
  ['/seguranca', 'Segurança', 'Como os dados são protegidos'],
  ['/contato', 'Contato', 'Peça um convite ou mande uma mensagem'],
  ['/login', 'Entrar', 'Acesse o painel com a sua conta'],
];

export default function NaoEncontrada() {
  return <Site><PaginaNaoEncontrada paginas={PAGINAS} /></Site>;
}

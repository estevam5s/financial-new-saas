import type { Metadata } from 'next';
import { Topo } from '@/componentes/site';
import { AVISO, PRODUTO } from '@/lib/conteudo';
export const metadata: Metadata = { title: 'Termos de uso' };
export default function P() { return <><Topo titulo="Termos de uso">Atualizados em 22 de dezembro de 2026.</Topo><div className="longo caixa max-w-[820px] py-16">
  <h2 className="!mt-0">O serviço</h2><p>O {PRODUTO} é um sistema na internet para registrar e acompanhar os seus números. As contas são criadas por convite.</p>
  <h2>O que ele não é</h2><p>{AVISO}</p>
  <h2>A sua conta</h2><p>Guarde a sua senha e não divida o acesso. Você responde pelo que for registrado com a sua conta. Se achar que alguém entrou no seu lugar, troque a senha e escreva para nós.</p>
  <h2>Uso aceitável</h2><p>Não é permitido tentar acessar dados de outras pessoas, sobrecarregar o serviço ou usá-lo para algo ilegal.</p>
  <h2>Os seus dados</h2><p>O que você registra é seu. Você pode baixar em planilha a qualquer momento e pedir a exclusão da conta.</p>
  <h2>Disponibilidade</h2><p>Trabalhamos para manter o serviço no ar, mas pode haver paradas para manutenção. Guarde uma cópia do que for importante.</p>
  <h2>Mudanças</h2><p>Se estes termos mudarem, a data no alto da página muda junto.</p></div></>; }

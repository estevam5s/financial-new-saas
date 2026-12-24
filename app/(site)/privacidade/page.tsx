import type { Metadata } from 'next';
import { Topo } from '@/componentes/site';
import { COLETA, EMAIL } from '@/lib/conteudo';
export const metadata: Metadata = { title: 'Privacidade' };
export default function P() { return <><Topo titulo="Privacidade">O que guardamos, por que e como você apaga. Atualizado em 22 de dezembro de 2026.</Topo><div className="longo caixa max-w-[820px] py-16">
  <h2 className="!mt-0">O que guardamos</h2><p>{COLETA}</p>
  <h2>Para que serve</h2><p>Só para o sistema funcionar para você. Não vendemos dados, não mostramos anúncios e não usamos rastreadores de visita.</p>
  <h2>No seu navegador</h2><p>Guardamos a sessão de quem entrou e as suas preferências, como o tema. Sem isso, seria preciso digitar a senha em cada página.</p>
  <h2>Quem participa</h2><p>O site é entregue pela Vercel e os dados ficam em um servidor próprio, com acesso restrito ao administrador do serviço.</p>
  <h2>Os seus direitos</h2><p>Pela LGPD, você pode pedir acesso, correção ou exclusão dos seus dados. Escreva para {EMAIL}. A exclusão da conta apaga também tudo que ela registrou.</p></div></>; }

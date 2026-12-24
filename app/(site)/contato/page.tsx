import type { Metadata } from 'next';
import { Topo } from '@/componentes/site';
import { EMAIL, PRODUTO } from '@/lib/produto';
export const metadata: Metadata = { title: 'Contato' };
export default function P() { return <><Topo titulo="Fale com a gente">As contas são criadas por convite. Escreva contando para que você precisa do {PRODUTO}.</Topo><div className="caixa py-16 sm:py-24"><a href={`mailto:${EMAIL}?subject=${encodeURIComponent(PRODUTO)}`} className="break-all text-[24px] font-semibold text-tinta underline decoration-marca underline-offset-8 sm:text-[34px]">{EMAIL}</a><div className="mt-12 grid max-w-[760px] gap-8 sm:grid-cols-2"><div><h2 className="text-[19px]">Quer uma conta</h2><p className="mt-2">Mande o seu nome e o e-mail que vai usar para entrar.</p></div><div><h2 className="text-[19px]">Esqueceu a senha</h2><p className="mt-2">Escreva do mesmo e-mail da conta. Você recebe uma senha nova e troca no primeiro acesso.</p></div></div></div></>; }

import type { Metadata } from 'next';
import { ListaLegal } from '@/componentes/documentos';
import { Topo } from '@/componentes/site';

const TITULO = 'Documentos legais', TEXTO = 'Termos, privacidade, cookies, segurança e SLA do FinFlow, em linguagem direta.';
export const metadata: Metadata = { title: TITULO, description: TEXTO, alternates: { canonical: '/legal' }, openGraph: { title: TITULO, description: TEXTO, url: '/legal', type: 'website', images: ['/og.png'] } };

export default function Pagina() {
  return <><Topo titulo={TITULO}>{TEXTO}</Topo><ListaLegal /></>;
}

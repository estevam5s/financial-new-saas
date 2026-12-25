import type { Metadata } from 'next';
import { Topo } from '@/componentes/site';
import { SEGURANCA } from '@/lib/conteudo';
export const metadata: Metadata = { title: 'Segurança', description: 'Como o FinFlow separa e protege os dados de cada conta.', alternates: { canonical: '/seguranca' } };
export default function P() { return <><Topo titulo="Seus números são só seus">O que protege os dados, e o que ainda depende de você.</Topo><div className="caixa max-w-[900px] py-16 sm:py-24"><dl className="divide-y divide-tinta/15">{SEGURANCA.map(([a, b]) => <div key={a} className="grid gap-2 py-7 first:pt-0 sm:grid-cols-[240px_1fr] sm:gap-8"><dt className="font-medium text-tinta">{a}</dt><dd>{b}</dd></div>)}</dl></div></>; }

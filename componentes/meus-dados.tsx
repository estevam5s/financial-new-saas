'use client';
import { useState } from 'react';
import { hoje } from '@/lib/formato';
import { lerTudo } from '@/lib/sb';

/** Tudo o que a conta guarda, num arquivo só, e o caminho para pedir a exclusão. */
export function MeusDados({ tabelas, email }: { tabelas: string[]; email?: string }) {
  const [aviso, setAviso] = useState('');
  async function baixar() {
    setAviso('Juntando seus dados.');
    try {
      const dados = Object.fromEntries(await Promise.all(tabelas.map(async (t) => [t, await lerTudo(t)] as const)));
      const u = URL.createObjectURL(new Blob([JSON.stringify({ feito_em: hoje(), conta: email, dados }, null, 2)], { type: 'application/json' }));
      const a = document.createElement('a'); a.href = u; a.download = `meus-dados-${hoje()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000);
      setAviso('Arquivo baixado.');
    } catch (e) { setAviso((e as Error).message); }
  }
  const pedido = `mailto:contato@estevamsouza.com.br?subject=${encodeURIComponent('Excluir minha conta')}&body=${encodeURIComponent('Quero que minha conta e meus dados sejam apagados. Conta: ')}${encodeURIComponent(email || '')}`;
  return <section className="cartao lg:col-span-2" aria-labelledby="direitos"><h2 id="direitos" className="text-[17px] font-semibold">Seus dados e seus direitos</h2>
    <p className="mb-4 mt-1 text-sm text-apagado">Baixe tudo o que está guardado nesta conta ou peça para apagar. Respondemos em até 15 dias, como explica a <a className="underline" href="/legal/privacidade">Política de Privacidade</a>.</p>
    <div className="flex flex-wrap gap-3"><button type="button" className="bt bt-2" onClick={baixar}>Baixar meus dados</button><a className="bt bt-2" href={pedido}>Pedir a exclusão da conta</a></div>
    {aviso && <p role="status" className="mt-3 text-sm">{aviso}</p>}</section>;
}

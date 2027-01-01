'use client';
import type { Factor, Session, User } from '@supabase/supabase-js';
import { Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { sb } from '@/lib/sb';

const prontos = (u?: User | null) => (u?.factors ?? []).filter((f) => f.factor_type === 'totp' && f.status === 'verified');
const nivel = (token: string) => { try { return JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).aal; } catch { return 'aal1'; } };
/** A senha já passou, mas a conta tem aplicativo cadastrado e o código ainda não foi digitado. O banco confere a mesma coisa. */
export const faltaCodigo = (s: Session | null, u: User | null = s?.user ?? null) => !!s && nivel(s.access_token) !== 'aal2' && prontos(u).length > 0;

const soNumeros = (t: string) => t.replace(/\D/g, '').slice(0, 6);
const explica = (e: { status?: number; code?: string }) => e.status === 429 ? 'Muitas tentativas. Espere alguns minutos.' : e.status === 400 || e.status === 422 ? 'Código incorreto ou vencido. Use o que aparece agora no aplicativo.' : 'O servidor não respondeu. Tente de novo.';

/** Segunda tela do login. */
export function PedeCodigo({ botao, fatores }: { botao: string; fatores: Factor[] }) {
  const [codigo, setCodigo] = useState(''); const [qual, setQual] = useState(fatores[0]?.id ?? ''); const [erro, setErro] = useState(''); const [indo, setIndo] = useState(false);
  async function enviar(e: React.FormEvent) {
    e.preventDefault(); setErro(''); if (codigo.length !== 6) return setErro('Digite os 6 números do aplicativo.');
    setIndo(true); const { error } = await sb.auth.mfa.challengeAndVerify({ factorId: qual, code: codigo }); setIndo(false);
    if (error) { setErro(explica(error)); setCodigo(''); }
  }
  return <><h1 className="text-[32px] leading-tight">Código do aplicativo</h1><p className="mt-2 text-[15px]">Abra o aplicativo autenticador e digite os 6 números.</p>
    <form onSubmit={enviar} className="mt-8 space-y-5" noValidate>
      {fatores.length > 1 && <div><label htmlFor="aparelho" className="mb-1.5 block text-[15px] font-medium text-tinta">Aparelho</label><select id="aparelho" value={qual} onChange={(e) => setQual(e.target.value)} className="h-12 w-full rounded-lg border border-tinta/20 bg-white px-3 text-[16px] text-tinta">{fatores.map((f) => <option key={f.id} value={f.id}>{f.friendly_name || 'Aplicativo'}</option>)}</select></div>}
      <div><label htmlFor="codigo" className="mb-1.5 block text-[15px] font-medium text-tinta">Código</label><input id="codigo" autoFocus inputMode="numeric" autoComplete="one-time-code" value={codigo} onChange={(e) => setCodigo(soNumeros(e.target.value))} className="h-12 w-full rounded-lg border border-tinta/20 bg-white px-3.5 text-[20px] tracking-[0.3em] text-tinta outline-none focus:border-tinta" /></div>
      {erro && <p role="alert" className="rounded-lg bg-red-50 px-3.5 py-2.5 text-[15px] text-red-800">{erro}</p>}
      <button disabled={indo} className={botao}>{indo && <Loader2 className="h-4 w-4 animate-spin" />}Confirmar</button>
    </form>
    <button type="button" onClick={() => sb.auth.signOut({ scope: 'local' })} className="mt-4 min-h-[40px] self-start text-[15px] font-medium text-tinta underline underline-offset-4">Entrar com outra conta</button>
    <p className="mt-3 text-[15px]">Perdeu o aparelho? <a href="/contato" className="font-medium text-tinta underline underline-offset-4">Fale com a gente</a>.</p></>;
}

/** Cartão em Minha conta: cadastrar e remover aplicativos autenticadores. */
export function DuasEtapas() {
  const [lista, setLista] = useState<Factor[] | null>(null); const [nome, setNome] = useState(''); const [novo, setNovo] = useState<{ id: string; qr: string; chave: string } | null>(null);
  const [codigo, setCodigo] = useState(''); const [erro, setErro] = useState(''); const [ok, setOk] = useState(''); const [indo, setIndo] = useState(false); const [tirar, setTirar] = useState('');
  async function ler() { const { data, error } = await sb.auth.mfa.listFactors(); if (error) setErro('Não foi possível ler os aplicativos cadastrados.'); else setLista(data.totp); return data?.all ?? []; }
  useEffect(() => { ler(); }, []);
  const limpa = () => { setErro(''); setOk(''); };
  async function comecar(e: React.FormEvent) {
    e.preventDefault(); limpa(); setIndo(true);
    // um cadastro que ficou no meio ocupa o nome: sai antes de começar outro
    for (const f of (await ler()).filter((f) => f.status !== 'verified')) await sb.auth.mfa.unenroll({ factorId: f.id });
    const { data, error } = await sb.auth.mfa.enroll({ factorType: 'totp', friendlyName: nome.trim() || 'Celular', issuer: 'Finora' }); setIndo(false);
    if (error) return setErro(error.code === 'mfa_factor_name_conflict' ? 'Já existe um aparelho com este nome. Escolha outro.' : 'Não foi possível começar. Saia, entre e tente de novo.');
    setCodigo(''); setNovo({ id: data.id, qr: data.totp.qr_code, chave: data.totp.secret });
  }
  async function confirmar(e: React.FormEvent) {
    e.preventDefault(); limpa(); if (!novo) return; if (codigo.length !== 6) return setErro('Digite os 6 números do aplicativo.');
    setIndo(true); const { error } = await sb.auth.mfa.challengeAndVerify({ factorId: novo.id, code: codigo }); setIndo(false);
    if (error) { setCodigo(''); return setErro(explica(error)); }
    await ler(); setNovo(null); setNome(''); setOk('Aplicativo cadastrado. O código será pedido no próximo login, e os outros aparelhos saíram da conta.');
  }
  async function cancelar() { limpa(); if (novo) await sb.auth.mfa.unenroll({ factorId: novo.id }); setNovo(null); ler(); }
  async function remover(id: string) {
    limpa(); setIndo(true); const { error } = await sb.auth.mfa.unenroll({ factorId: id }); if (!error) { await sb.auth.refreshSession(); await ler(); } setIndo(false); setTirar('');
    if (error) setErro('Não foi possível remover. Saia, entre com o código e tente de novo.'); else setOk('Aplicativo removido.');
  }
  return <section className="cartao lg:col-span-2" aria-labelledby="etapas"><h2 id="etapas" className="text-[17px] font-semibold">Código no login</h2>
    <p className="mb-4 mt-1 max-w-[70ch] text-sm text-apagado">Além da senha, o login pede um código de 6 números do aplicativo autenticador. Vale no Finora, no FinFlow e no Controle de Investimentos, que usam a mesma conta.</p>
    {lista?.map((f) => <div key={f.id} className="mb-3 flex flex-wrap items-center justify-between gap-3 text-sm"><span>{f.friendly_name || 'Aplicativo'} <span className="text-apagado">desde {new Date(f.created_at).toLocaleDateString('pt-BR')}</span></span>
      {tirar === f.id ? <span className="flex flex-wrap gap-2"><button type="button" disabled={indo} className="bt bt-1" onClick={() => remover(f.id)}>Remover mesmo</button><button type="button" className="bt bt-2" onClick={() => setTirar('')}>Manter</button></span> : <button type="button" className="bt bt-2" onClick={() => { limpa(); setTirar(f.id); }}>Remover</button>}</div>)}
    {lista?.length === 1 && !novo && <p className="mb-3 text-sm">Cadastre também um segundo aparelho. Se perder o primeiro, você ainda entra.</p>}
    {novo ? <form onSubmit={confirmar} className="flex flex-col gap-5 sm:flex-row" noValidate>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={novo.qr} alt="Código QR para o aplicativo autenticador" width={184} height={184} className="h-[184px] w-[184px] shrink-0 rounded-xl bg-white p-2" />
      <div className="min-w-0 flex-1 space-y-3"><p className="text-sm">Leia o código QR no aplicativo (Google Authenticator, Microsoft Authenticator, 1Password ou outro). Se preferir, digite a chave:</p><p className="select-all break-all font-mono text-sm">{novo.chave}</p>
        <label className="block max-w-[260px] text-[13px] text-apagado">Código que apareceu<input autoFocus inputMode="numeric" autoComplete="one-time-code" value={codigo} onChange={(e) => setCodigo(soNumeros(e.target.value))} className="campo mt-1.5" /></label>
        <div className="flex flex-wrap gap-3"><button disabled={indo} className="bt bt-1">Confirmar</button><button type="button" className="bt bt-2" onClick={cancelar}>Cancelar</button></div></div></form>
      : lista && lista.length < 5 && <form onSubmit={comecar} className="flex flex-wrap items-end gap-3"><label className="block w-full max-w-[260px] text-[13px] text-apagado">Nome do aparelho<input value={nome} maxLength={40} placeholder="Celular" onChange={(e) => setNome(e.target.value)} className="campo mt-1.5" /></label><button disabled={indo} className="bt bt-1">{lista.length ? 'Cadastrar outro' : 'Ligar o código no login'}</button></form>}
    {erro && <p role="alert" className="mt-4 rounded-xl bg-ruim/10 px-3.5 py-2.5 text-sm text-ruim">{erro}</p>}{ok && <p role="status" className="mt-4 text-sm">{ok}</p>}</section>;
}

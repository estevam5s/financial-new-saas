import { lerValor } from './formato.ts';
export type Movimento = { data: string; descricao: string; valor: number; chave: string };

const data = (t: string) => { let m = t.trim().match(/^(\d{2})[/.-](\d{2})[/.-](\d{4}|\d{2})\b/); if (m) return `${m[3].length === 2 ? `20${m[3]}` : m[3]}-${m[2]}-${m[1]}`; m = t.trim().match(/^(\d{4})-?(\d{2})-?(\d{2})/); return m ? `${m[1]}-${m[2]}-${m[3]}` : ''; };
const existe = (d: string) => !!d && !Number.isNaN(Date.parse(`${d}T12:00Z`)) && new Date(`${d}T12:00Z`).toISOString().startsWith(d);
const limpa = (t: string) => t.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim().slice(0, 200);
/** Mesma compra duas vezes no mesmo dia são duas linhas; importar o mesmo arquivo de novo gera as mesmas chaves. */
function comChave(l: Omit<Movimento, 'chave'>[], ids?: string[]): Movimento[] { const n: Record<string, number> = {}; return l.map((x, i) => { const b = `${ids?.[i] ? `${ids[i]}|` : ''}${x.data}|${x.valor.toFixed(2)}|${ids?.[i] ? '' : x.descricao}`; n[b] = (n[b] || 0) + 1; return { ...x, chave: `${b}|${n[b]}` }; }); }

export function lerOfx(t: string): Movimento[] {
  const ids: string[] = [];
  const l = t.split(/<STMTTRN>/i).slice(1).flatMap((b) => { const c = (n: string) => b.match(new RegExp(`<${n}>([^<\\r\\n]*)`, 'i'))?.[1]?.trim() ?? ''; const v = lerValor(c('TRNAMT')), d = data(c('DTPOSTED')); if (!existe(d) || !v) return []; ids.push(c('FITID')); return [{ data: d, descricao: limpa(c('MEMO') || c('NAME') || 'Sem descrição'), valor: v }]; });
  return comChave(l, ids);
}
function celulas(linha: string, sep: string) { const r: string[] = []; let a = '', q = false; for (let i = 0; i < linha.length; i++) { const c = linha[i]; if (c === '"') { if (q && linha[i + 1] === '"') { a += '"'; i++; } else q = !q; } else if (c === sep && !q) { r.push(a); a = ''; } else a += c; } r.push(a); return r.map((x) => x.trim()); }
export function lerCsv(t: string): Movimento[] {
  const L = t.replace(/^\ufeff/, '').split(/\r?\n/).filter((x) => x.trim());
  const sep = [';', '\t', ','].map((s) => [s, Math.max(...L.slice(0, 15).map((l) => celulas(l, s).length))] as const).sort((a, b) => b[1] - a[1])[0]?.[0] ?? ';';
  const T = L.map((l) => celulas(l, sep)), sem = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const h = T.findIndex((l) => l.some((c) => /^(data|date)/.test(sem(c))) && l.some((c) => /valor|amount|credito|debito|entrada|saida/.test(sem(c))));
  if (h < 0) return [];
  const H = T[h].map(sem), acha = (r: RegExp) => H.findIndex((c) => r.test(c));
  const iD = acha(/^(data|date)/), iV = acha(/valor|amount/), iC = acha(/credito|entrada/), iB = acha(/debito|saida/), iT = acha(/descri|histor|memo|title|estabelec|lancamento|detalhe/);
  return comChave(T.slice(h + 1).flatMap((l) => {
    const d = data(l[iD] || ''); let v = iV >= 0 ? lerValor(l[iV] || '') : NaN;
    if (iV < 0) { const c = iC >= 0 ? lerValor(l[iC] || '') : NaN, b = iB >= 0 ? lerValor(l[iB] || '') : NaN; v = c ? Math.abs(c) : b ? -Math.abs(b) : NaN; }
    return existe(d) && v ? [{ data: d, descricao: limpa(l[iT] || 'Sem descrição'), valor: v }] : [];
  }));
}
export function lerArquivo(bytes: ArrayBuffer): Movimento[] {
  let t: string; try { t = new TextDecoder('utf-8', { fatal: true }).decode(bytes); } catch { t = new TextDecoder('windows-1252').decode(bytes); }
  return /<OFX>|<STMTTRN>/i.test(t) ? lerOfx(t) : lerCsv(t);
}

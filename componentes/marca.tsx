/** "F" de duas barras: o que entra (em cima) e o que sai (embaixo, em outra cor). */
export function Simbolo({ className = 'h-7 w-7', claro }: { className?: string; claro?: boolean }) {
  return <svg viewBox="0 0 64 64" className={className} aria-hidden><path d="M8 58V30A24 24 0 0 1 32 6h24v14H32a10 10 0 0 0-10 10v28z" fill={claro ? '#0F4C81' : 'currentColor'} /><path d="M28 30h20a7 7 0 0 1 0 14H28z" fill="#E8A33D" /></svg>;
}
export function Marca({ claro, escuro }: { claro?: boolean; escuro?: boolean }) {
  return <span className={`inline-flex items-center gap-2.5 font-site text-[21px] font-bold tracking-tight ${escuro ? 'text-white' : claro ? 'text-[#0A2D4D]' : 'text-texto'}`}><span className={escuro ? 'text-white' : 'text-marca'}><Simbolo claro={claro} /></span>FinFlow</span>;
}

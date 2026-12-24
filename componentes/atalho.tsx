'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
/** Links antigos terminavam em /#login ou /#register: levam à tela de entrada. */
export function Atalho() { const r = useRouter(); useEffect(() => { const v = () => /^#\/?(login|register|cadastro)/.test(location.hash) && r.replace('/login'); v(); addEventListener('hashchange', v); return () => removeEventListener('hashchange', v); }, [r]); return null; }

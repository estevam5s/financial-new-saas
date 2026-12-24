# FinFlow

Contas a pagar, a receber, fluxo de caixa, conciliação de extrato e resultado para pequenas empresas.
No ar em https://financial.sysresearch.com.br

- Next.js 14, Tailwind, Supabase (o da VPS: https://supabase.estevamsouza.com.br). Banco em `banco/finflow.sql`, com RLS por usuário.
- Cadastro fechado: contas criadas pelo administrador (`scripts/senha-admin.py`).
- Cálculos em `lib/calculos.ts`, leitura de OFX e CSV em `lib/extrato.ts`. Testes: `npm test` (Node 22.18 ou mais novo).
- Rodar: copie `.env.example` para `.env.local`, `npm install`, `npm run dev`.
- Publicar: Vercel CLI, projeto `financial-new-saas`, a partir de cópia limpa (`git archive`), `--skip-domain` e depois `promote`.

## Marca
"F" de duas barras: o que entra e o que sai. Tinta #0A2D4D, azul #0F4C81, milho #E8A33D. Plus Jakarta Sans no site, Geist no painel.

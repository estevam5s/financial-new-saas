import { SITE } from '@/lib/produto';
export default function sitemap() { return ['', '/recursos', '/seguranca', '/contato', '/termos', '/privacidade'].map((p) => ({ url: SITE + p })); }

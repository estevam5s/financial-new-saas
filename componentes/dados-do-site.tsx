/** Dados estruturados para buscadores: quem faz, o que é e onde fica. Só fatos, sem nota nem avaliação. */
const DADOS = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': 'https://financial.sysresearch.com.br/#site', url: 'https://financial.sysresearch.com.br', name: 'FinFlow', inLanguage: 'pt-BR', publisher: { '@id': 'https://financial.sysresearch.com.br/#autor' } },
    { '@type': 'Person', '@id': 'https://financial.sysresearch.com.br/#autor', name: 'Estevam Souza', url: 'https://www.estevamsouza.com.br' },
    { '@type': 'SoftwareApplication', name: 'FinFlow', url: 'https://financial.sysresearch.com.br', applicationCategory: 'FinanceApplication', operatingSystem: 'Web', inLanguage: 'pt-BR', description: 'Contas a pagar e a receber, fluxo de caixa, conciliação de extrato e resultado.', author: { '@id': 'https://financial.sysresearch.com.br/#autor' } },
  ],
};
export const DadosDoSite = () => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DADOS).replace(/</g, '\\u003c') }} />;

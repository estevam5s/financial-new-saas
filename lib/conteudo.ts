export { EMAIL, PRODUTO } from './produto';
export const RESUMO = 'Contas a pagar, a receber e fluxo de caixa para pequenas empresas.';
export const AVISO = 'Os relatórios são gerenciais e ajudam no dia a dia. Eles não substituem a contabilidade, não emitem nota fiscal e não fazem pagamentos nem movimentam dinheiro.';
export const COLETA = 'O seu nome e e-mail, a senha em forma embaralhada, que ninguém consegue ler, e o que você registra: empresas, contas bancárias, lançamentos, extratos importados e orçamentos. Não pedimos a senha do seu banco.';
export const HOME = {
  titulo: 'Saiba hoje se vai faltar dinheiro no fim do mês', sub: 'Lance o que tem a pagar e a receber. O FinFlow junta com o saldo das contas e mostra o caixa dos próximos dias.', alt: 'Visão geral do FinFlow com saldo de hoje, entradas, saídas e o saldo previsto para 60 dias',
  porque: ['O saldo do banco conta só metade da história', 'Ele não sabe do aluguel de sexta nem do cliente que atrasou. Aqui, cada conta tem data, e o saldo previsto muda na hora em que você lança uma.'],
  telas: [
    { tela: 'pagar', titulo: 'Contas que se repetem, lançadas uma vez', texto: 'Aluguel, salário e internet entram para o ano todo de uma vez. Compra parcelada é dividida sem sobrar centavo, e o que atrasou aparece separado.', alt: 'Lista de contas a pagar com vencimento e situação' },
    { tela: 'conciliacao', titulo: 'O extrato do banco confere com o que você lançou', texto: 'Importe o arquivo OFX ou CSV. Cada linha vem com o lançamento de mesmo valor e data próxima já sugerido: você só aceita.', alt: 'Tela de conciliação com sugestões para as linhas do extrato' },
    { tela: 'resultado', titulo: 'Lucro ou prejuízo, sem montar planilha', texto: 'Da receita bruta ao resultado do período, por mês, trimestre ou ano, ao lado do período anterior. Imprima ou baixe para mandar ao contador.', alt: 'Demonstração do resultado com receita, custos e despesas' },
  ],
  regras: ['Feito para fechar no centavo', [['Atrasado conta', 'O que passou do vencimento entra na previsão como se fosse pago hoje. O caixa nunca parece melhor do que é.'], ['Sem duplicar', 'Importar o mesmo extrato duas vezes não repete nenhuma linha.'], ['Mais de uma empresa', 'Cada empresa tem as suas contas, categorias e relatórios, na mesma entrada.'], ['Sai quando quiser', 'Lançamentos, fluxo e resultado saem em planilha.']]] as [string, [string, string][]],
};
export const PERGUNTAS: [string, string][] = [
  ['Preciso conectar o meu banco?', 'Não. Você baixa o extrato no site do banco e importa o arquivo. O FinFlow nunca pede a senha do banco.'],
  ['Ele paga boletos?', 'Não. Ele organiza e avisa. O pagamento continua no aplicativo do seu banco.'],
  ['Substitui o contador?', 'Não. O resultado é gerencial. Ele ajuda você a decidir e adianta o que o contador vai pedir.'],
  ['Funciona no celular?', 'Sim. As telas se ajustam, e as listas viram cartões fáceis de ler.'],
  ['Como consigo uma conta?', 'Por convite. Escreva para o e-mail da página de contato.'],
];
export const RECURSOS: { titulo: string; sub: string; partes: { nome: string; tela?: string; alt?: string; itens: [string, string][] }[] } = { titulo: 'Tudo que o caixa de uma pequena empresa precisa', sub: 'Nove telas, ligadas pelos mesmos lançamentos.', partes: [
  { nome: 'Pagar e receber', itens: [['Repetição e parcelas', 'O mesmo valor todo mês ou uma compra dividida, em até 120 meses.'], ['Baixa com data e conta', 'Registre quanto foi pago de verdade, com juros ou desconto.'], ['Procura e filtro', 'Por nome, categoria, mês ou situação.'], ['Centro de custo', 'Separe lojas, setores ou projetos.']] },
  { nome: 'Contas e extrato', tela: 'contas', alt: 'Contas bancárias com o saldo de cada uma', itens: [['Saldo calculado', 'A partir do valor que você informou, somando tudo que entrou e saiu.'], ['Transferências', 'Entre contas próprias, sem virar receita nem despesa.'], ['OFX e CSV', 'Os formatos que os bancos brasileiros entregam.'], ['Sugestão automática', 'Mesmo valor, mesmo sentido, data mais próxima.']] },
  { nome: 'Análise', tela: 'fluxo', alt: 'Fluxo de caixa com saldo previsto e tabela por mês', itens: [['Fluxo de caixa', 'Previsão de 30 dias a 6 meses e tabela de 12 meses.'], ['Resultado', 'Por data de pagamento ou por vencimento.'], ['Orçamento', 'Limite por categoria, contando o que ainda vai vencer.'], ['Planilhas', 'Baixe qualquer relatório e abra no Excel.']] },
] };
export const SEGURANCA: [string, string][] = [['Separação no banco de dados', 'A regra que separa uma conta da outra fica no próprio banco. Mesmo que uma tela erre, ele não entrega dados de outra pessoa.'], ['Conexão protegida', 'Todo o tráfego usa HTTPS, e o navegador é instruído a recusar conexão sem ele.'], ['Sem senha de banco', 'O extrato entra por arquivo. O sistema não tem como movimentar o seu dinheiro.'], ['Sem rastreadores', 'Nenhum serviço de anúncio ou de medição de visitas carrega nas páginas.'], ['Código no login', 'Em Minha conta dá para ligar um segundo passo: além da senha, um código do aplicativo autenticador. Quem souber só a senha não abre a conta, porque o próprio banco também exige o código.'], ['Do seu lado', 'Use uma senha longa e só sua, saia em computador compartilhado e baixe uma planilha de vez em quando.']];

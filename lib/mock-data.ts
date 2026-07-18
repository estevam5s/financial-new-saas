/**
 * Centralized mock data for the FinFlow dashboard.
 * All numbers are illustrative.
 */

export const kpis = {
  saldo: 847320,
  receitasMes: 1240000,
  despesasMes: 412800,
  resultadoMes: 834500,
  receitasVariacao: 18.6,
  despesasVariacao: -3.2,
  saldoVariacao: 12.4,
  resultadoVariacao: 24.8,
};

export const cashFlow = [
  { mes: "Jul", entradas: 980, saidas: 420, saldo: 560 },
  { mes: "Ago", entradas: 1020, saidas: 450, saldo: 570 },
  { mes: "Set", entradas: 1100, saidas: 410, saldo: 690 },
  { mes: "Out", entradas: 1050, saidas: 480, saldo: 570 },
  { mes: "Nov", entradas: 1180, saidas: 430, saldo: 750 },
  { mes: "Dez", entradas: 1240, saidas: 412, saldo: 828 },
  { mes: "Jan", entradas: 1310, saidas: 460, saldo: 850 },
];

export const receitasVsDespesas = [
  { mes: "Jul", receitas: 980, despesas: 420 },
  { mes: "Ago", receitas: 1020, despesas: 450 },
  { mes: "Set", receitas: 1100, despesas: 410 },
  { mes: "Out", receitas: 1050, despesas: 480 },
  { mes: "Nov", receitas: 1180, despesas: 430 },
  { mes: "Dez", receitas: 1240, despesas: 412 },
];

export const contasAPagar = [
  { id: "PG-001", fornecedor: "AWS Cloud Services", categoria: "Infraestrutura", centroCusto: "TI", valor: 48200, vencimento: "2026-01-20", status: "pendente" },
  { id: "PG-002", fornecedor: "Nimbus Telecom", categoria: "Telecom", centroCusto: "Operacional", valor: 12400, vencimento: "2026-01-22", status: "pago" },
  { id: "PG-003", fornecedor: "Cortex Consultoria", categoria: "Serviços", centroCusto: "Financeiro", valor: 28600, vencimento: "2026-01-25", status: "pendente" },
  { id: "PG-004", fornecedor: "Aurora Imóveis", categoria: "Aluguel", centroCusto: "Administrativo", valor: 32000, vencimento: "2026-01-28", status: "agendado" },
  { id: "PG-005", fornecedor: "Vortex Logística", categoria: "Logística", centroCusto: "Operacional", valor: 18400, vencimento: "2026-01-30", status: "pendente" },
  { id: "PG-006", fornecedor: "Strata Engenharia", categoria: "Manutenção", centroCusto: "Administrativo", valor: 9800, vencimento: "2026-02-02", status: "atrasado" },
  { id: "PG-007", fornecedor: "Helix Software", categoria: "Licenças", centroCusto: "TI", valor: 15600, vencimento: "2026-02-05", status: "pendente" },
  { id: "PG-008", fornecedor: "Lumen Energia", categoria: "Utilities", centroCusto: "Administrativo", valor: 7400, vencimento: "2026-02-08", status: "agendado" },
];

export const contasAReceber = [
  { id: "RC-001", cliente: "Quantia S/A", categoria: "Serviços", centroCusto: "Comercial", valor: 124000, vencimento: "2026-01-19", status: "recebido" },
  { id: "RC-002", cliente: "Vertex Holdings", categoria: "Consultoria", centroCusto: "Comercial", valor: 86000, vencimento: "2026-01-23", status: "pendente" },
  { id: "RC-003", cliente: "Caldera Group", categoria: "Serviços", centroCusto: "Comercial", valor: 54200, vencimento: "2026-01-26", status: "pendente" },
  { id: "RC-004", cliente: "Strata Engenharia", categoria: "Projeto", centroCusto: "Operacional", valor: 168000, vencimento: "2026-01-29", status: "agendado" },
  { id: "RC-005", cliente: "Lumen Tech", categoria: "Licenciamento", centroCusto: "TI", valor: 47800, vencimento: "2026-02-01", status: "pendente" },
  { id: "RC-006", cliente: "Aurora Group", categoria: "Serviços", centroCusto: "Comercial", valor: 92400, vencimento: "2026-02-04", status: "atrasado" },
  { id: "RC-007", cliente: "Helix Labs", categoria: "Consultoria", centroCusto: "Comercial", valor: 38600, vencimento: "2026-02-07", status: "pendente" },
  { id: "RC-008", cliente: "Nimbus Corp", categoria: "Serviços", centroCusto: "Comercial", valor: 71200, vencimento: "2026-02-10", status: "agendado" },
];

export const dre = [
  { label: "Receita Bruta", valor: 1240000, pct: 100, tipo: "positivo" },
  { label: "Deduções", valor: -124000, pct: 10, tipo: "negativo" },
  { label: "Receita Líquida", valor: 1116000, pct: 90, tipo: "positivo" },
  { label: "Custos (CPV)", valor: -372000, pct: 30, tipo: "negativo" },
  { label: "Lucro Bruto", valor: 744000, pct: 60, tipo: "positivo" },
  { label: "Despesas Operacionais", valor: -286000, pct: 23, tipo: "negativo" },
  { label: "EBITDA", valor: 458000, pct: 37, tipo: "positivo" },
  { label: "Impostos", valor: -83450, pct: 7, tipo: "negativo" },
  { label: "Lucro Líquido", valor: 374550, pct: 30, tipo: "positivo" },
];

export const conciliacao = [
  { id: "C-001", data: "2026-01-18", descricao: "TED Recebida - Quantia", banco: "Banco do Brasil", valor: 124000, status: "conciliado" },
  { id: "C-002", data: "2026-01-17", descricao: "PIX Enviado - AWS", banco: "Itaú", valor: -48200, status: "conciliado" },
  { id: "C-003", data: "2026-01-17", descricao: "DÉBITO - Nimbus Telecom", banco: "Bradesco", valor: -12400, status: "pendente" },
  { id: "C-004", data: "2026-01-16", descricao: "PIX Recebido - Vertex", banco: "Banco do Brasil", valor: 86000, status: "conciliado" },
  { id: "C-005", data: "2026-01-15", descricao: "TARIFA BANCÁRIA", banco: "Itaú", valor: -480, status: "pendente" },
  { id: "C-006", data: "2026-01-15", descricao: "BOLETO - Caldera", banco: "Santander", valor: 54200, status: "conciliado" },
  { id: "C-007", data: "2026-01-14", descricao: "PIX Recebido - Lumen", banco: "Bradesco", valor: 47800, status: "divergente" },
  { id: "C-008", data: "2026-01-14", descricao: "DÉBITO AUTOMÁTICO - Lumen", banco: "Itaú", valor: -7400, status: "pendente" },
];

export const categorias = [
  { label: "Infraestrutura", value: 48200, color: "#0f4c81" },
  { label: "Serviços", value: 28600, color: "#1a6fb0" },
  { label: "Aluguel", value: 32000, color: "#60a5fa" },
  { label: "Logística", value: 18400, color: "#059669" },
  { label: "Licenças", value: 15600, color: "#d97706" },
  { label: "Utilities", value: 7400, color: "#dc2626" },
];

export const centrosCusto = [
  { nome: "TI", orcado: 120000, gasto: 63800, pct: 53 },
  { nome: "Comercial", orcado: 80000, gasto: 41200, pct: 52 },
  { nome: "Operacional", orcado: 150000, gasto: 92400, pct: 62 },
  { nome: "Administrativo", orcado: 90000, gasto: 49400, pct: 55 },
  { nome: "Financeiro", orcado: 60000, gasto: 28600, pct: 48 },
];

export const alertas = [
  { tipo: "vencimento", texto: "Boleto AWS vence em 2 dias", valor: "R$ 48.200", severidade: "alta" },
  { tipo: "saldo", texto: "Saldo Itaú abaixo do limite mínimo", valor: "R$ 120.000", severidade: "media" },
  { tipo: "receita", texto: "Receita 24% acima da meta de janeiro", valor: "+R$ 280.000", severidade: "baixa" },
  { tipo: "conciliacao", texto: "12 itens aguardando conciliação", valor: "R$ 86.400", severidade: "media" },
  { tipo: "inadimplencia", texto: "Aurora Group com pagamento atrasado", valor: "R$ 92.400", severidade: "alta" },
];

export const aiInsights = [
  { titulo: "Padrão de sazonalidade detectado", descricao: "Suas receitas crescem 18% no quarto trimestre. Recomendamos antecipar compras de insumos em setembro para aproveitar ciclos de caixa.", confianca: 94, tipo: "previsao" },
  { titulo: "Oportunidade de otimização tributária", descricao: "Migrando 2 fornecedores para pagamento via PIX você reduz custos de boleto em R$ 4.800/ano.", confianca: 87, tipo: "recomendacao" },
  { titulo: "Risco de fluxo de caixa em março", descricao: "Com base nos vencimentos agendados, projeta-se um déficit de R$ 84K em março. Considere antecipar recebíveis.", confianca: 91, tipo: "alerta" },
  { titulo: "Anomalia em despesas de TI", descricao: "Gasto com licenças 32% acima da média dos últimos 6 meses. Sugerimos revisar assinaturas ativas.", confianca: 96, tipo: "anomalia" },
];

export const aiForecast = [
  { mes: "Jan", real: 828, previsto: 828 },
  { mes: "Fev", real: null, previsto: 880 },
  { mes: "Mar", real: null, previsto: 760 },
  { mes: "Abr", real: null, previsto: 920 },
  { mes: "Mai", real: null, previsto: 980 },
  { mes: "Jun", real: null, previsto: 1040 },
];

export const contasBancarias = [
  { banco: "Banco do Brasil", conta: "12345-6", agencia: "0001", saldo: 423800, tipo: "Corrente" },
  { banco: "Itaú Unibanco", conta: "98765-4", agencia: "0001", saldo: 218400, tipo: "Corrente" },
  { banco: "Bradesco", conta: "54321-0", agencia: "0001", saldo: 142800, tipo: "Corrente" },
  { banco: "Santander", conta: "11111-2", agencia: "0001", saldo: 62320, tipo: "Pagamento" },
];

export const recentTransactions = [
  { id: "T-001", data: "2026-01-18", descricao: "Recebimento PIX - Quantia S/A", tipo: "credito", valor: 124000, status: "confirmado" },
  { id: "T-002", data: "2026-01-18", descricao: "Pagamento Boleto - AWS", tipo: "debito", valor: -48200, status: "confirmado" },
  { id: "T-003", data: "2026-01-17", descricao: "Transferência entre contas", tipo: "transferencia", valor: 50000, status: "confirmado" },
  { id: "T-004", data: "2026-01-17", descricao: "DÉBITO Automático - Nimbus", tipo: "debito", valor: -12400, status: "confirmado" },
  { id: "T-005", data: "2026-01-16", descricao: "Recebimento PIX - Vertex", tipo: "credito", valor: 86000, status: "confirmado" },
  { id: "T-006", data: "2026-01-16", descricao: "Tarifa bancária", tipo: "debito", valor: -480, status: "confirmado" },
];

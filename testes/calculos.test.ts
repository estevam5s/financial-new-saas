import assert from 'node:assert/strict'; import { test } from 'node:test';
import { parcelas, porMes, projecao, resultado, saldos, situacao, sugestoes, type Lanc } from '../lib/calculos.ts';
import { lerCsv, lerOfx } from '../lib/extrato.ts'; import { lerValor, somaMeses } from '../lib/formato.ts';
const L = (o: Partial<Lanc>): Lanc => ({ id: 'x', tipo: 'receita', descricao: '', pessoa: null, categoria_id: null, centro_id: null, conta_id: 'c', valor: 100, vencimento: '2026-12-10', pago_em: null, valor_pago: null, ...o });
const C = { id: 'c', nome: 'C', banco: null, tipo: 'corrente', saldo_inicial: 1000, saldo_em: '2026-12-01', ativa: true };
test('saldo soma pagos desde a data do cadastro, com transferências', () => {
  const s = saldos([C, { ...C, id: 'd', saldo_inicial: 0 }], [L({ pago_em: '2026-12-02' }), L({ tipo: 'despesa', pago_em: '2026-12-03', valor_pago: 30.1 }), L({ pago_em: '2026-11-30' }), L({})], [{ id: 't', de_conta: 'c', para_conta: 'd', valor: 200, data: '2026-12-05' }]);
  assert.deepEqual(s, { c: 869.9, d: 200 });
});
test('projeção: atrasado entra hoje', () => { const p = projecao(50, [L({ vencimento: '2026-12-01' }), L({ tipo: 'despesa', valor: 70.3, vencimento: '2026-12-12' })], '2026-12-10', 3); assert.deepEqual(p.map((x) => x.saldo), [150, 150, 79.7, 79.7]); });
test('por mês', () => { const m = porMes([L({ pago_em: '2026-11-05' }), L({ tipo: 'despesa', vencimento: '2026-10-01' }), L({ vencimento: '2027-01-31' })], '2026-11-01', 3, '2026-12-10'); assert.deepEqual(m.map((x) => [x.entrou, x.vaiSair, x.vaiEntrar]), [[100, 0, 0], [0, 100, 0], [0, 0, 100]]); });
test('situação', () => { assert.equal(situacao(L({}), '2026-12-10'), 'hoje'); assert.equal(situacao(L({}), '2026-12-11'), 'atrasado'); assert.equal(situacao(L({ pago_em: '2026-12-10' }), '2027-01-01'), 'pago'); });
test('resultado fecha', () => {
  const cats = [{ id: 'v', nome: 'Vendas', grupo: 'receita' }, { id: 'i', nome: 'Simples', grupo: 'deducao' }, { id: 'm', nome: 'Mercadoria', grupo: 'custo' }, { id: 'a', nome: 'Aluguel', grupo: 'despesa' }, { id: 'j', nome: 'Juros', grupo: 'financeiro' }];
  const p = '2026-12-05', r = resultado([L({ categoria_id: 'v', valor: 1000, pago_em: p }), L({ categoria_id: 'i', tipo: 'despesa', valor: 60, pago_em: p }), L({ categoria_id: 'm', tipo: 'despesa', valor: 300, pago_em: p }), L({ categoria_id: 'a', tipo: 'despesa', valor: 200, pago_em: p }), L({ categoria_id: 'j', valor: 5.55, pago_em: p }), L({ tipo: 'despesa', valor: 10, pago_em: p }), L({ categoria_id: 'v', valor: 999 })], cats, '2026-12-01', '2026-12-31', 'pagamento');
  assert.deepEqual([r.liquida, r.bruto, r.operacional, r.final, r.quantos], [940, 640, 430, 435.55, 6]);
});
test('parcelas não perdem centavos', () => { const p = parcelas(100, 3, '2026-12-31'); assert.deepEqual(p.map((x) => x.valor), [33.34, 33.33, 33.33]); assert.deepEqual(p.map((x) => x.vencimento), ['2026-12-31', '2027-01-31', '2027-02-28']); });
test('sugestões: mais próximo, uma vez só, sentido certo', () => {
  const e = (id: string, data: string, valor: number) => ({ id, conta_id: 'c', data, descricao: '', valor, chave: id, lancamento_id: null, ignorado: false });
  assert.deepEqual(sugestoes([e('1', '2026-12-10', 100), e('2', '2026-12-12', 100), e('3', '2026-12-10', -100)], [L({ id: 'a', vencimento: '2026-12-13' }), L({ id: 'b' })]), { 1: 'b', 2: 'a' });
});
test('OFX', () => { const o = lerOfx('<OFX><STMTTRN><TRNTYPE>DEBIT<DTPOSTED>20261203120000[-3:BRT]<TRNAMT>-45.90<FITID>1<MEMO>PIX &amp; Cia</STMTTRN><STMTTRN><DTPOSTED>20261204<TRNAMT>1200,00</TRNAMT><FITID>2</FITID><NAME>TED</NAME></STMTTRN>'); assert.deepEqual(o.map((x) => [x.data, x.descricao, x.valor]), [['2026-12-03', 'PIX & Cia', -45.9], ['2026-12-04', 'TED', 1200]]); });
test('CSV do banco e do Excel', () => {
  const a = lerCsv('Extrato;;\nData;Histórico;Valor\n03/12/2026;"Mercado; loja 2";-1.234,56\n03/12/2026;Café;-5,00\n03/12/2026;Café;-5,00\n31/02/2026;ruim;1\n'); assert.deepEqual(a.map((x) => x.valor), [-1234.56, -5, -5]); assert.equal(a[0].descricao, 'Mercado; loja 2'); assert.equal(new Set(a.map((x) => x.chave)).size, 3);
  assert.deepEqual(lerCsv('Data,Descrição,Crédito,Débito\n2026-12-01,a,10.50,\n2026-12-02,b,,3.20').map((x) => x.valor), [10.5, -3.2]);
});
test('números e meses', () => { assert.equal(lerValor('R$ 1.234,56'), 1234.56); assert.equal(lerValor('1.500'), 1500); assert.equal(lerValor('1234.5'), 1234.5); assert.ok(Number.isNaN(lerValor('abc'))); assert.equal(somaMeses('2026-01-31', -2), '2025-11-30'); });

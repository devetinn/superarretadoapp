// Utilidades de dinheiro. Trabalhamos sempre em CENTAVOS (inteiro) internamente.

const formatadorBRL = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

/**
 * Formata um valor em centavos para string em Real (pt-BR).
 * @param {number} centavos - valor inteiro em centavos (ex.: 2490)
 * @returns {string} ex.: "R$ 24,90"
 */
export function formatarPreco(centavos) {
  return formatadorBRL.format(centavos / 100);
}

/**
 * Calcula o total (em centavos) de uma lista de itens de carrinho.
 * @param {Array<{precoCentavos: number, quantidade: number}>} itens
 * @returns {number} total em centavos
 */
export function calcularTotal(itens) {
  return itens.reduce((soma, item) => soma + item.precoCentavos * item.quantidade, 0);
}

/**
 * Conta a quantidade total de unidades no carrinho.
 * @param {Array<{quantidade: number}>} itens
 * @returns {number}
 */
export function contarItens(itens) {
  return itens.reduce((soma, item) => soma + item.quantidade, 0);
}

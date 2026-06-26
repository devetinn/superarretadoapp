import { describe, it, expect } from 'vitest';
import { formatarPreco, calcularTotal, contarItens } from './money.js';

describe('formatarPreco', () => {
  it('formata centavos em Real pt-BR', () => {
    //   = espaço não-quebrável usado pelo Intl entre "R$" e o número.
    expect(formatarPreco(2490)).toBe('R$ 24,90');
    expect(formatarPreco(189)).toBe('R$ 1,89');
    expect(formatarPreco(0)).toBe('R$ 0,00');
  });

  it('não introduz erro de ponto flutuante', () => {
    // 3 itens de R$ 0,10 = R$ 0,30 (clássico 0.1+0.1+0.1 !== 0.3 em float)
    const total = calcularTotal([{ precoCentavos: 10, quantidade: 3 }]);
    expect(formatarPreco(total)).toBe('R$ 0,30');
  });
});

describe('calcularTotal', () => {
  it('soma preço x quantidade em centavos', () => {
    const itens = [
      { precoCentavos: 2490, quantidade: 2 }, // 4980
      { precoCentavos: 749, quantidade: 1 }, // 749
      { precoCentavos: 199, quantidade: 3 }, // 597
    ];
    expect(calcularTotal(itens)).toBe(6326);
  });

  it('retorna 0 para carrinho vazio', () => {
    expect(calcularTotal([])).toBe(0);
  });
});

describe('contarItens', () => {
  it('soma as quantidades', () => {
    expect(contarItens([{ quantidade: 2 }, { quantidade: 3 }])).toBe(5);
    expect(contarItens([])).toBe(0);
  });
});

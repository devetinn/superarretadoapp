import { describe, it, expect } from 'vitest';
import { PRODUTOS, COMBOS, PRODUTOS_POR_ID, CATEGORIAS } from './catalogo.js';

describe('catálogo', () => {
  it('tem 30 produtos', () => {
    expect(PRODUTOS).toHaveLength(30);
  });

  it('todos os produtos têm id único', () => {
    const ids = PRODUTOS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('todo produto tem preço em centavos inteiro e positivo', () => {
    for (const p of PRODUTOS) {
      expect(Number.isInteger(p.precoCentavos)).toBe(true);
      expect(p.precoCentavos).toBeGreaterThan(0);
    }
  });

  it('toda categoria de produto existe na lista de categorias', () => {
    for (const p of PRODUTOS) {
      expect(CATEGORIAS).toContain(p.categoria);
    }
  });
});

describe('combos', () => {
  it('todos os itens de combo referenciam produtos existentes', () => {
    for (const combo of COMBOS) {
      for (const id of combo.itens) {
        expect(PRODUTOS_POR_ID[id], `combo "${combo.nome}" referencia id inexistente: ${id}`).toBeDefined();
      }
    }
  });
});

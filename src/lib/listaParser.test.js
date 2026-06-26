import { describe, it, expect } from 'vitest';
import {
  normalizar,
  extrairQuantidade,
  encontrarProduto,
  interpretarLista,
} from './listaParser.js';
import { PRODUTOS } from '../data/catalogo.js';

describe('normalizar', () => {
  it('remove acentos e pontuação e baixa a caixa', () => {
    expect(normalizar('Açúcar Cristal!')).toBe('acucar cristal');
    expect(normalizar('Pão Francês')).toBe('pao frances');
    expect(normalizar('  FEIJÃO  ')).toBe('feijao');
  });
});

describe('extrairQuantidade', () => {
  it('quantidade no início', () => {
    expect(extrairQuantidade('2 arroz')).toEqual({ quantidade: 2, descricao: 'arroz' });
  });
  it('quantidade com x', () => {
    expect(extrairQuantidade('3x cafe')).toEqual({ quantidade: 3, descricao: 'cafe' });
  });
  it('quantidade no fim', () => {
    expect(extrairQuantidade('cafe 4')).toEqual({ quantidade: 4, descricao: 'cafe' });
  });
  it('sem quantidade -> 1', () => {
    expect(extrairQuantidade('detergente')).toEqual({ quantidade: 1, descricao: 'detergente' });
  });
});

describe('encontrarProduto', () => {
  it('casa por termo', () => {
    expect(encontrarProduto('detergente', PRODUTOS)?.id).toBe('detergente-500ml');
  });
  it('casa sinônimo (coca -> refrigerante cola)', () => {
    expect(encontrarProduto('coca', PRODUTOS)?.id).toBe('refri-cola-2l');
  });
  it('ambíguo sem tamanho -> escolhe o mais barato (arroz 1kg)', () => {
    expect(encontrarProduto('arroz', PRODUTOS)?.id).toBe('arroz-1kg');
  });
  it('ambíguo com tamanho -> respeita o tamanho citado (arroz 5kg)', () => {
    expect(encontrarProduto('arroz 5kg', PRODUTOS)?.id).toBe('arroz-5kg');
  });
  it('produto inexistente -> null', () => {
    expect(encontrarProduto('chocolate belga', PRODUTOS)).toBeNull();
  });
});

describe('interpretarLista', () => {
  it('monta a compra e separa o que não tem', () => {
    const texto = `2 arroz 5kg
feijao
1 cafe
nutella
3 detergente`;
    const { encontrados, naoEncontrados } = interpretarLista(texto, PRODUTOS);

    const ids = encontrados.map((e) => `${e.produto.id}:${e.quantidade}`);
    expect(ids).toContain('arroz-5kg:2');
    expect(ids).toContain('cafe-250g:1');
    expect(ids).toContain('detergente-500ml:3');
    expect(encontrados.some((e) => e.produto.id.startsWith('feijao'))).toBe(true);
    expect(naoEncontrados).toContain('nutella');
  });

  it('agrega quantidade do mesmo produto em linhas diferentes', () => {
    const { encontrados } = interpretarLista('cafe\n2 cafe', PRODUTOS);
    const cafe = encontrados.find((e) => e.produto.id === 'cafe-250g');
    expect(cafe.quantidade).toBe(3);
  });

  it('aceita separação por vírgula', () => {
    const { encontrados } = interpretarLista('sal, tomate, banana', PRODUTOS);
    expect(encontrados).toHaveLength(3);
  });
});

import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { PRODUTOS_POR_ID } from '../data/catalogo.js';
import { calcularTotal, contarItens } from '../lib/money.js';

const STORAGE_KEY = 'super-arretado-carrinho';

const CartContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const existente = state[action.id];
      const quantidade = (existente?.quantidade ?? 0) + (action.quantidade ?? 1);
      return { ...state, [action.id]: { quantidade } };
    }
    case 'set': {
      const quantidade = Math.max(0, action.quantidade);
      if (quantidade === 0) {
        const { [action.id]: _removido, ...resto } = state;
        return resto;
      }
      return { ...state, [action.id]: { quantidade } };
    }
    case 'remove': {
      const { [action.id]: _removido, ...resto } = state;
      return resto;
    }
    case 'clear':
      return {};
    default:
      return state;
  }
}

// Carrega o estado inicial do localStorage (persistência — AC 6).
function carregarEstadoInicial() {
  if (typeof window === 'undefined') return {};
  try {
    const bruto = window.localStorage.getItem(STORAGE_KEY);
    if (!bruto) return {};
    const parsed = JSON.parse(bruto);
    // Filtra ids que não existem mais no catálogo.
    return Object.fromEntries(
      Object.entries(parsed).filter(([id]) => PRODUTOS_POR_ID[id]),
    );
  } catch {
    return {};
  }
}

export function CartProvider({ children }) {
  const [itensMap, dispatch] = useReducer(reducer, undefined, carregarEstadoInicial);

  // Persiste a cada mudança.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(itensMap));
    } catch {
      // Ignora falhas de storage (modo privado, cota etc.).
    }
  }, [itensMap]);

  const value = useMemo(() => {
    const itens = Object.entries(itensMap)
      .map(([id, { quantidade }]) => {
        const produto = PRODUTOS_POR_ID[id];
        return produto ? { ...produto, quantidade } : null;
      })
      .filter(Boolean);

    return {
      itens,
      totalCentavos: calcularTotal(itens),
      totalItens: contarItens(itens),
      add: (id, quantidade = 1) => dispatch({ type: 'add', id, quantidade }),
      setQuantidade: (id, quantidade) => dispatch({ type: 'set', id, quantidade }),
      remove: (id) => dispatch({ type: 'remove', id }),
      clear: () => dispatch({ type: 'clear' }),
      quantidadeDe: (id) => itensMap[id]?.quantidade ?? 0,
    };
  }, [itensMap]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart deve ser usado dentro de <CartProvider>');
  return ctx;
}

import { createContext, useContext, useState } from 'react';

// Navegação simples por estado (sem react-router para manter o bundle leve).
// Telas: 'loja' | 'lista' | 'checkout' | 'rastreamento'
const NavContext = createContext(null);

export function NavProvider({ children }) {
  const [view, setView] = useState('loja');

  const navegar = (destino) => {
    setView(destino);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return <NavContext.Provider value={{ view, navegar }}>{children}</NavContext.Provider>;
}

export function useNav() {
  const ctx = useContext(NavContext);
  if (!ctx) throw new Error('useNav deve ser usado dentro de <NavProvider>');
  return ctx;
}

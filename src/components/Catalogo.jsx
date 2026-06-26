import { useMemo, useState } from 'react';
import { PRODUTOS, CATEGORIAS } from '../data/catalogo.js';
import ProductCard from './ProductCard.jsx';

const TODOS = 'Todos';

export default function Catalogo() {
  const [categoria, setCategoria] = useState(TODOS);

  // Mostra apenas categorias que têm produtos.
  const categoriasDisponiveis = useMemo(
    () => CATEGORIAS.filter((cat) => PRODUTOS.some((p) => p.categoria === cat)),
    [],
  );

  const produtosFiltrados = useMemo(
    () => (categoria === TODOS ? PRODUTOS : PRODUTOS.filter((p) => p.categoria === categoria)),
    [categoria],
  );

  return (
    <section className="catalogo" id="catalogo">
      <h2 className="secao__titulo">Nossos produtos</h2>

      <div className="filtros" role="tablist" aria-label="Filtrar por categoria">
        {[TODOS, ...categoriasDisponiveis].map((cat) => (
          <button
            key={cat}
            className={`chip ${categoria === cat ? 'chip--ativo' : ''}`}
            onClick={() => setCategoria(cat)}
            role="tab"
            aria-selected={categoria === cat}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grade">
        {produtosFiltrados.map((produto) => (
          <ProductCard key={produto.id} produto={produto} />
        ))}
      </div>
    </section>
  );
}

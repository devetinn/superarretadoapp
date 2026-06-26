import { formatarPreco } from '../lib/money.js';
import { useCart } from '../context/CartContext.jsx';
import ProductImage from './ProductImage.jsx';

export default function ProductCard({ produto }) {
  const { add, quantidadeDe, setQuantidade } = useCart();
  const quantidade = quantidadeDe(produto.id);

  return (
    <article className="card">
      <ProductImage produto={produto} className="card__img" />
      <span className="card__categoria">{produto.categoria}</span>
      <h3 className="card__nome">{produto.nome}</h3>
      <div className="card__preco-linha">
        <span className="card__preco">{formatarPreco(produto.precoCentavos)}</span>
        <span className="card__unidade">/ {produto.unidade}</span>
      </div>

      {quantidade === 0 ? (
        <button className="btn btn--add" onClick={() => add(produto.id)}>
          Adicionar
        </button>
      ) : (
        <div className="stepper" aria-label={`Quantidade de ${produto.nome}`}>
          <button
            className="stepper__btn"
            onClick={() => setQuantidade(produto.id, quantidade - 1)}
            aria-label="Diminuir"
          >
            −
          </button>
          <span className="stepper__qtd">{quantidade}</span>
          <button
            className="stepper__btn"
            onClick={() => setQuantidade(produto.id, quantidade + 1)}
            aria-label="Aumentar"
          >
            +
          </button>
        </div>
      )}
    </article>
  );
}

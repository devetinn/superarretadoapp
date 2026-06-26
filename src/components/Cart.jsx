import { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { useNav } from '../context/NavContext.jsx';
import { formatarPreco } from '../lib/money.js';

export default function Cart() {
  const { itens, totalCentavos, totalItens, setQuantidade, remove, clear } = useCart();
  const { navegar } = useNav();
  const [aberto, setAberto] = useState(false);

  function finalizar() {
    setAberto(false);
    navegar('checkout');
  }

  return (
    <>
      <button
        className="cart-toggle"
        onClick={() => setAberto((v) => !v)}
        aria-label="Abrir carrinho"
      >
        🛒
        {totalItens > 0 && <span className="cart-toggle__badge">{totalItens}</span>}
      </button>

      {aberto && (
        <div className="cart-overlay" onClick={() => setAberto(false)}>
          <aside className="cart" onClick={(e) => e.stopPropagation()} aria-label="Carrinho">
            <header className="cart__header">
              <h2>Minha compra</h2>
              <button className="cart__fechar" onClick={() => setAberto(false)} aria-label="Fechar">
                ✕
              </button>
            </header>

            {itens.length === 0 ? (
              <p className="cart__vazio">Seu carrinho tá vazio. Bora aproveitar os preços arretados!</p>
            ) : (
              <>
                <ul className="cart__lista">
                  {itens.map((item) => (
                    <li key={item.id} className="cart__item">
                      <div className="cart__item-info">
                        <span className="cart__item-nome">{item.nome}</span>
                        <span className="cart__item-preco">
                          {formatarPreco(item.precoCentavos)} / {item.unidade}
                        </span>
                      </div>
                      <div className="stepper">
                        <button
                          className="stepper__btn"
                          onClick={() => setQuantidade(item.id, item.quantidade - 1)}
                          aria-label="Diminuir"
                        >
                          −
                        </button>
                        <span className="stepper__qtd">{item.quantidade}</span>
                        <button
                          className="stepper__btn"
                          onClick={() => setQuantidade(item.id, item.quantidade + 1)}
                          aria-label="Aumentar"
                        >
                          +
                        </button>
                      </div>
                      <span className="cart__item-subtotal">
                        {formatarPreco(item.precoCentavos * item.quantidade)}
                      </span>
                      <button
                        className="cart__item-remover"
                        onClick={() => remove(item.id)}
                        aria-label={`Remover ${item.nome}`}
                      >
                        🗑️
                      </button>
                    </li>
                  ))}
                </ul>

                <footer className="cart__footer">
                  <div className="cart__total">
                    <span>Total</span>
                    <strong>{formatarPreco(totalCentavos)}</strong>
                  </div>
                  <button className="btn btn--add cart__finalizar" onClick={finalizar}>
                    Finalizar compra
                  </button>
                  <button className="btn btn--limpar" onClick={clear}>
                    Esvaziar carrinho
                  </button>
                </footer>
              </>
            )}
          </aside>
        </div>
      )}
    </>
  );
}

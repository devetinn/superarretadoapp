import { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { useNav } from '../context/NavContext.jsx';
import { formatarPreco } from '../lib/money.js';

const TAXA_ENTREGA = 599; // R$ 5,99 (simulação)

export default function Checkout() {
  const { itens, totalCentavos } = useCart();
  const { navegar } = useNav();
  const [nome, setNome] = useState('');
  const [endereco, setEndereco] = useState('');
  const [bairro, setBairro] = useState('Benfica');
  const [pagamento, setPagamento] = useState('pix');
  const [tentou, setTentou] = useState(false);

  if (itens.length === 0) {
    return (
      <section className="checkout">
        <h2 className="secao__titulo">Finalizar compra</h2>
        <p className="lista__vazio">
          Seu carrinho está vazio. Volte à loja e escolha seus produtos arretados!
        </p>
        <button className="btn btn--add" onClick={() => navegar('loja')}>
          ← Voltar à loja
        </button>
      </section>
    );
  }

  const valido = nome.trim() && endereco.trim();
  const total = totalCentavos + TAXA_ENTREGA;

  function confirmar() {
    setTentou(true);
    if (!valido) return;
    navegar('rastreamento');
  }

  return (
    <section className="checkout">
      <h2 className="secao__titulo">Finalizar compra</h2>
      <p className="checkout__aviso">🧪 Esta é uma simulação — nenhum pagamento real é cobrado.</p>

      <div className="checkout__grid">
        <div className="checkout__form">
          <h3>Entrega</h3>
          <label className="campo">
            <span>Nome</span>
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Como podemos te chamar?"
            />
          </label>
          <label className="campo">
            <span>Endereço</span>
            <input
              type="text"
              value={endereco}
              onChange={(e) => setEndereco(e.target.value)}
              placeholder="Rua, número"
            />
          </label>
          <label className="campo">
            <span>Bairro</span>
            <input type="text" value={bairro} onChange={(e) => setBairro(e.target.value)} />
          </label>

          {tentou && !valido && (
            <p className="campo__erro">Preencha nome e endereço pra continuar.</p>
          )}

          <h3>Pagamento</h3>
          <div className="checkout__pagamentos">
            {[
              ['pix', '💠 Pix'],
              ['dinheiro', '💵 Dinheiro na entrega'],
              ['cartao', '💳 Cartão na entrega'],
            ].map(([valor, rotulo]) => (
              <label key={valor} className={`pgto ${pagamento === valor ? 'pgto--ativo' : ''}`}>
                <input
                  type="radio"
                  name="pagamento"
                  value={valor}
                  checked={pagamento === valor}
                  onChange={() => setPagamento(valor)}
                />
                {rotulo}
              </label>
            ))}
          </div>
        </div>

        <aside className="checkout__resumo">
          <h3>Resumo</h3>
          <ul className="checkout__itens">
            {itens.map((item) => (
              <li key={item.id}>
                <span>
                  {item.quantidade}x {item.nome}
                </span>
                <span>{formatarPreco(item.precoCentavos * item.quantidade)}</span>
              </li>
            ))}
          </ul>
          <div className="checkout__linha">
            <span>Subtotal</span>
            <span>{formatarPreco(totalCentavos)}</span>
          </div>
          <div className="checkout__linha">
            <span>Entrega</span>
            <span>{formatarPreco(TAXA_ENTREGA)}</span>
          </div>
          <div className="checkout__linha checkout__linha--total">
            <span>Total</span>
            <strong>{formatarPreco(total)}</strong>
          </div>
          <button className="btn btn--add checkout__confirmar" onClick={confirmar}>
            Confirmar pedido
          </button>
          <button className="btn btn--limpar" onClick={() => navegar('loja')}>
            ← Continuar comprando
          </button>
        </aside>
      </div>
    </section>
  );
}

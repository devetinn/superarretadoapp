import { COMBOS, PRODUTOS_POR_ID } from '../data/catalogo.js';
import { formatarPreco, calcularTotal } from '../lib/money.js';
import { useCart } from '../context/CartContext.jsx';

function totalDoCombo(combo) {
  const itens = combo.itens.map((id) => ({ ...PRODUTOS_POR_ID[id], quantidade: 1 }));
  return calcularTotal(itens);
}

export default function Combos() {
  const { add } = useCart();

  function adicionarCombo(combo) {
    combo.itens.forEach((id) => add(id, 1));
  }

  return (
    <section className="combos" id="combos">
      <h2 className="secao__titulo">Combos pra economizar</h2>
      <div className="combos__grade">
        {COMBOS.map((combo) => (
          <article key={combo.id} className="combo">
            <h3 className="combo__nome">{combo.nome}</h3>
            <p className="combo__chamada">{combo.chamada}</p>
            <ul className="combo__itens">
              {combo.itens.map((id) => (
                <li key={id}>{PRODUTOS_POR_ID[id]?.nome}</li>
              ))}
            </ul>
            <div className="combo__rodape">
              <span className="combo__total">{formatarPreco(totalDoCombo(combo))}</span>
              <button className="btn btn--add" onClick={() => adicionarCombo(combo)}>
                Adicionar combo
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

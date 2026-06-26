import { useState } from 'react';
import { interpretarLista } from '../lib/listaParser.js';
import { PRODUTOS } from '../data/catalogo.js';
import { useCart } from '../context/CartContext.jsx';
import { useNav } from '../context/NavContext.jsx';
import { formatarPreco, calcularTotal } from '../lib/money.js';
import ProductImage from './ProductImage.jsx';

const EXEMPLO = `2 arroz 5kg
feijão
café
1 leite
3 detergente
sabão em pó
banana
nutella`;

export default function ListaMagica() {
  const [texto, setTexto] = useState('');
  const [resultado, setResultado] = useState(null);
  const { add } = useCart();
  const { navegar } = useNav();

  function processar() {
    if (!texto.trim()) return;
    setResultado(interpretarLista(texto, PRODUTOS));
  }

  function adicionarTudoAoCarrinho() {
    resultado.encontrados.forEach(({ produto, quantidade }) => add(produto.id, quantidade));
    navegar('loja');
  }

  const totalEncontrados = resultado
    ? calcularTotal(
        resultado.encontrados.map((e) => ({
          precoCentavos: e.produto.precoCentavos,
          quantidade: e.quantidade,
        })),
      )
    : 0;

  return (
    <section className="lista">
      <h2 className="secao__titulo">📝 Lista Mágica</h2>
      <p className="lista__intro">
        Escreva sua lista como num bloco de notas — um item por linha. A gente monta sua
        compra automaticamente e avisa o que não tiver disponível.
      </p>

      <div className="lista__editor">
        <textarea
          className="lista__textarea"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder={EXEMPLO}
          rows={10}
          aria-label="Sua lista de compras"
        />
        <div className="lista__acoes">
          <button className="btn btn--add" onClick={processar} disabled={!texto.trim()}>
            OK, montar minha compra
          </button>
          <button className="btn btn--limpar" onClick={() => setTexto(EXEMPLO)}>
            Usar exemplo
          </button>
        </div>
      </div>

      {resultado && (
        <div className="lista__resultado">
          {resultado.encontrados.length > 0 && (
            <div className="lista__bloco">
              <h3 className="lista__bloco-titulo lista__bloco-titulo--ok">
                ✅ Encontramos {resultado.encontrados.length}{' '}
                {resultado.encontrados.length === 1 ? 'item' : 'itens'}
              </h3>
              <ul className="lista__itens">
                {resultado.encontrados.map(({ produto, quantidade }) => (
                  <li key={produto.id} className="lista__item">
                    <ProductImage produto={produto} className="lista__item-img" />
                    <span className="lista__item-qtd">{quantidade}x</span>
                    <span className="lista__item-nome">{produto.nome}</span>
                    <span className="lista__item-preco">
                      {formatarPreco(produto.precoCentavos * quantidade)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="lista__total">
                <span>Subtotal estimado</span>
                <strong>{formatarPreco(totalEncontrados)}</strong>
              </div>
              <button className="btn btn--add lista__add-tudo" onClick={adicionarTudoAoCarrinho}>
                Adicionar tudo ao carrinho 🛒
              </button>
            </div>
          )}

          {resultado.naoEncontrados.length > 0 && (
            <div className="lista__bloco lista__bloco--alerta">
              <h3 className="lista__bloco-titulo lista__bloco-titulo--alerta">
                ⚠️ Não temos esses itens
              </h3>
              <ul className="lista__nao-encontrados">
                {resultado.naoEncontrados.map((linha, i) => (
                  <li key={`${linha}-${i}`}>
                    <strong>{linha}</strong> — produto não disponível no Super Arretado.
                  </li>
                ))}
              </ul>
            </div>
          )}

          {resultado.encontrados.length === 0 && (
            <p className="lista__vazio">
              Nenhum item da sua lista está disponível por aqui. Tente nomes mais comuns
              (ex.: arroz, feijão, café, detergente).
            </p>
          )}
        </div>
      )}
    </section>
  );
}

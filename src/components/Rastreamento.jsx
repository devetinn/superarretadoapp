import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { useNav } from '../context/NavContext.jsx';

// Etapas da jornada de entrega (gestão de expectativa).
const ETAPAS = [
  { icone: '✅', titulo: 'Pedido confirmado', msg: 'Recebemos seu pedido! Já vamos separar tudo.' },
  { icone: '📦', titulo: 'Separando seus produtos', msg: 'Nossa equipe tá montando sua compra com carinho.' },
  { icone: '🛵', titulo: 'Saiu para entrega', msg: 'Seu motorista tá a caminho. Acompanhe abaixo!' },
  { icone: '🎉', titulo: 'Pedido entregue', msg: 'Chegou! Obrigado por comprar no Super Arretado.' },
];

// Tempos (ms) de avanço entre etapas — curtos para a demo.
const TEMPOS = [2500, 3500, 6000];

const MOTORISTA = {
  nome: 'Cícero Mototáxi',
  veiculo: 'Honda CG 160 · Vermelha',
  placa: 'PHB-2E26',
  nota: '4,9',
};

export default function Rastreamento() {
  const { clear } = useCart();
  const { navegar } = useNav();
  const [etapa, setEtapa] = useState(0);
  const [eta, setEta] = useState(18); // minutos estimados

  // Avança as etapas em sequência.
  useEffect(() => {
    const timers = [];
    let acumulado = 0;
    TEMPOS.forEach((t, i) => {
      acumulado += t;
      timers.push(setTimeout(() => setEtapa(i + 1), acumulado));
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  // Conta o ETA pra baixo enquanto não foi entregue.
  useEffect(() => {
    if (etapa >= 3) {
      setEta(0);
      return;
    }
    const id = setInterval(() => setEta((m) => (m > 1 ? m - 1 : 1)), 900);
    return () => clearInterval(id);
  }, [etapa]);

  const entregue = etapa >= 3;
  const aCaminho = etapa >= 2;

  function novaCompra() {
    clear();
    navegar('loja');
  }

  return (
    <section className="rastreio">
      <h2 className="secao__titulo">{entregue ? '🎉 Pedido entregue!' : '🛵 Acompanhe seu pedido'}</h2>

      {/* Banner de expectativa */}
      <div className={`rastreio__banner ${entregue ? 'rastreio__banner--ok' : ''}`}>
        <div className="rastreio__eta">
          {entregue ? (
            <span className="rastreio__eta-num">Entregue!</span>
          ) : (
            <>
              <span className="rastreio__eta-num">{eta}</span>
              <span className="rastreio__eta-label">min estimados</span>
            </>
          )}
        </div>
        <p className="rastreio__msg">{ETAPAS[etapa].msg}</p>
      </div>

      {/* Mapa com o motorista se movendo */}
      <div className="mapa">
        <svg viewBox="0 0 400 180" className="mapa__svg" role="img" aria-label="Mapa da entrega">
          {/* ruas de fundo */}
          <rect x="0" y="0" width="400" height="180" fill="#eaf3ec" />
          <g stroke="#d3e3d6" strokeWidth="10">
            <line x1="0" y1="60" x2="400" y2="60" />
            <line x1="0" y1="130" x2="400" y2="130" />
            <line x1="120" y1="0" x2="120" y2="180" />
            <line x1="280" y1="0" x2="280" y2="180" />
          </g>

          {/* rota */}
          <path
            id="rota"
            d="M 50 140 L 120 140 L 120 60 L 280 60 L 280 40 L 350 40"
            fill="none"
            stroke="#e8541e"
            strokeWidth="4"
            strokeDasharray="8 6"
            strokeLinecap="round"
          />

          {/* loja (origem) */}
          <g transform="translate(50,140)">
            <circle r="14" fill="#fff" stroke="#e8541e" strokeWidth="3" />
            <text x="0" y="6" fontSize="16" textAnchor="middle">🏪</text>
          </g>

          {/* casa (destino) */}
          <g transform="translate(350,40)">
            <circle r="14" fill="#fff" stroke="#1f7a3d" strokeWidth="3" />
            <text x="0" y="6" fontSize="16" textAnchor="middle">🏠</text>
          </g>

          {/* motorista */}
          {aCaminho && (
            <g>
              <text fontSize="22" textAnchor="middle">
                🛵
                {!entregue && (
                  <animateMotion dur="6s" repeatCount="1" fill="freeze" rotate="auto-reverse">
                    <mpath href="#rota" />
                  </animateMotion>
                )}
                {entregue && <animate attributeName="x" from="350" to="350" dur="0.1s" fill="freeze" />}
              </text>
            </g>
          )}
        </svg>
        {!aCaminho && <p className="mapa__aguardando">Aguardando o motorista pegar seu pedido…</p>}
      </div>

      {/* Card do motorista */}
      {aCaminho && (
        <div className="motorista">
          <div className="motorista__avatar">🧑‍🦱</div>
          <div className="motorista__info">
            <strong>{MOTORISTA.nome}</strong>
            <span>{MOTORISTA.veiculo}</span>
            <span className="motorista__placa">{MOTORISTA.placa} · ⭐ {MOTORISTA.nota}</span>
          </div>
          <div className="motorista__acoes">
            <button className="motorista__btn" aria-label="Ligar (simulação)">📞</button>
            <button className="motorista__btn" aria-label="Mensagem (simulação)">💬</button>
          </div>
        </div>
      )}

      {/* Linha do tempo */}
      <ol className="timeline">
        {ETAPAS.map((e, i) => (
          <li
            key={e.titulo}
            className={`timeline__item ${i < etapa ? 'is-done' : ''} ${i === etapa ? 'is-active' : ''}`}
          >
            <span className="timeline__icone">{i < etapa ? '✅' : e.icone}</span>
            <span className="timeline__titulo">{e.titulo}</span>
          </li>
        ))}
      </ol>

      {entregue ? (
        <button className="btn btn--add" onClick={novaCompra}>
          Fazer nova compra
        </button>
      ) : (
        <button className="btn btn--limpar" onClick={() => navegar('loja')}>
          Ver a loja enquanto espero
        </button>
      )}
    </section>
  );
}

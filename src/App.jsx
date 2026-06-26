import { CartProvider } from './context/CartContext.jsx';
import { NavProvider, useNav } from './context/NavContext.jsx';
import Catalogo from './components/Catalogo.jsx';
import Combos from './components/Combos.jsx';
import Cart from './components/Cart.jsx';
import ListaMagica from './components/ListaMagica.jsx';
import Checkout from './components/Checkout.jsx';
import Rastreamento from './components/Rastreamento.jsx';
import { FRASES_MARCA } from './data/catalogo.js';

function Header() {
  const { view, navegar } = useNav();
  return (
    <header className="topo">
      <button className="topo__marca" onClick={() => navegar('loja')} aria-label="Ir para o início">
        {/* Prefere a logo real (public/logo.png); cai no SVG fiel se ausente. */}
        <img
          className="topo__logo-img"
          src="/logo.png"
          alt="Super Arretado Atacarejo"
          onError={(e) => {
            if (!e.currentTarget.src.endsWith('/logo.svg')) {
              e.currentTarget.src = '/logo.svg';
            }
          }}
        />
      </button>

      <nav className="topo__nav">
        <button
          className={`topo__link ${view === 'loja' ? 'is-ativo' : ''}`}
          onClick={() => navegar('loja')}
        >
          Início
        </button>
        <button
          className={`topo__link ${view === 'lista' ? 'is-ativo' : ''}`}
          onClick={() => navegar('lista')}
        >
          📝 Lista Mágica
        </button>
        <Cart />
      </nav>
    </header>
  );
}

function Conteudo() {
  const { view } = useNav();

  if (view === 'lista') return <main className="conteudo"><ListaMagica /></main>;
  if (view === 'checkout') return <main className="conteudo"><Checkout /></main>;
  if (view === 'rastreamento') return <main className="conteudo"><Rastreamento /></main>;

  return (
    <>
      <section className="hero">
        <h1 className="hero__titulo">{FRASES_MARCA[0]}</h1>
        <p className="hero__sub">{FRASES_MARCA[3]}</p>
      </section>
      <main className="conteudo">
        <Combos />
        <Catalogo />
      </main>
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <NavProvider>
        <Header />
        <Conteudo />
        <footer className="rodape">
          <p>Super Arretado Atacarejo — preço bom pra fechar a compra sem aperreio.</p>
          <p className="rodape__nota">Preços por unidade/embalagem. Demo — Benfica, Fortaleza/CE.</p>
        </footer>
      </NavProvider>
    </CartProvider>
  );
}

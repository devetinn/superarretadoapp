import { useState } from 'react';

// Mostra a foto de stock do produto; se a URL falhar (offline/erro),
// cai graciosamente no emoji representativo do produto.
export default function ProductImage({ produto, className = '' }) {
  const [erro, setErro] = useState(false);

  if (erro || !produto.imagem) {
    return (
      <div className={`prod-img prod-img--fallback ${className}`} role="img" aria-label={produto.nome}>
        <span>{produto.icone || '🛒'}</span>
      </div>
    );
  }

  return (
    <div className={`prod-img ${className}`}>
      <img
        src={produto.imagem}
        alt={produto.nome}
        loading="lazy"
        onError={() => setErro(true)}
      />
    </div>
  );
}

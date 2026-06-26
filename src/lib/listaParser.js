// Lista Mágica: interpreta uma lista de compras escrita em texto livre
// (estilo bloco de notas) e casa cada linha com um produto do catálogo.
//
// Saída: { encontrados: [{ produto, quantidade, linha }], naoEncontrados: [linha] }

// Normaliza para comparação: minúsculas, sem acento, sem pontuação.
export function normalizar(s) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // remove diacríticos
    .replace(/[^a-z0-9\s]/g, ' ') // pontuação -> espaço
    .replace(/\s+/g, ' ')
    .trim();
}

// Extrai tokens de tamanho do nome do produto (ex.: "5kg", "500g", "2l", "350ml").
// Opera sobre o texto normalizado COM espaços para não colar números soltos
// (ex.: "Arroz Tipo 1 5kg" -> ["5kg"], e não "15kg").
function tokensTamanho(texto) {
  const matches = [...normalizar(texto).matchAll(/(\d+)\s?(kg|g|ml|l)\b/g)];
  return matches.map((m) => `${m[1]}${m[2]}`);
}

// Testa se `termo` aparece como palavra inteira em `texto` (evita "cola" em "chocolate").
function contemPalavra(texto, termo) {
  const t = normalizar(termo);
  if (!t) return false;
  const escapado = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(^|\\s)${escapado}(\\s|$)`).test(texto);
}

// Quebra a linha em quantidade + descrição. Aceita "2 arroz", "2x café", "arroz 2".
export function extrairQuantidade(linhaNormalizada) {
  let quantidade = 1;
  let descricao = linhaNormalizada;

  const lead = linhaNormalizada.match(/^(\d+)\s*x?\s+(.*)$/);
  if (lead) {
    quantidade = parseInt(lead[1], 10);
    descricao = lead[2];
  } else {
    const trail = linhaNormalizada.match(/^(.*?)\s+(\d+)$/);
    if (trail) {
      descricao = trail[1];
      quantidade = parseInt(trail[2], 10);
    }
  }

  if (!Number.isFinite(quantidade) || quantidade < 1) quantidade = 1;
  return { quantidade, descricao: descricao.trim() };
}

// Acha o melhor produto para uma descrição já normalizada.
export function encontrarProduto(descricao, produtos) {
  if (!descricao) return null;

  const candidatos = produtos.filter((p) => {
    const porTermo = p.termos.some((t) => contemPalavra(descricao, t));
    const porNome = normalizar(p.nome)
      .split(' ')
      .some((palavra) => palavra.length >= 4 && contemPalavra(descricao, palavra));
    return porTermo || porNome;
  });

  if (candidatos.length === 0) return null;
  if (candidatos.length === 1) return candidatos[0];

  // Desempate: tamanho citado na linha > termo mais específico > menor preço.
  const pontuar = (p) => {
    const tamanhoBate = tokensTamanho(p.nome).some((tk) =>
      descricao.replace(/\s+/g, '').includes(tk),
    );
    const melhorTermo = Math.max(
      0,
      ...p.termos.filter((t) => contemPalavra(descricao, t)).map((t) => normalizar(t).length),
    );
    return { tamanhoBate, melhorTermo, preco: p.precoCentavos };
  };

  return [...candidatos].sort((a, b) => {
    const pa = pontuar(a);
    const pb = pontuar(b);
    if (pa.tamanhoBate !== pb.tamanhoBate) return pa.tamanhoBate ? -1 : 1;
    if (pa.melhorTermo !== pb.melhorTermo) return pb.melhorTermo - pa.melhorTermo;
    return pa.preco - pb.preco; // mais barato como padrão (atacarejo)
  })[0];
}

// Interpreta a lista inteira.
export function interpretarLista(texto, produtos) {
  const linhas = texto
    .split(/[\n,;]+/)
    .map((l) => l.trim())
    .filter(Boolean);

  const encontrados = [];
  const naoEncontrados = [];

  for (const linha of linhas) {
    const { quantidade, descricao } = extrairQuantidade(normalizar(linha));
    const produto = encontrarProduto(descricao, produtos);
    if (produto) {
      // Agrega quantidade se o mesmo produto aparecer em linhas diferentes.
      const existente = encontrados.find((e) => e.produto.id === produto.id);
      if (existente) {
        existente.quantidade += quantidade;
      } else {
        encontrados.push({ produto, quantidade, linha });
      }
    } else {
      naoEncontrados.push(linha);
    }
  }

  return { encontrados, naoEncontrados };
}

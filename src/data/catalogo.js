// Catálogo do Super Arretado Atacarejo.
// Fonte de verdade: docs/reference/catalogo-produtos.md
// IMPORTANTE: preços em CENTAVOS (inteiro) para evitar imprecisão de ponto flutuante.
//
// Campos por produto:
//  - imagem: URL de foto de stock (loremflickr, estável via ?lock). Se falhar, cai no `icone`.
//  - icone:  emoji de fallback exibido quando a imagem não carrega (offline/erro).
//  - termos: sinônimos/variações usados pelo matcher da "Lista Mágica".

// Gera URL de foto de stock estável (mesma imagem sempre, graças ao lock).
const foto = (keyword, lock) => `https://loremflickr.com/400/300/${keyword}?lock=${lock}`;

export const CATEGORIAS = [
  'Mercearia',
  'Bebidas',
  'Higiene',
  'Limpeza',
  'Hortifruti',
  'Bazar',
  'Frios',
  'Congelados',
  'Padaria',
  'Laticínios',
];

export const PRODUTOS = [
  { id: 'arroz-5kg', nome: 'Arroz Tipo 1 5kg', categoria: 'Mercearia', unidade: 'pacote', precoCentavos: 2490, icone: '🍚', imagem: foto('rice', 1), termos: ['arroz'] },
  { id: 'arroz-1kg', nome: 'Arroz Tipo 1 1kg', categoria: 'Mercearia', unidade: 'pacote', precoCentavos: 549, icone: '🍚', imagem: foto('rice', 2), termos: ['arroz'] },
  { id: 'feijao-1kg', nome: 'Feijão Carioca 1kg', categoria: 'Mercearia', unidade: 'pacote', precoCentavos: 749, icone: '🫘', imagem: foto('beans', 3), termos: ['feijao', 'feijao carioca'] },
  { id: 'feijao-500g', nome: 'Feijão Carioca 500g', categoria: 'Mercearia', unidade: 'pacote', precoCentavos: 429, icone: '🫘', imagem: foto('beans', 4), termos: ['feijao', 'feijao carioca'] },
  { id: 'macarrao-500g', nome: 'Macarrão Espaguete 500g', categoria: 'Mercearia', unidade: 'pacote', precoCentavos: 349, icone: '🍝', imagem: foto('spaghetti', 5), termos: ['macarrao', 'espaguete', 'massa', 'miojo'] },
  { id: 'cafe-250g', nome: 'Café Torrado 250g', categoria: 'Mercearia', unidade: 'pacote', precoCentavos: 899, icone: '☕', imagem: foto('coffee', 6), termos: ['cafe'] },
  { id: 'acucar-1kg', nome: 'Açúcar Cristal 1kg', categoria: 'Mercearia', unidade: 'pacote', precoCentavos: 469, icone: '🍬', imagem: foto('sugar', 7), termos: ['acucar'] },
  { id: 'sal-1kg', nome: 'Sal 1kg', categoria: 'Mercearia', unidade: 'pacote', precoCentavos: 189, icone: '🧂', imagem: foto('salt', 8), termos: ['sal'] },
  { id: 'oleo-soja-900ml', nome: 'Óleo de Soja 900ml', categoria: 'Mercearia', unidade: 'garrafa', precoCentavos: 749, icone: '🛢️', imagem: foto('cooking,oil', 9), termos: ['oleo', 'oleo de soja'] },
  { id: 'refri-cola-2l', nome: 'Refrigerante Cola 2L', categoria: 'Bebidas', unidade: 'garrafa', precoCentavos: 799, icone: '🥤', imagem: foto('soda,cola', 10), termos: ['refrigerante', 'refri', 'cola', 'coca'] },
  { id: 'agua-15l', nome: 'Água Mineral 1,5L', categoria: 'Bebidas', unidade: 'garrafa', precoCentavos: 199, icone: '💧', imagem: foto('water,bottle', 11), termos: ['agua', 'agua mineral'] },
  { id: 'suco-po', nome: 'Suco em pó', categoria: 'Bebidas', unidade: 'sachê', precoCentavos: 129, icone: '🧃', imagem: foto('juice,powder', 12), termos: ['suco', 'suco em po', 'tang'] },
  { id: 'sabonete-90g', nome: 'Sabonete 90g', categoria: 'Higiene', unidade: 'unidade', precoCentavos: 179, icone: '🧼', imagem: foto('soap,bar', 13), termos: ['sabonete'] },
  { id: 'shampoo-350ml', nome: 'Shampoo 350ml', categoria: 'Higiene', unidade: 'unidade', precoCentavos: 1190, icone: '🧴', imagem: foto('shampoo', 14), termos: ['shampoo', 'xampu'] },
  { id: 'creme-dental-90g', nome: 'Creme dental 90g', categoria: 'Higiene', unidade: 'unidade', precoCentavos: 499, icone: '🪥', imagem: foto('toothpaste', 15), termos: ['creme dental', 'pasta de dente', 'pasta dental', 'dentifricio'] },
  { id: 'agua-sanitaria-1l', nome: 'Água Sanitária 1L', categoria: 'Limpeza', unidade: 'unidade', precoCentavos: 299, icone: '🧴', imagem: foto('bleach,cleaning', 16), termos: ['agua sanitaria', 'candida', 'qboa', 'cloro'] },
  { id: 'detergente-500ml', nome: 'Detergente 500ml', categoria: 'Limpeza', unidade: 'unidade', precoCentavos: 199, icone: '🧴', imagem: foto('dish,soap', 17), termos: ['detergente'] },
  { id: 'sabao-po-500g', nome: 'Sabão em pó 500g', categoria: 'Limpeza', unidade: 'pacote', precoCentavos: 599, icone: '🧺', imagem: foto('laundry,detergent', 18), termos: ['sabao em po', 'sabao', 'omo'] },
  { id: 'banana-prata-kg', nome: 'Banana Prata 1kg', categoria: 'Hortifruti', unidade: 'kg', precoCentavos: 599, icone: '🍌', imagem: foto('banana', 19), termos: ['banana'] },
  { id: 'tomate-kg', nome: 'Tomate 1kg', categoria: 'Hortifruti', unidade: 'kg', precoCentavos: 799, icone: '🍅', imagem: foto('tomato', 20), termos: ['tomate'] },
  { id: 'batata-inglesa-kg', nome: 'Batata inglesa 1kg', categoria: 'Hortifruti', unidade: 'kg', precoCentavos: 649, icone: '🥔', imagem: foto('potato', 21), termos: ['batata', 'batata inglesa'] },
  { id: 'papel-aluminio-75m', nome: 'Papel Alumínio 7,5m', categoria: 'Bazar', unidade: 'unidade', precoCentavos: 499, icone: '🪙', imagem: foto('aluminum,foil', 22), termos: ['papel aluminio', 'aluminio', 'papel alumínio'] },
  { id: 'esponja-multiuso', nome: 'Esponja multiuso', categoria: 'Bazar', unidade: 'unidade', precoCentavos: 149, icone: '🧽', imagem: foto('sponge', 23), termos: ['esponja', 'bucha'] },
  { id: 'mussarela-200g', nome: 'Queijo Mussarela 200g', categoria: 'Frios', unidade: 'bandeja', precoCentavos: 990, icone: '🧀', imagem: foto('mozzarella,cheese', 24), termos: ['mussarela', 'mozzarella', 'queijo'] },
  { id: 'presunto-200g', nome: 'Presunto 200g', categoria: 'Frios', unidade: 'bandeja', precoCentavos: 790, icone: '🍖', imagem: foto('ham', 25), termos: ['presunto'] },
  { id: 'frango-inteiro-kg', nome: 'Frango inteiro', categoria: 'Congelados', unidade: 'kg', precoCentavos: 1299, icone: '🍗', imagem: foto('chicken,raw', 26), termos: ['frango', 'frango inteiro', 'galinha'] },
  { id: 'coxa-sobrecoxa-kg', nome: 'Coxa e sobrecoxa', categoria: 'Congelados', unidade: 'kg', precoCentavos: 1099, icone: '🍗', imagem: foto('chicken,thigh', 27), termos: ['coxa', 'sobrecoxa', 'coxa e sobrecoxa'] },
  { id: 'pao-hamburguer', nome: 'Pão de hambúrguer', categoria: 'Padaria', unidade: 'pacote', precoCentavos: 549, icone: '🍔', imagem: foto('hamburger,bun', 28), termos: ['pao de hamburguer', 'pao hamburguer'] },
  { id: 'pao-frances-kg', nome: 'Pão francês', categoria: 'Padaria', unidade: 'kg', precoCentavos: 990, icone: '🥖', imagem: foto('bread,baguette', 29), termos: ['pao', 'pao frances', 'paozinho'] },
  { id: 'leite-integral-1l', nome: 'Leite Integral 1L', categoria: 'Laticínios', unidade: 'caixa', precoCentavos: 549, icone: '🥛', imagem: foto('milk', 30), termos: ['leite'] },
];

// Combos — referenciam produtos por id.
export const COMBOS = [
  {
    id: 'cesta-basica-enxuta',
    nome: 'Cesta básica enxuta',
    chamada: 'O essencial pra não faltar nada em casa.',
    itens: ['arroz-5kg', 'feijao-1kg', 'cafe-250g', 'acucar-1kg', 'macarrao-500g', 'oleo-soja-900ml'],
  },
  {
    id: 'compra-rotina',
    nome: 'Compra de rotina',
    chamada: 'Pra repor o dia a dia sem aperreio.',
    itens: ['sabonete-90g', 'creme-dental-90g', 'detergente-500ml', 'agua-sanitaria-1l', 'pao-frances-kg', 'leite-integral-1l', 'banana-prata-kg'],
  },
  {
    id: 'cesta-fim-de-mes',
    nome: 'Cesta "fim de mês"',
    chamada: 'Reforço quando o mês aperta.',
    itens: ['arroz-5kg', 'feijao-1kg', 'frango-inteiro-kg', 'macarrao-500g', 'detergente-500ml', 'sabao-po-500g'],
  },
];

export const FRASES_MARCA = [
  'Preço arretado de verdade.',
  'Economia que cabe no bolso.',
  'Preço bom pra fechar a compra sem aperreio.',
  'Feito pra quem quer comprar bem e gastar menos.',
];

// Índice id -> produto, útil para combos e carrinho.
export const PRODUTOS_POR_ID = PRODUTOS.reduce((acc, p) => {
  acc[p.id] = p;
  return acc;
}, {});

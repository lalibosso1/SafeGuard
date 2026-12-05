// =========================
// Produtos
// =========================
const produtos = [
  { id: 1, nome: "REFRIGERANTE COCA-COLA GARRAFA 200ML", ean: "78908901", preco_unit: 5.5 },
  { id: 2, nome: "ARROZ GUIN 1KG TIPO 1", ean: "768421500003", preco_unit: 12.0 },
  { id: 3, nome: "CHÁ PRETO ICE TEA PÊSSEGO LEÃO GARRAFA 1L", ean: "7891098040992", preco_unit: 7.0 },
  { id: 4, nome: "BISCOITO RECHEADO TRIO 90G", ean: "7891012345678", preco_unit: 3.5 },
  { id: 5, nome: "CAFÉ SOLÚVEL 50G", ean: "7891054321098", preco_unit: 8.0 }
];

// =========================
// Usuários / Lojistas
// =========================
const usuarios = [
  { user_id: 1, nome: "Loja Norte", tipo: "retailer", email: "norte@lojista.com" },
  { user_id: 2, nome: "Loja Sul", tipo: "retailer", email: "sul@lojista.com" },
  { user_id: 3, nome: "Loja Sudeste", tipo: "retailer", email: "sudeste@lojista.com" },
  { user_id: 4, nome: "Distribuidor Central", tipo: "wholesaler", email: "distribuidor@wh.com" }
];

// =========================
// Relacionamento Produtos <-> Lojistas
// =========================
const wholesaler_products = [
  { id: 1, wholesaler_id: 4, product_id: 1 },
  { id: 2, wholesaler_id: 4, product_id: 2 },
  { id: 3, wholesaler_id: 4, product_id: 3 },
  { id: 4, wholesaler_id: 4, product_id: 4 },
  { id: 5, wholesaler_id: 4, product_id: 5 }
];

// =========================
// Estoque por lojista
// =========================
const retailer_stock = [
  { stock_id: 1, retailer_id: 1, product_id: 1, quantidade: 100 },
  { stock_id: 2, retailer_id: 1, product_id: 2, quantidade: 50 },
  { stock_id: 3, retailer_id: 1, product_id: 3, quantidade: 70 },
  { stock_id: 4, retailer_id: 2, product_id: 1, quantidade: 80 },
  { stock_id: 5, retailer_id: 2, product_id: 2, quantidade: 60 },
  { stock_id: 6, retailer_id: 2, product_id: 4, quantidade: 40 },
  { stock_id: 7, retailer_id: 3, product_id: 1, quantidade: 120 },
  { stock_id: 8, retailer_id: 3, product_id: 3, quantidade: 90 },
  { stock_id: 9, retailer_id: 3, product_id: 5, quantidade: 30 }
];

// =========================
// Vendas realizadas
// =========================
const vendas = [
  { venda_id: 1, retailer_id: 1, product_id: 1, quantidade: 20, data: "2025-10-01T10:00:00" },
  { venda_id: 2, retailer_id: 1, product_id: 2, quantidade: 10, data: "2025-10-02T11:00:00" },
  { venda_id: 3, retailer_id: 2, product_id: 1, quantidade: 15, data: "2025-10-03T14:30:00" },
  { venda_id: 4, retailer_id: 2, product_id: 4, quantidade: 5, data: "2025-10-05T09:20:00" },
  { venda_id: 5, retailer_id: 3, product_id: 1, quantidade: 25, data: "2025-10-07T13:10:00" },
  { venda_id: 6, retailer_id: 3, product_id: 3, quantidade: 18, data: "2025-10-08T15:00:00" },
  { venda_id: 7, retailer_id: 1, product_id: 3, quantidade: 12, data: "2025-10-10T16:00:00" },
  { venda_id: 8, retailer_id: 2, product_id: 2, quantidade: 8, data: "2025-10-12T12:45:00" },
  { venda_id: 9, retailer_id: 3, product_id: 5, quantidade: 10, data: "2025-10-14T11:30:00" }
];

// =========================
// Insights / Observações
// =========================
const insights = [
  { insight_id: 1, wholesaler_id: 4, product_id: 1, mensagem: "Venda alta na região Sudeste" },
  { insight_id: 2, wholesaler_id: 4, product_id: 2, mensagem: "Produto com estoque baixo no Norte" },
  { insight_id: 3, wholesaler_id: 4, product_id: 3, mensagem: "Demanda média, manter promoção" },
  { insight_id: 4, wholesaler_id: 4, product_id: 4, mensagem: "Estoque estável" },
  { insight_id: 5, wholesaler_id: 4, product_id: 5, mensagem: "Venda baixa, considerar desconto" }
];

// =========================
// Relação Wholesaler <-> Lojistas
// =========================
const wholesaler_retailers = [
  { id: 1, wholesaler_id: 4, retailer_id: 1 },
  { id: 2, wholesaler_id: 4, retailer_id: 2 },
  { id: 3, wholesaler_id: 4, retailer_id: 3 }
];

export {
  produtos,
  usuarios,
  wholesaler_products,
  retailer_stock,
  vendas,
  insights,
  wholesaler_retailers
};

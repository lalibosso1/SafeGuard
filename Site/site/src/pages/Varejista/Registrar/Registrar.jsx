import { useState } from "react";
import * as XLSX from "xlsx";
import { Link } from "react-router-dom";
import Sidebar from "../../../components/Sidebar/Sidebar";
import { produtos, usuarios, wholesaler_products, insights, wholesaler_retailers } from "../../../data/MockData.js";
import "./Registrar.css";

export default function Registrar() {
  const [produto, setProduto] = useState(produtos[0]);
  const [quantidade, setQuantidade] = useState(10);

  const [registros, setRegistros] = useState(
    JSON.parse(localStorage.getItem("vendas")) || []
  );

  function registrarVenda() {
    if (!quantidade || quantidade < 1) return alert("Quantidade inválida");

    const novaVenda = {
      product_id: produto.id,
      quantidade,
      data: new Date().toLocaleString("pt-BR")
    };

    const atualizado = [...registros, novaVenda];
    setRegistros(atualizado);
    localStorage.setItem("vendas", JSON.stringify(atualizado));

    alert("✅ Venda registrada com sucesso!");
    setQuantidade(10);
  }

  function limparRegistros() {
    if (confirm("Tem certeza que quer apagar tudo?")) {
      setRegistros([]);
      localStorage.removeItem("vendas");
    }
  }

  function gerarExcel() {
    if (registros.length === 0) {
      alert("Nenhum registro de venda, gerando dados fictícios mesmo assim.");
    }

    // --- Vendas convertidas para exportação ---
    const retailer_sales = registros.map((r, idx) => ({
      sale_id: idx + 1,
      retailer_id: 2, // ex: Bob
      product_id: r.product_id,
      quantity: r.quantidade,
      sale_date: r.data
    }));

    // --- Produtos para exportação ---
    const products = produtos.map(p => ({
      product_id: p.id,
      name: p.nome,
      sku: `SKU-${p.id.toString().padStart(4, "0")}`,
      unit_price: 5 + p.id // preço fictício
    }));

    // --- Estoque do lojista ---
    const retailer_stock = produtos.map(p => ({
      stock_id: p.id,
      retailer_id: 2,
      product_id: p.id,
      quantity: p.estoque
    }));

    // --- Criar workbook e abas ---
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(usuarios), "Users");
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(products), "Products");
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(wholesaler_products), "Wholesaler_Products");
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(retailer_stock), "Retailer_Stock");
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(retailer_sales), "Retailer_Sales");
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(insights), "Insights");
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(wholesaler_retailers), "Wholesaler_Retailers");

    // --- Salvar arquivo ---
    XLSX.writeFile(wb, "mock_db_com_vendas.xlsx");
  }

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar />
      <div className="registrar-container">
        <h2>Registrar venda</h2>

        <label>Produto:</label>
        <div className="produto-input">
          <select
            value={produto.id}
            onChange={(e) =>
              setProduto(produtos.find((p) => p.id === Number(e.target.value)))
            }
          >
            {produtos.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nome}
              </option>
            ))}
          </select>
          <span className="vezes">x</span>
          <input
            type="number"
            min="1"
            className="qtd-input"
            value={quantidade}
            onChange={(e) => setQuantidade(Number(e.target.value))}
          />
        </div>

        <p className="estoque-info">Quantidade em estoque: {produto.estoque}</p>

        <button className="btn-registrar" onClick={registrarVenda}>
          Registrar
        </button>
        <button className="btn-gerar-excel" onClick={gerarExcel}>
          Gerar Excel
        </button>
        <button className="btn-limpar" onClick={limparRegistros}>
          Limpar Registros
        </button>

        <Link to="/lojista/lista-produtos" className="editar-produtos">
          Produtos vendidos
        </Link>
      </div>
    </div>
  );
}

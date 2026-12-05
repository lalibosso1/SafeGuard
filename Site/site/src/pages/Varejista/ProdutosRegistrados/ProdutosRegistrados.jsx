import { useState, useEffect } from "react";
import Sidebar from "../../../components/Sidebar/Sidebar";
import Search from "../../../assets/images/search.png";
import { produtos } from "../../../data/MockData.js";
import "./ProdutosRegistrados.css"

export default function ProdutosRegistrados() {
  const [registros, setRegistros] = useState(
    JSON.parse(localStorage.getItem("vendas")) || []
  );
  const [searchTerm, setSearchTerm] = useState("");

  const produtosVendidos = registros
  .map((venda, idx) => {
    const produto = produtos.find((p) => p.id === venda.product_id);
    if (!produto) {
      console.warn("Produto não encontrado para venda:", venda);
      return null; // ignora vendas sem produto correspondente
    }
    return {
      id: produto.id.toString().padStart(4, "0"),
      slug: produto.nome,
      ean: produto.ean,
      vendas: venda.quantidade.toString(),
      data: venda.data
    };
  })
  .filter(Boolean); // remove os nulos


  const filteredVendas = produtosVendidos.filter(
    (item) =>
      item.slug.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.ean.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    setRegistros(JSON.parse(localStorage.getItem("vendas")) || []);
  }, []);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div className="produtos-container">
        <h1>Produtos Vendidos</h1>
        <div className="barra-de-pesquisa">
          <img src={Search} alt="Buscar" />
          <input
            type="text"
            placeholder="Buscar por ID, nome ou EAN..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <table className="tabela-produtos">
          <thead>
            <tr>
              <th>ID</th>
              <th>Produto</th>
              <th>EAN</th>
              <th>Quantidade</th>
              <th>Data</th>
            </tr>
          </thead>
          <tbody>
            {filteredVendas.length > 0 ? (
              filteredVendas.map((v) => (
                <tr key={v.id + v.data}>
                  <td>{v.id}</td>
                  <td>{v.slug}</td>
                  <td>{v.ean}</td>
                  <td>{v.vendas}</td>
                  <td>{v.data}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: "center", color: "#777" }}>
                  Nenhum produto encontrado
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

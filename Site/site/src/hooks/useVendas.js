import { useState, useEffect } from "react";

export default function useVendas() {
  const [vendas, setVendas] = useState([]);

  // Carrega vendas do localStorage
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("vendas")) || [];
    setVendas(data);
  }, []);

  // Adiciona uma nova venda
  function registrarVenda(novaVenda) {
    const atualizado = [...vendas, novaVenda];
    setVendas(atualizado);
    localStorage.setItem("vendas", JSON.stringify(atualizado));
  }

  // Limpa todas as vendas
  function limparVendas() {
    setVendas([]);
    localStorage.removeItem("vendas");
  }

  return { vendas, registrarVenda, limparVendas };
}

import { useState } from "react";
import "./ChatMockup.css";

export default function ChatMockup() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  function handleSend(e) {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { text: input, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    // Resposta "mockada" automática
    setTimeout(() => {
      const botMessage = { text: gerarResposta(input), sender: "bot" };
      setMessages((prev) => [...prev, botMessage]);
    }, 600);
  }

  function gerarResposta(texto) {
    texto = texto.toLowerCase();
    if (texto.includes("oi")) return "Oi! Tudo bem?";
    if (texto.includes("como vai")) return "Estou ótimo! E você?";
    if (texto.includes("tchau")) return "Tchau! Até logo 👋";
    return "Não entendi 🤔";
  }

  return (
    <div className="chat-container">
      <div className="chat-header">WhatsApp Mockup</div>

      <div className="chat-messages">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.sender === "user" ? "user" : "bot"}`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <form className="chat-input-area" onSubmit={handleSend}>
        <input
          type="text"
          placeholder="Digite uma mensagem..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}

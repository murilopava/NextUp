import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

export default function EnterQueue() {
  const [fornecedor, setFornecedor] = useState("");
  const [enviado, setEnviado] = useState(false);

  async function enviar() {
    const res = await fetch(`${API_URL}/entries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fornecedor }),
    });

    if (res.ok) setEnviado(true);
  }

  if (enviado) return <p>Você está na fila!</p>;

  return (
    <div>
      <input
        value={fornecedor}
        onChange={(e) => setFornecedor(e.target.value)}
      />
      <button onClick={enviar}>Entrar na fila</button>
    </div>
  );
}

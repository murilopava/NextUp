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

  if (enviado)
    return (
      <div className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center p-6 text-center">
        <p className="text-2xl font-bold text-green-600">Você está na fila!</p>
        <p className="mt-2 text-slate-600">
          Aguarde ser chamado pelo conferente.
        </p>
      </div>
    );

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center p-6">
      <h1 className="mb-1 text-2xl font-bold text-slate-900">Entrar na fila</h1>
      <p className="mb-6 text-slate-600">Informe o nome do seu fornecedor.</p>
      <input
        value={fornecedor}
        onChange={(e) => setFornecedor(e.target.value)}
        placeholder="Ex: Jeprimar"
        className="mb-4 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
      />
      <button
        onClick={enviar}
        disabled={!fornecedor.trim()}
        className="rounded-xl bg-indigo-600 py-3 text-base font-semibold text-white disabled:opacity-40"
      >
        Entrar na fila
      </button>
    </div>
  );
}

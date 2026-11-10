import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

export default function Login() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  async function entrar(e: FormEvent) {
    e.preventDefault();
    setErro("");

    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ usuario, senha }),
    });
    const data = await res.json();

    if (!res.ok) {
      setErro(data.error ?? "Erro ao entrar");
      return;
    }

    localStorage.setItem("nextup:token", data.token);
    navigate("/painel");
  }

  return (
    <form
      onSubmit={entrar}
      className="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-4 p-6"
    >
      <h1 className="text-2xl font-bold text-slate-900">NextUp</h1>
      <input
        placeholder="Usuário"
        value={usuario}
        onChange={(e) => setUsuario(e.target.value)}
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
      />
      <input
        type="password"
        placeholder="Senha"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
      />
      <button
        type="submit"
        className="rounded-xl bg-indigo-600 py-3 text-base font-semibold text-white"
      >
        Entrar
      </button>
      {erro && <p className="text-center text-sm text-red-600">{erro}</p>}
    </form>
  );
}

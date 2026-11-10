import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getRanking } from "../services/userService";

export default function Ranking() {
  const { data: ranking, isLoading } = useQuery({
    queryKey: ["ranking"],
    queryFn: getRanking,
    refetchInterval: 10000,
  });

  return (
    <div className="mx-auto min-h-screen max-w-md bg-slate-50 p-4">
      <Link to="/painel" className="text-sm font-medium text-slate-600">
        ← Voltar ao painel
      </Link>
      <h1 className="mb-4 mt-3 text-lg font-bold text-slate-900">Ranking</h1>

      {isLoading && <p className="text-slate-500">Carregando...</p>}

      <ol className="space-y-3">
        {ranking?.map((r, i) => (
          <li
            key={r.nome}
            className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm"
          >
            <span className="w-6 text-center text-lg font-bold text-indigo-600">
              {i + 1}
            </span>
            <div className="flex-1">
              <p className="font-semibold text-slate-900">{r.nome}</p>
              <p className="text-xs text-slate-500">Nível {r.nivel}</p>
            </div>
            <span className="text-sm font-medium text-slate-700">
              {r.xp} XP
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

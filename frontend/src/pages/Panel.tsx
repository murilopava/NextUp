import { Link, useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { listEntries, callEntry, finishEntry } from "../services/entryService";
import { getMe } from "../services/userService";
import { BellRing, CheckCircle2, LogOut, Trophy } from "lucide-react";

const statusStyle = {
  PENDENTE: "bg-amber-100 text-amber-800",
  CHAMADO: "bg-blue-100 text-blue-800",
  FINALIZADO: "bg-green-100 text-green-800",
};

export default function Panel() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: entries, isLoading } = useQuery({
    queryKey: ["entries"],
    queryFn: listEntries,
    refetchInterval: 4000,
  });

  const { data: me } = useQuery({ queryKey: ["me"], queryFn: getMe });

  const refresh = () =>
    queryClient.invalidateQueries({ queryKey: ["entries"] });

  const call = useMutation({ mutationFn: callEntry, onSuccess: refresh });

  const finish = useMutation({
    mutationFn: finishEntry,
    onSuccess: () => {
      refresh();
      queryClient.invalidateQueries({ queryKey: ["me"] });
      queryClient.invalidateQueries({ queryKey: ["ranking"] });
    },
  });

  function sair() {
    localStorage.removeItem("nextup:token");
    navigate("/login");
  }

  return (
    <div className="mx-auto min-h-screen max-w-md bg-slate-50 p-4">
      <header className="mb-4 flex items-center justify-between">
        <Link
          to="/ranking"
          className="flex items-center gap-1 text-sm font-medium text-slate-600"
        >
          <Trophy size={18} /> Ranking
        </Link>
        <button
          onClick={sair}
          className="flex items-center gap-1 text-sm text-slate-500"
        >
          <LogOut size={18} /> Sair
        </button>
      </header>

      {me && (
        <section className="mb-6 rounded-2xl bg-white p-4 shadow-sm">
          <div className="flex items-baseline justify-between">
            <p className="font-semibold text-slate-900">{me.nome}</p>
            <p className="text-sm font-medium text-indigo-600">
              Nível {me.nivel}
            </p>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-indigo-500 transition-all"
              style={{ width: `${me.xp % 100}%` }}
            />
          </div>
          <p className="mt-1 text-xs text-slate-500">{me.xp % 100}/100 XP</p>
        </section>
      )}

      <h1 className="mb-3 text-lg font-bold text-slate-900">Fila</h1>

      {isLoading && <p className="text-slate-500">Carregando...</p>}
      {entries?.length === 0 && (
        <p className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-slate-500">
          Nenhum fornecedor na fila.
        </p>
      )}

      <ul className="space-y-3">
        {entries?.map((entry) => (
          <li
            key={entry.id}
            className="flex items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm"
          >
            <div>
              <p className="font-semibold text-slate-900">{entry.fornecedor}</p>
              <p className="text-xs text-slate-500">
                Chegou às{" "}
                {new Date(entry.horarioChegada).toLocaleTimeString("pt-BR", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
              <span
                className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${statusStyle[entry.status]}`}
              >
                {entry.status}
              </span>
            </div>

            {entry.status === "PENDENTE" && (
              <button
                onClick={() => call.mutate(entry.id)}
                className="flex items-center gap-1 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white active:bg-indigo-700 cursor-pointer"
              >
                <BellRing size={18} /> Chamar
              </button>
            )}
            {entry.status === "CHAMADO" && (
              <button
                onClick={() => finish.mutate(entry.id)}
                className="flex items-center gap-1 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white active:bg-green-700"
              >
                <CheckCircle2 size={18} /> Finalizar
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

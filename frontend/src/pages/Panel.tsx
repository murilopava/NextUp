import { Link, useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { listEntries, callEntry, finishEntry } from "../services/entryService";
import { getMe } from "../services/userService";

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
    <div>
      <button onClick={sair}>Sair</button>
      <Link to="/ranking">Ver ranking</Link>

      {me && (
        <div>
          <p>
            {me.nome} · Nível {me.nivel}
          </p>
          <progress value={me.xp % 100} max={100} />
          <p>{me.xp % 100}/100 XP</p>
        </div>
      )}

      <h1>Fila</h1>
      {isLoading && <p>Carregando...</p>}
      {entries?.length === 0 && <p>Nenhum fornecedor na fila.</p>}

      <ul>
        {entries?.map((entry) => (
          <li key={entry.id}>
            {entry.fornecedor} ({entry.status})
            {entry.status === "AGUARDANDO" && (
              <button onClick={() => call.mutate(entry.id)}>Chamar</button>
            )}
            {entry.status === "CHAMADO" && (
              <button onClick={() => finish.mutate(entry.id)}>Finalizar</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

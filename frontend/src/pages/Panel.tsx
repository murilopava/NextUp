import { useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { listEntries, callEntry, finishEntry } from "../services/entryService";

export default function Panel() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: entries, isLoading } = useQuery({
    queryKey: ["entries"],
    queryFn: listEntries,
    refetchInterval: 4000,
  });

  const refresh = () =>
    queryClient.invalidateQueries({ queryKey: ["entries"] });
  const call = useMutation({ mutationFn: callEntry, onSuccess: refresh });
  const finish = useMutation({ mutationFn: finishEntry, onSuccess: refresh });

  function sair() {
    localStorage.removeItem("nextup:token");
    navigate("/login");
  }

  return (
    <div>
      <button onClick={sair}>Sair</button>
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

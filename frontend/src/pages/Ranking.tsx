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
    <div>
      <Link to="/painel">← Voltar ao painel</Link>
      <h1>Ranking</h1>

      {isLoading && <p>Carregando...</p>}

      <ol>
        {ranking?.map((r) => (
          <li key={r.nome}>
            {r.nome} · nível {r.nivel} ({r.xp} XP)
          </li>
        ))}
      </ol>
    </div>
  );
}

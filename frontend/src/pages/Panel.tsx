import { useNavigate } from "react-router-dom";

export default function Panel() {
  const navigate = useNavigate();

  function sair() {
    localStorage.removeItem("nextup:token");
    navigate("/login");
  }

  return (
    <div>
      <h1>Painel</h1>
      <button onClick={sair}>Sair</button>
    </div>
  );
}

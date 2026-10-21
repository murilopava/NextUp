import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import EnterQueue from "./pages/enterQueue";
import Login from "./pages/Login";
import Panel from "./pages/Panel";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/entrar" element={<EnterQueue />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/painel"
          element={
            <ProtectedRoute>
              <Panel />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

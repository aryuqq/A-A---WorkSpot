import { useState } from "react";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <AuthProvider>
      <div className="app-layout">
        <Navbar currentPage={page} onNavigate={setPage} />
        <main className="app-main">
          {page === "login" ? <Login onSuccess={() => setPage("home")} /> : <Home />}
        </main>
      </div>
    </AuthProvider>
  );
}
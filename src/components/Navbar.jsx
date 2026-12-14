import { useAuth } from "../context/AuthContext";

export default function Navbar({ onNavigate, currentPage }) {
  const { user, logout } = useAuth();

  async function handleLogout() {
    await logout();
    onNavigate("home");
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => onNavigate("home")}>
        WorkSpot
      </div>

      <div className="navbar-actions">
        {user ? (
          <>
            <span className="navbar-user">{user.email}</span>
            <button className="btn-secondary" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <button
            className="btn-primary"
            onClick={() => onNavigate(currentPage === "login" ? "home" : "login")}
          >
            {currentPage === "login" ? "Inapoi la Harta" : "Login"}
          </button>
        )}
      </div>
    </nav>
  );
}
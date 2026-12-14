import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Login({ onSuccess }) {
  const { login, register } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      if (isRegister) {
        await register(email, password, displayName);
      } else {
        await login(email, password);
      }
      onSuccess();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>{isRegister ? "Creeaza cont" : "Autentificare"}</h2>

        {error && <div className="auth-error">{error}</div>}

        {isRegister && (
          <input
            type="text"
            placeholder="Nume"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            required
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Parola (min. 6 caractere)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={6}
          required
        />

        <button className="btn-primary" type="submit" disabled={submitting}>
          {submitting ? "Se proceseaza..." : isRegister ? "Inregistrare" : "Login"}
        </button>

        <p className="auth-toggle">
          {isRegister ? "Ai deja cont? " : "Nu ai cont? "}
          <span onClick={() => setIsRegister(!isRegister)}>
            {isRegister ? "Autentifica-te" : "Inregistreaza-te"}
          </span>
        </p>
      </form>
    </div>
  );
}
import { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";

export default function ForgotPassword() {
  const [error, setError] = useState("");
  const [sentTo, setSentTo] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    const email = new FormData(e.target).get("email").trim();
    setError("");
    setBusy(true);
    try {
      await api("/auth/forgot-password", { method: "POST", body: { email } });
      setSentTo(email);
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  if (sentTo) {
    return (
      <main className="wrap auth">
        <div className="auth-card">
          <h1>Check your email</h1>
          <p>If an account uses <strong>{sentTo}</strong>, we've sent a link to reset the password. It works for 30 minutes.</p>
          <p className="meta">Nothing yet? Look in your spam folder, or wait a minute and try again.</p>
          <Link className="btn" to="/login" style={{ textAlign: "center" }}>Back to log in</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="wrap auth">
      <form className="auth-card" onSubmit={onSubmit}>
        <h1>Forgot your password?</h1>
        <p className="meta">Enter the email you signed up with and we'll send you a link to choose a new password.</p>
        <label>Email<input name="email" type="email" required maxLength={120} autoComplete="email" /></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn" type="submit" disabled={busy}>{busy ? "Sending…" : "Send reset link"}</button>
        <p className="meta">Signed up with a phone number only? Contact the Yen Con team and they'll reset it for you.</p>
        <p><Link className="verified" to="/login">Back to log in</Link></p>
      </form>
    </main>
  );
}

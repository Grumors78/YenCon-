import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { api } from "../api.js";
import PasswordInput from "../components/PasswordInput.jsx";

export default function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get("token") || "";
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    setError("");
    if (f.get("password") !== f.get("again")) return setError("The two passwords don't match.");
    setBusy(true);
    try {
      await api("/auth/reset-password", { method: "POST", body: { token, password: f.get("password") } });
      setDone(true);
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  if (done) {
    return (
      <main className="wrap auth">
        <div className="auth-card">
          <h1>Password changed</h1>
          <p className="form-ok" role="status">You can now log in with your new password.</p>
          <Link className="btn" to="/login" style={{ textAlign: "center" }}>Log in</Link>
        </div>
      </main>
    );
  }

  if (!token) {
    return (
      <main className="wrap auth">
        <div className="auth-card">
          <h1>Link not valid</h1>
          <p>This reset link is incomplete. Ask for a new one.</p>
          <Link className="btn" to="/forgot-password" style={{ textAlign: "center" }}>Get a new link</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="wrap auth">
      <form className="auth-card" onSubmit={onSubmit}>
        <h1>Choose a new password</h1>
        <label>New password<PasswordInput name="password" required minLength={8} maxLength={72} autoComplete="new-password" /></label>
        <label>Repeat new password<PasswordInput name="again" required minLength={8} maxLength={72} autoComplete="new-password" /></label>
        {error && (
          <p className="form-error" role="alert">
            {error} {/invalid or has expired/.test(error) && <Link className="verified" to="/forgot-password">Get a new link</Link>}
          </p>
        )}
        <button className="btn" type="submit" disabled={busy}>{busy ? "Saving…" : "Change password"}</button>
      </form>
    </main>
  );
}

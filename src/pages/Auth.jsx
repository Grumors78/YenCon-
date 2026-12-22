import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import CartLoader from "../components/CartLoader.jsx";
import PasswordInput from "../components/PasswordInput.jsx";
import HeroBagArt from "../components/HeroBagArt.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Auth({ mode }) {
  const isSignup = mode === "signup";
  const navigate = useNavigate();
  const { state } = useLocation();
  const { login, signup } = useAuth();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    setError("");
    setBusy(true);
    try {
      const user = isSignup
        ? await signup({ name: f.get("name"), login: f.get("login"), password: f.get("password") })
        : await login(f.get("login"), f.get("password"));
      const from = typeof state?.from === "string" && /^\/(?!\/)/.test(state.from) ? state.from : null; // only paths inside this site
      navigate(from || (user.role === "vendor" ? "/dashboard" : "/"), { replace: true });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <main className="wrap auth">
      {busy && (
        <CartLoader
          overlay
          label={isSignup ? "Creating your account…" : "Signing you in…"}
          sublabel="Please hold on a moment"
        />
      )}
      <div className="auth-split">
        <section className="auth-brand-panel" aria-hidden="true">
          <div className="auth-brand-wordmark">Yen<span>Con</span></div>
          <h2>Buy and sell with trusted local vendors</h2>
          <p>Save your favourite items, track price drops, and chat directly on WhatsApp.</p>
          <HeroBagArt compact />
        </section>
        <form className="auth-card" onSubmit={onSubmit}>
          <h1>{isSignup ? "Create your account" : "Log in"}</h1>
          <p className="auth-sub">
            {isSignup
              ? "Join Yen Con to save products, get price alerts, and open your own shop."
              : "Welcome back. Log in to save products and chat with sellers."}
          </p>

          {isSignup && (
            <label>
              Full name
              <input name="name" required minLength={2} maxLength={80} autoComplete="name" placeholder="Your name" />
            </label>
          )}

          <label>
            Email or phone
            <input name="login" required autoComplete="username" placeholder="you@example.com" />
          </label>

          <label>
            Password
            <PasswordInput
              name="password"
              required
              minLength={8}
              maxLength={72}
              placeholder={isSignup ? "At least 8 characters" : "Your password"}
              autoComplete={isSignup ? "new-password" : "current-password"}
            />
            {isSignup && <span className="hint">Use 8 or more characters.</span>}
          </label>

          {!isSignup && <Link className="auth-forgot" to="/forgot-password">Forgot password?</Link>}
          {isSignup && (
            <p className="auth-terms">
              By creating an account you agree to the Yen Con terms and privacy policy.
            </p>
          )}
          {error && <p className="form-error" role="alert">{error}</p>}

          <button className="btn full" type="submit" disabled={busy}>
            {busy ? "Please wait…" : isSignup ? "Create account" : "Log in"}
          </button>

          <p className="auth-alt">{isSignup ? "Already have an account?" : "New to Yen Con?"}</p>
          <Link className="btn ghost full" to={isSignup ? "/login" : "/signup"} state={state}>
            {isSignup ? "Log in" : "Create an account"}
          </Link>
        </form>
      </div>
    </main>
  );
}

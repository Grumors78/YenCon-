import { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import BackButton from "../components/BackButton.jsx";
import { Icon } from "../icons.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { SUPPORT_TOPICS, supportWhatsAppLink } from "../support.js";

export default function Support() {
  const { user } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sentTo, setSentTo] = useState("");
  const [length, setLength] = useState(0);

  async function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    setError("");
    setBusy(true);
    try {
      await api("/support", {
        method: "POST",
        body: {
          name: user ? undefined : f.get("name"),
          email: user?.email ? undefined : f.get("email"),
          category: f.get("category"),
          subject: f.get("subject"),
          message: f.get("message"),
          website: f.get("website"), // hidden field: real people leave it empty
        },
      });
      setSentTo(user?.email || String(f.get("email")).trim());
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  if (sentTo) {
    return (
      <main className="wrap support">
        <div className="support-card center">
          <h1>Message sent</h1>
          <p>Thank you. We'll reply to <strong>{sentTo}</strong> as soon as we can.</p>
          <Link className="btn" to="/">Back to home</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="wrap support">
      <div className="dash-head support-head">
        <div className="inline-page-head">
          <BackButton />
          <h1>Help &amp; support</h1>
        </div>
        <p className="meta">Reach the Yen Con team on WhatsApp or send us an email message.</p>
      </div>

      <div className="support-grid">
        <section className="support-card support-wa-card">
          <h2>Chat with us on WhatsApp</h2>
          <p className="meta">The quickest way to get help. Tap the button and your message is ready to send.</p>
          <a className="btn wa full" href={supportWhatsAppLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="chat" size={18} /> Chat on WhatsApp
          </a>
        </section>

        <form className="support-card auth-card" onSubmit={onSubmit}>
          <h2>Or send us a message</h2>
          <p className="meta">We will reply by email.</p>

          {!user && (
            <label>
              Your name
              <input name="name" required minLength={2} maxLength={80} autoComplete="name" placeholder="Your name" />
            </label>
          )}
          {!user?.email && (
            <label>
              Email address
              <input name="email" type="email" required maxLength={120} autoComplete="email" placeholder="you@example.com" />
              <span className="hint">{user ? "Your account has no email yet, so tell us where to reply." : "This is where we'll send our reply."}</span>
            </label>
          )}
          <label>
            What is it about?
            <select name="category" required defaultValue="">
              <option value="" disabled>Choose one</option>
              {SUPPORT_TOPICS.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <label>
            Subject
            <input name="subject" required minLength={3} maxLength={100} placeholder="Short summary" />
          </label>
          <label>
            Message
            <textarea
              name="message"
              required
              minLength={10}
              maxLength={2000}
              placeholder="Tell us a bit more"
              onChange={(e) => setLength(e.target.value.length)}
            />
            <span className="hint right num">{length}/2000</span>
          </label>
          <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="btn full" type="submit" disabled={busy}>{busy ? "Sending…" : "Send message"}</button>
        </form>
      </div>
    </main>
  );
}

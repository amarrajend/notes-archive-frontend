import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import client, { apiError } from '../api/client.js';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await client.post('/auth/register', {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
      });
      setDone(true);
      setTimeout(() => navigate('/login'), 1200);
    } catch (err) {
      setError(apiError(err, 'Registration failed'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-md mx-auto pt-8">
      <p className="label mb-3">Begin</p>
      <h1 className="font-serif text-5xl leading-tight mb-2">
        Open an <span className="italic">account</span>
      </h1>
      <p className="text-ink-soft mb-10 max-w-prose">
        Three fields. We use your email for one-time codes — no password to remember.
      </p>

      {done ? (
        <div className="surface px-5 py-6 text-center">
          <p className="label text-rust mb-2">Welcome</p>
          <p className="font-serif text-xl italic">Redirecting to sign in…</p>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-5">
          <div>
            <label className="label block mb-2">Full name</label>
            <input
              autoFocus
              type="text"
              value={form.name}
              onChange={set('name')}
              placeholder="Ada Lovelace"
              className="field"
              required
              maxLength={120}
            />
          </div>
          <div>
            <label className="label block mb-2">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={set('email')}
              placeholder="ada@example.com"
              className="field"
              required
              maxLength={180}
            />
          </div>
          <div>
            <label className="label block mb-2">Phone</label>
            <input
              type="tel"
              inputMode="numeric"
              pattern="\d{10}"
              value={form.phone}
              onChange={set('phone')}
              placeholder="10 digits"
              className="field"
              required
              maxLength={10}
            />
            <p className="font-mono text-[10px] text-ink-faint mt-1.5">
              Exactly ten digits, no spaces or dashes.
            </p>
          </div>

          {error && <p className="font-mono text-xs text-rust">{error}</p>}

          <button type="submit" className="btn-primary w-full" disabled={busy}>
            {busy ? 'Creating…' : 'Create account'}
          </button>
        </form>
      )}

      <div className="divider my-12" />

      <p className="text-ink-soft text-center">
        Already have an account?{' '}
        <Link to="/login" className="text-ink underline decoration-rust underline-offset-4 hover:text-rust">
          Sign in
        </Link>
      </p>
    </div>
  );
}

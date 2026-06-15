import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import client, { apiError } from '../api/client.js';
import { useAuth } from '../auth/AuthContext.jsx';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const from = location.state?.from?.pathname || '/';

  const [step, setStep] = useState('identifier');  // 'identifier' | 'code'
  const [identifier, setIdentifier] = useState('');
  const [code, setCode] = useState('');
  const [devOtp, setDevOtp] = useState(null);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const requestOtp = async (e) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const { data } = await client.post('/auth/request-otp', {
        identifier: identifier.trim(),
      });
      setDevOtp(data.devOtp || null);  // present when backend runs in dev mode
      setStep('code');
    } catch (err) {
      setError(apiError(err, 'Failed to request OTP'));
    } finally {
      setBusy(false);
    }
  };

  const verifyOtp = async (e) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const { data } = await client.post('/auth/verify-otp', {
        identifier: identifier.trim(),
        code: code.trim(),
      });
      login(data);
      navigate(from, { replace: true });
    } catch (err) {
      setError(apiError(err, 'Invalid OTP'));
    } finally {
      setBusy(false);
    }
  };

  const reset = () => {
    setStep('identifier');
    setCode('');
    setDevOtp(null);
    setError(null);
  };

  return (
    <div className="max-w-md mx-auto pt-8">
      <p className="label mb-3">{step === 'identifier' ? 'Chapter I' : 'Chapter II'}</p>
      <h1 className="font-serif text-5xl leading-tight mb-2">
        {step === 'identifier' ? (
          <>Sign in</>
        ) : (
          <>Check your <span className="italic">inbox</span></>
        )}
      </h1>
      <p className="text-ink-soft mb-10 max-w-prose">
        {step === 'identifier'
          ? 'A one-time code will be sent to your registered email.'
          : `We sent a six-digit code. It expires in five minutes.`}
      </p>

      {step === 'identifier' ? (
        <form onSubmit={requestOtp} className="space-y-5">
          <div>
            <label className="label block mb-2">Email or phone</label>
            <input
              autoFocus
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="you@example.com or 9999999999"
              className="field"
              required
            />
          </div>
          {error && <p className="font-mono text-xs text-rust">{error}</p>}
          <button type="submit" className="btn-primary w-full" disabled={busy}>
            {busy ? 'Sending…' : 'Send one-time code'}
          </button>
        </form>
      ) : (
        <form onSubmit={verifyOtp} className="space-y-5">
          {devOtp && (
            <div className="surface px-4 py-3 border-rust/40 bg-rust/5">
              <p className="label text-rust">Dev mode</p>
              <p className="font-mono text-sm mt-1">
                Auto-filled OTP: <span className="font-medium">{devOtp}</span>
              </p>
            </div>
          )}
          <div>
            <label className="label block mb-2">Six-digit code</label>
            <input
              autoFocus
              inputMode="numeric"
              pattern="\d*"
              maxLength={8}
              value={code || devOtp || ''}
              onChange={(e) => setCode(e.target.value)}
              placeholder="······"
              className="field text-center text-2xl tracking-[0.5em] font-mono"
              required
            />
          </div>
          {error && <p className="font-mono text-xs text-rust">{error}</p>}
          <div className="flex gap-3">
            <button type="button" onClick={reset} className="btn-ghost">
              Back
            </button>
            <button type="submit" className="btn-primary flex-1" disabled={busy}>
              {busy ? 'Verifying…' : 'Verify & enter'}
            </button>
          </div>
        </form>
      )}

      <div className="divider my-12" />

      <p className="text-ink-soft text-center">
        New here?{' '}
        <Link to="/register" className="text-ink underline decoration-rust underline-offset-4 hover:text-rust">
          Register an account
        </Link>
      </p>
    </div>
  );
}

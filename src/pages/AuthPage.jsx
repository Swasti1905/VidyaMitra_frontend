import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useAuth } from '../hooks/useAuth';

const baseForm = {
  full_name: '',
  email: '',
  password: '',
  role: 'student',
};

export default function AuthPage({ mode = 'login' }) {
  const [form, setForm] = useState(baseForm);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login, signup, loading } = useAuth();

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    try {
      if (mode === 'signup') {
        await signup(form);
      } else {
        await login({ email: form.email, password: form.password });
      }
      navigate('/');
    } catch (requestError) {
      setError(requestError.response?.data?.detail || 'Unable to complete the request');
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(244,63,94,0.22),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.18),transparent_30%)]" />
      <div className="relative grid w-full max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="glass-card hidden rounded-[2.5rem] p-10 shadow-panel lg:block">
          <p className="text-sm uppercase tracking-[0.35em] text-emerald-300">VIDYAMITRA PLATFORM</p>
          <h1 className="hero-text mt-6 max-w-xl text-6xl font-bold leading-tight text-white">
            Build a sharper career strategy with AI-native guidance.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            Upload resumes, uncover missing skills, rehearse interviews, and generate focused learning paths from one coordinated dashboard.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {['Resume parsing', 'Gap mapping', 'Interview feedback'].map((item) => (
              <div key={item} className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="glass-card rounded-[2.5rem] p-8 shadow-panel md:p-10">
          <p className="text-sm uppercase tracking-[0.35em] text-rose-300">{mode === 'signup' ? 'Create account' : 'Welcome back'}</p>
          <h2 className="hero-text mt-5 text-4xl font-bold text-white">
            {mode === 'signup' ? 'Start your AI-guided career workspace' : 'Sign in to your dashboard'}
          </h2>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            {mode === 'signup' ? (
              <input
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-rose-400"
                placeholder="Full name"
                value={form.full_name}
                onChange={(event) => setForm((current) => ({ ...current, full_name: event.target.value }))}
              />
            ) : null}

            <input
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-rose-400"
              placeholder="Email address"
              type="email"
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            />

            <input
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-rose-400"
              placeholder="Password"
              type="password"
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
            />

            {mode === 'signup' ? (
              <select
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-rose-400"
                value={form.role}
                onChange={(event) => setForm((current) => ({ ...current, role: event.target.value }))}
              >
                <option value="student">Student</option>
                <option value="professional">Professional</option>
              </select>
            ) : null}

            {error ? <p className="rounded-2xl bg-rose-500/10 px-4 py-3 text-sm text-rose-200">{error}</p> : null}

            <button
              type="submit"
              className="w-full rounded-2xl bg-rose-500 px-4 py-3 font-semibold text-white transition hover:bg-rose-400"
            >
              {loading ? 'Please wait...' : mode === 'signup' ? 'Create account' : 'Sign in'}
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-400">
            {mode === 'signup' ? 'Already have an account?' : 'Need an account?'}{' '}
            <a className="font-semibold text-emerald-300" href={mode === 'signup' ? '/login' : '/signup'}>
              {mode === 'signup' ? 'Sign in' : 'Create one'}
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}

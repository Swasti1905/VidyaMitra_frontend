import { BriefcaseBusiness, FileText, GraduationCap, LayoutDashboard, LogOut, MessagesSquare, Radar } from 'lucide-react';
import { NavLink } from 'react-router-dom';

import { useAuth } from '../hooks/useAuth';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/resume', label: 'Resume Lab', icon: FileText },
  { to: '/skills', label: 'Skill Gaps', icon: Radar },
  { to: '/career', label: 'Career Paths', icon: BriefcaseBusiness },
  { to: '/interview', label: 'Mock Interview', icon: MessagesSquare },
  { to: '/learning', label: 'Learning Map', icon: GraduationCap },
];

export default function AppShell({ title, subtitle, children }) {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-halo px-4 py-5 text-slate-100 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="glass-card rounded-[2rem] p-6 shadow-panel">
          <div className="mb-10">
            <p className="hero-text text-2xl font-bold uppercase tracking-[0.2em] text-rose-300">VidyaMitra</p>
            <p className="mt-3 text-sm text-slate-400">AI-led resume intelligence, career guidance, and interview preparation.</p>
          </div>

          <div className="mb-8 rounded-3xl bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Active profile</p>
            <p className="mt-3 text-lg font-semibold">{user?.full_name}</p>
            <p className="text-sm text-slate-400">{user?.role}</p>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                      isActive ? 'bg-rose-500 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  <Icon size={18} />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={logout}
            className="mt-10 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-rose-400 hover:text-white"
          >
            <LogOut size={16} />
            Sign out
          </button>
        </aside>

        <main className="space-y-6">
          <header className="glass-card rounded-[2rem] px-6 py-8 shadow-panel md:px-8">
            <p className="text-xs uppercase tracking-[0.35em] text-emerald-300">Career command center</p>
            <h1 className="hero-text mt-4 text-3xl font-bold text-white md:text-5xl">{title}</h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">{subtitle}</p>
          </header>

          {children}
        </main>
      </div>
    </div>
  );
}

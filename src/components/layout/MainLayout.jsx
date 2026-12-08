import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, ShieldCheck, LogOut, LogIn, UserCircle2 } from 'lucide-react';
import { NAV_ITEMS } from '../../app/navigation';
import { useAuth } from '../../features/auth/AuthContext';
import { ROLE_LABELS, canAccessAdmin } from '../../features/permissions/rbac';

export default function MainLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/');
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Buka menu navigasi"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <Link to="/" className="flex items-center gap-2.5">
              <img
                src="/assets/logos/bem-ft-ust-placeholder.svg"
                alt="Logo Placeholder BEM FT UST"
                className="h-9 w-9 rounded-lg object-contain"
              />
              <div>
                <div className="text-sm font-bold tracking-tight text-slate-900">E-BEM FT UST</div>
                <div className="text-[11px] text-slate-500">Fakultas Teknik • Fondasi Fase 2</div>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            {user ? (
              <>
                {canAccessAdmin(user) && (
                  <Link
                    to="/admin"
                    className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    <ShieldCheck className="h-4 w-4" /> Admin
                  </Link>
                )}
                <div className="hidden md:flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs">
                  <UserCircle2 className="h-4 w-4 text-brand-500" />
                  <span className="font-medium text-slate-800">{user.full_name}</span>
                  <span className="rounded bg-brand-100 px-1.5 py-0.5 text-[10px] font-semibold text-brand-700">
                    {ROLE_LABELS[user.role] || user.role}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <LogOut className="h-4 w-4" /> Keluar
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-500 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-brand-600"
              >
                <LogIn className="h-4 w-4" /> Masuk
              </Link>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-7xl flex-1 gap-6 px-4 py-6 sm:px-6">
        <aside
          className={`${
            mobileOpen ? 'fixed inset-0 z-40 bg-slate-900/40 lg:static lg:bg-transparent' : 'hidden lg:block'
          } lg:w-64 lg:shrink-0`}
          onClick={() => setMobileOpen(false)}
        >
          <nav
            className="h-full w-72 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-3 shadow-sm lg:h-auto lg:w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-2 px-3 pt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Menu Ekosistem
            </div>
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.key}>
                  <NavLink
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition ${
                        isActive
                          ? 'bg-brand-50 text-brand-700'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] font-semibold text-slate-400">{item.phase}</span>
                  </NavLink>
                </li>
              ))}
              {canAccessAdmin(user) && (
                <li>
                  <NavLink
                    to="/admin"
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition ${
                        isActive ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
                      }`
                    }
                  >
                    <span>Dashboard Admin</span>
                    <span className="text-[10px] font-semibold text-emerald-500">Aktif</span>
                  </NavLink>
                </li>
              )}
            </ul>
          </nav>
        </aside>

        <main className="min-w-0 flex-1">{children}</main>
      </div>

      <footer className="border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500">
        E-BEM Fakultas Teknik Universitas Sarjanawiyata Tamansiswa • Didukung oleh GitHub &amp; Netlify
      </footer>
    </div>
  );
}

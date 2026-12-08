import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cpu, ShieldCheck, GraduationCap, ArrowRight, CheckCircle2 } from 'lucide-react';
import { apiRequest } from '../../services/apiClient';
import { LoadingState, ErrorState } from '../../components/feedback/StateViews';

export default function HomePage() {
  const [programs, setPrograms] = useState([]);
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadData() {
    setLoading(true);
    setError('');
    try {
      const [progRes, healthRes] = await Promise.all([
        apiRequest('/api/study-programs'),
        apiRequest('/api/health')
      ]);
      setPrograms(progRes.data || []);
      setHealth(healthRes);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-brand-700 to-accent-600 p-6 text-white shadow-lg sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
          <Cpu className="h-3.5 w-3.5" /> Fondasi Sistem Fase 2 • GitHub &amp; Netlify
        </div>
        <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
          E-BEM Fakultas Teknik UST
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-200">
          Ekosistem digital terpadu untuk pelayanan mahasiswa, tata kelola organisasi BEM,
          informasi akademik, pengembangan karier, dan karya teknik mahasiswa UST.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/register"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-slate-900 hover:bg-slate-100"
          >
            Daftar Akun Mahasiswa <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/portal-kampus"
            className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/20"
          >
            Buka Portal Kampus
          </Link>
        </div>
      </section>

      {loading ? (
        <LoadingState message="Memeriksa kesiapan backend Netlify &amp; data program studi..." />
      ) : error ? (
        <ErrorState message={error} onRetry={loadData} />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <GraduationCap className="h-5 w-5 text-brand-500" />
              Empat Program Studi Wajib
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Data master program studi yang dimuat langsung dari backend Netlify:
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {programs.map((p) => (
                <li
                  key={p.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800"
                >
                  <span>{p.name}</span>
                  <span className="rounded bg-brand-100 px-1.5 py-0.5 text-[10px] text-brand-700">{p.code}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <ShieldCheck className="h-5 w-5 text-emerald-600" />
              Status Fondasi Backend
            </div>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                API Netlify Functions aktif ({health?.service})
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Penyimpanan aktif: <span className="font-semibold">{health?.storage}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Autentikasi scrypt + Cookie HttpOnly + RBAC 10 Role siap digunakan
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

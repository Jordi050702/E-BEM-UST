import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { useAuth } from '../../features/auth/AuthContext';
import { apiRequest } from '../../services/apiClient';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [programs, setPrograms] = useState([]);
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    student_number: '',
    study_program_code: 'TI',
    password: '',
    bootstrap_key: ''
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    apiRequest('/api/study-programs')
      .then((res) => setPrograms(res.data || []))
      .catch(() => {});
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register(form);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2 text-lg font-bold text-slate-900">
        <UserPlus className="h-5 w-5 text-brand-500" /> Daftar Akun Portal
      </div>
      <p className="mt-1 text-xs text-slate-500">
        Mendukung seluruh 4 program studi Fakultas Teknik UST.
      </p>

      {error && (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
        <div>
          <label className="block text-xs font-semibold text-slate-700">Nama Lengkap</label>
          <input
            type="text"
            required
            value={form.full_name}
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700">Email</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-slate-700">NIM (Opsional)</label>
            <input
              type="text"
              value={form.student_number}
              onChange={(e) => setForm({ ...form, student_number: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">Program Studi</label>
            <select
              value={form.study_program_code}
              onChange={(e) => setForm({ ...form, study_program_code: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              {(programs.length > 0 ? programs : [
                { code: 'TI', name: 'Teknik Industri' },
                { code: 'TIF', name: 'Teknik Informatika' },
                { code: 'TS', name: 'Teknik Sipil' },
                { code: 'TM', name: 'Teknik Mesin' }
              ]).map((p) => (
                <option key={p.code} value={p.code}>{p.name}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700">Password (min. 8 karakter)</label>
          <input
            type="password"
            required
            minLength={8}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500">
            Bootstrap Key Super Admin (Kosongkan jika mendaftar sebagai Mahasiswa)
          </label>
          <input
            type="password"
            value={form.bootstrap_key}
            onChange={(e) => setForm({ ...form, bootstrap_key: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-brand-500 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-50"
        >
          {submitting ? 'Mendaftarkan...' : 'Buat Akun'}
        </button>
      </form>

      <p className="mt-4 text-center text-xs text-slate-500">
        Sudah punya akun?{' '}
        <Link to="/login" className="font-semibold text-brand-600 hover:underline">
          Masuk di sini
        </Link>
      </p>
    </div>
  );
}

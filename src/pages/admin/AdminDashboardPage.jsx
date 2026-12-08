import React, { useEffect, useState } from 'react';
import { ShieldCheck, Users } from 'lucide-react';
import { apiRequest } from '../../services/apiClient';
import { useAuth } from '../../features/auth/AuthContext';
import { ROLE_LABELS } from '../../features/permissions/rbac';
import { LoadingState, ErrorState } from '../../components/feedback/StateViews';

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadUsers() {
    setLoading(true);
    setError('');
    try {
      const res = await apiRequest('/api/admin/users');
      setUsers(res.data || []);
      setRoles(res.available_roles || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  async function handleRoleChange(userId, newRole) {
    try {
      await apiRequest('/api/admin/users', {
        method: 'PATCH',
        body: JSON.stringify({ user_id: userId, role: newRole })
      });
      await loadUsers();
    } catch (err) {
      alert(err.message);
    }
  }

  if (loading) return <LoadingState message="Memuat data admin dari backend..." />;
  if (error) return <ErrorState message={error} onRetry={loadUsers} />;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <ShieldCheck className="h-5 w-5 text-emerald-600" /> Dashboard Admin (RBAC Terproteksi Backend)
        </div>
        <p className="mt-1 text-xs text-slate-500">
          Login sebagai <span className="font-semibold">{user?.full_name}</span> ({ROLE_LABELS[user?.role] || user?.role}).
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-900">
          <Users className="h-4 w-4 text-brand-500" /> Manajemen Pengguna &amp; Role ({users.length})
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2 pr-4">Nama</th>
                <th className="py-2 pr-4">Email</th>
                <th className="py-2 pr-4">Prodi</th>
                <th className="py-2 pr-4">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="py-2.5 pr-4 font-semibold text-slate-800">{u.full_name}</td>
                  <td className="py-2.5 pr-4 text-slate-600">{u.email}</td>
                  <td className="py-2.5 pr-4 text-slate-600">{u.study_program_name}</td>
                  <td className="py-2.5 pr-4">
                    {user?.role === 'super_admin' ? (
                      <select
                        value={u.role}
                        onChange={(e) => handleRoleChange(u.id, e.target.value)}
                        className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs"
                      >
                        {roles.map((r) => (
                          <option key={r} value={r}>{ROLE_LABELS[r] || r}</option>
                        ))}
                      </select>
                    ) : (
                      <span>{ROLE_LABELS[u.role] || u.role}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

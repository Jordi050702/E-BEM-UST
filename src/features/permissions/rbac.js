export const ROLE_LABELS = {
  pengunjung: 'Pengunjung',
  mahasiswa: 'Mahasiswa',
  alumni: 'Alumni',
  pengurus_bem: 'Pengurus BEM',
  admin_divisi: 'Admin Divisi',
  sekretaris: 'Sekretaris',
  bendahara: 'Bendahara',
  ketua: 'Ketua BEM',
  wakil_ketua: 'Wakil Ketua BEM',
  super_admin: 'Super Admin'
};

export function canAccessAdmin(user) {
  if (!user) return false;
  return ['ketua', 'wakil_ketua', 'super_admin'].includes(user.role);
}

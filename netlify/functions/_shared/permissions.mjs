export const ROLES = [
  'pengunjung',
  'mahasiswa',
  'alumni',
  'pengurus_bem',
  'admin_divisi',
  'sekretaris',
  'bendahara',
  'ketua',
  'wakil_ketua',
  'super_admin'
];

export const ROLE_PERMISSIONS = {
  pengunjung: ['public:read'],
  mahasiswa: ['public:read', 'service:create', 'service:read_own', 'event:register', 'career:read'],
  alumni: ['public:read', 'career:read', 'alumni:profile_own'],
  pengurus_bem: ['public:read', 'service:read_own', 'internal:read', 'internal:tasks', 'event:manage'],
  admin_divisi: ['public:read', 'internal:read', 'internal:write', 'event:manage', 'content:manage'],
  sekretaris: ['public:read', 'internal:read', 'internal:admin_letters', 'internal:meetings', 'content:manage'],
  bendahara: ['public:read', 'internal:read', 'finance:read', 'finance:write'],
  ketua: ['public:read', 'internal:read', 'internal:approve', 'finance:read', 'admin:overview'],
  wakil_ketua: ['public:read', 'internal:read', 'internal:approve', 'finance:read', 'admin:overview'],
  super_admin: ['*']
};

export function hasPermission(role, requiredPermission) {
  const perms = ROLE_PERMISSIONS[role] || [];
  if (perms.includes('*')) return true;
  return perms.includes(requiredPermission);
}

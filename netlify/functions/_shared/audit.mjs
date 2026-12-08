import crypto from 'node:crypto';
import { getCollection, setCollection } from './store.mjs';

export async function recordAuditLog({ actorUserId = null, action, resourceType, resourceId = null, metadata = {} }) {
  const logs = await getCollection('audit_logs', []);
  const entry = {
    id: crypto.randomUUID(),
    actor_user_id: actorUserId,
    action,
    resource_type: resourceType,
    resource_id: resourceId,
    metadata_redacted: metadata,
    created_at: new Date().toISOString()
  };
  const updated = [entry, ...logs].slice(0, 500);
  await setCollection('audit_logs', updated);
}

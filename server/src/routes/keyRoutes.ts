import { Router, Request, Response } from 'express';
import crypto from 'crypto';
import { db } from '../db.js';

const router = Router();

// GET /api/keys - List all keys for project (never returns keyHash or raw plaintext)
router.get('/', (req: Request, res: Response) => {
  const projectId = req.query.projectId as string | undefined;
  const keys = (projectId ? db.apiKeys.filter(k => k.projectId === projectId) : db.apiKeys)
    .map(k => ({
      id: k.id,
      projectId: k.projectId,
      name: k.name,
      keyPrefix: k.keyPrefix,
      scopes: k.scopes,
      environment: k.environment || 'production',
      expiresAt: k.expiresAt || null,
      rotatedFromKeyId: k.rotatedFromKeyId || null,
      revoked: k.revoked,
      createdAt: k.createdAt,
      lastUsedAt: k.lastUsedAt,
    }));

  res.json({ keys });
});

// POST /api/keys - Generate a new cryptographic API key
router.post('/', (req: Request, res: Response) => {
  const {
    name = 'API Key',
    projectId = db.projects[0]?.id,
    scopes = ['*'],
    environment,
    expiresInDays,
  } = req.body;

  const project = db.projects.find(p => p.id === projectId) || db.projects[0];
  const resolvedEnv = environment || project?.environment || 'production';

  const plaintextKey = db.generatePlainApiKey();
  const keyHash = db.hashApiKey(plaintextKey);
  const keyPrefix = plaintextKey.slice(0, 15) + '...';
  const keyId = 'ast_key_' + crypto.randomBytes(6).toString('hex');

  let expiresAt: string | null = null;
  if (expiresInDays !== undefined && expiresInDays !== null && Number(expiresInDays) > 0) {
    expiresAt = new Date(Date.now() + Number(expiresInDays) * 24 * 60 * 60 * 1000).toISOString();
  }

  const newKey = {
    id: keyId,
    userId: db.users[0]?.id || 'user_astropic_demo_admin',
    projectId: project?.id || projectId,
    name: String(name).trim() || 'API Key',
    keyPrefix,
    keyHash,
    scopes: Array.isArray(scopes) && scopes.length > 0 ? scopes : ['*'],
    environment: resolvedEnv,
    expiresAt,
    rotatedFromKeyId: null,
    revoked: false,
    createdAt: new Date().toISOString(),
    lastUsedAt: null,
  };

  db.apiKeys.push(newKey);
  db.save();

  // Return the secret ONLY ONCE
  res.status(201).json({
    id: newKey.id,
    projectId: newKey.projectId,
    name: newKey.name,
    keyPrefix: newKey.keyPrefix,
    plaintextKey, // ONE-TIME DISPLAY
    scopes: newKey.scopes,
    environment: newKey.environment,
    expiresAt: newKey.expiresAt,
    createdAt: newKey.createdAt,
    message: 'Store this key securely. You will not be able to view the secret key again.',
  });
});

// POST /api/keys/:id/rotate - Revoke old key and issue a replacement key with one-time reveal
router.post('/:id/rotate', (req: Request, res: Response) => {
  const existing = db.apiKeys.find(k => k.id === req.params.id);
  if (!existing) {
    res.status(404).json({ error: 'API Key not found.' });
    return;
  }

  existing.revoked = true;

  const plaintextKey = db.generatePlainApiKey();
  const keyHash = db.hashApiKey(plaintextKey);
  const keyPrefix = plaintextKey.slice(0, 15) + '...';
  const keyId = 'ast_key_' + crypto.randomBytes(6).toString('hex');

  const rotatedKey = {
    id: keyId,
    userId: existing.userId,
    projectId: existing.projectId,
    name: `${existing.name} (Rotated)`,
    keyPrefix,
    keyHash,
    scopes: [...existing.scopes],
    environment: existing.environment || 'production',
    expiresAt: existing.expiresAt || null,
    rotatedFromKeyId: existing.id,
    revoked: false,
    createdAt: new Date().toISOString(),
    lastUsedAt: null,
  };

  db.apiKeys.push(rotatedKey);
  db.save();

  res.status(201).json({
    id: rotatedKey.id,
    projectId: rotatedKey.projectId,
    name: rotatedKey.name,
    keyPrefix: rotatedKey.keyPrefix,
    plaintextKey, // ONE-TIME DISPLAY
    scopes: rotatedKey.scopes,
    environment: rotatedKey.environment,
    expiresAt: rotatedKey.expiresAt,
    rotatedFromKeyId: existing.id,
    createdAt: rotatedKey.createdAt,
    message: 'Previous key revoked immediately. Store this rotated secret key securely.',
  });
});

// DELETE /api/keys/:id - Revoke key immediately
router.delete('/:id', (req: Request, res: Response) => {
  const key = db.apiKeys.find(k => k.id === req.params.id);
  if (!key) {
    res.status(404).json({ error: 'API Key not found.' });
    return;
  }

  key.revoked = true;
  db.save();

  res.json({
    message: `API Key ${key.keyPrefix} has been revoked immediately. Any new requests using this key will be rejected with HTTP 401.`,
    revoked: true,
  });
});

export default router;

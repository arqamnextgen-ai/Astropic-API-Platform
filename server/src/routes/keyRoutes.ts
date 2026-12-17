import { Router, Request, Response } from 'express';
import crypto from 'crypto';
import { db } from '../db.js';

const router = Router();

// GET /api/keys - List all keys for project
router.get('/', (req: Request, res: Response) => {
  const projectId = (req.query.projectId as string) || db.projects[0].id;
  const keys = db.apiKeys
    .filter(k => k.projectId === projectId)
    .map(k => ({
      id: k.id,
      name: k.name,
      keyPrefix: k.keyPrefix,
      scopes: k.scopes,
      revoked: k.revoked,
      createdAt: k.createdAt,
      lastUsedAt: k.lastUsedAt,
    }));

  res.json({ keys });
});

// POST /api/keys - Generate a new cryptographic API key
router.post('/', (req: Request, res: Response) => {
  const { name = 'API Key', projectId = db.projects[0].id, scopes = ['*'] } = req.body;

  // Generate cryptographically secure secret
  const plaintextKey = db.generatePlainApiKey();
  const keyHash = db.hashApiKey(plaintextKey);
  const keyPrefix = plaintextKey.slice(0, 15) + '...';
  const keyId = 'ast_key_' + crypto.randomBytes(6).toString('hex');

  const newKey = {
    id: keyId,
    userId: db.users[0].id,
    projectId,
    name,
    keyPrefix,
    keyHash,
    scopes,
    revoked: false,
    createdAt: new Date().toISOString(),
    lastUsedAt: null,
  };

  db.apiKeys.push(newKey);
  db.save();

  // Return the secret ONLY ONCE
  res.status(201).json({
    id: newKey.id,
    name: newKey.name,
    keyPrefix: newKey.keyPrefix,
    plaintextKey, // ONE-TIME DISPLAY
    scopes: newKey.scopes,
    createdAt: newKey.createdAt,
    message: 'Store this key securely. You will not be able to view the secret key again.',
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

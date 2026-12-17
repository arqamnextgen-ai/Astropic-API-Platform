import { Router, Request, Response } from 'express';
import crypto from 'crypto';
import { db } from '../db.js';

const router = Router();

// POST /api/auth/register
router.post('/register', (req: Request, res: Response) => {
  const { email, password, name = 'AI Engineer' } = req.body;

  if (!email || !password) {
    res.status(400).json({ error: 'Email and password are required.' });
    return;
  }

  const existing = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    res.status(409).json({ error: 'A developer account already exists with this email address.' });
    return;
  }

  const userId = 'user_ast_' + crypto.randomBytes(6).toString('hex');
  const user = {
    id: userId,
    email: email.toLowerCase(),
    name,
    passwordHash: db.hashPassword(password),
    createdAt: new Date().toISOString(),
  };

  db.users.push(user);

  // Create default project for new user
  const projId = 'proj_ast_' + crypto.randomBytes(6).toString('hex');
  db.projects.push({
    id: projId,
    userId: user.id,
    name: `${name}'s Workspace`,
    description: 'Primary sovereign API project',
    environment: 'development',
    plan: 'Developer',
    monthlySpendLimitUsd: 100,
    currentSpendUsd: 0,
    createdAt: new Date().toISOString(),
  });

  db.save();

  // Return session info
  const token = 'ast_jwt_' + crypto.randomBytes(16).toString('hex');
  res.status(201).json({
    token,
    user: { id: user.id, email: user.email, name: user.name },
  });
});

// POST /api/auth/login
router.post('/login', (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({ error: 'Email and password are required.' });
    return;
  }

  const hash = db.hashPassword(password);
  const user = db.users.find(
    u => u.email.toLowerCase() === email.toLowerCase() && u.passwordHash === hash
  );

  if (!user) {
    res.status(401).json({ error: 'Invalid email or password credentials.' });
    return;
  }

  const token = 'ast_jwt_' + crypto.randomBytes(16).toString('hex');
  res.json({
    token,
    user: { id: user.id, email: user.email, name: user.name },
  });
});

// GET /api/auth/me
router.get('/me', (req: Request, res: Response) => {
  // Return default active user
  const user = db.users[0];
  res.json({
    user: { id: user.id, email: user.email, name: user.name },
  });
});

export default router;

import { Router, Request, Response } from 'express';
import crypto from 'crypto';
import { db } from '../db.js';

const router = Router();

// GET /api/projects
router.get('/', (req: Request, res: Response) => {
  res.json({ projects: db.projects });
});

// POST /api/projects
router.post('/', (req: Request, res: Response) => {
  const {
    name,
    description = '',
    environment = 'development',
    monthlySpendLimitUsd = 500,
  } = req.body;

  if (!name) {
    res.status(400).json({ error: 'Project name is required.' });
    return;
  }

  const projId = 'proj_ast_' + crypto.randomBytes(6).toString('hex');
  const project = {
    id: projId,
    userId: db.users[0].id,
    name,
    description,
    environment,
    plan: 'Pro',
    monthlySpendLimitUsd: Number(monthlySpendLimitUsd),
    currentSpendUsd: 0,
    createdAt: new Date().toISOString(),
  };

  db.projects.push(project);
  db.save();

  res.status(201).json({ project });
});

// PATCH /api/projects/:id
router.patch('/:id', (req: Request, res: Response) => {
  const project = db.projects.find(p => p.id === req.params.id);
  if (!project) {
    res.status(404).json({ error: 'Project not found.' });
    return;
  }

  const { name, description, monthlySpendLimitUsd } = req.body;
  if (name !== undefined) project.name = name;
  if (description !== undefined) project.description = description;
  if (monthlySpendLimitUsd !== undefined) project.monthlySpendLimitUsd = Number(monthlySpendLimitUsd);

  db.save();
  res.json({ project });
});

export default router;

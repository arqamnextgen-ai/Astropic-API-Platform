import { Router, Request, Response } from 'express';
import crypto from 'crypto';
import { db } from '../db.js';

const router = Router();

// GET /api/projects
router.get('/', (req: Request, res: Response) => {
  const orgId = req.query.organisationId as string | undefined;
  const projects = orgId
    ? db.projects.filter(p => p.organisationId === orgId)
    : db.projects;
  res.json({ projects });
});

// POST /api/projects
router.post('/', (req: Request, res: Response) => {
  const {
    name,
    description = '',
    environment = 'development',
    monthlySpendLimitUsd = 500,
    organisationId = db.organisations[0]?.id || 'org_astropic_core',
  } = req.body;

  if (!name) {
    res.status(400).json({ error: 'Project name is required.' });
    return;
  }

  const projId = 'proj_ast_' + crypto.randomBytes(6).toString('hex');
  const project = {
    id: projId,
    organisationId,
    userId: db.users[0]?.id || 'user_astropic_demo_admin',
    name,
    description,
    environment,
    plan: 'Developer',
    monthlySpendLimitUsd: Number(monthlySpendLimitUsd),
    currentSpendUsd: 0,
    rateLimitRpm: 90,
    alertThresholdPct: 80,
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

  const { name, description, environment, monthlySpendLimitUsd, rateLimitRpm, alertThresholdPct } = req.body;
  if (name !== undefined) project.name = name;
  if (description !== undefined) project.description = description;
  if (environment !== undefined) project.environment = environment;
  if (monthlySpendLimitUsd !== undefined) project.monthlySpendLimitUsd = Number(monthlySpendLimitUsd);
  if (rateLimitRpm !== undefined) project.rateLimitRpm = Number(rateLimitRpm);
  if (alertThresholdPct !== undefined) project.alertThresholdPct = Number(alertThresholdPct);

  db.save();
  res.json({ project });
});

export default router;

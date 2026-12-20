import { Router, Request, Response } from 'express';
import crypto from 'crypto';
import { db } from '../db.js';
import { PLANS } from './billingRoutes.js';

const router = Router();

// GET /api/org - List organisations and active context
router.get('/', (req: Request, res: Response) => {
  res.json({
    organisations: db.organisations,
    activeOrganisation: db.organisations[0] || null,
  });
});

// POST /api/org - Create organisation
router.post('/', (req: Request, res: Response) => {
  const { name, billingEmail = 'billing@astropic.com' } = req.body;
  if (!name || !String(name).trim()) {
    res.status(400).json({ error: 'Organisation name is required.' });
    return;
  }

  const slug = String(name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  const org = {
    id: 'org_ast_' + crypto.randomBytes(5).toString('hex'),
    name: String(name).trim(),
    slug: slug || 'org',
    tier: 'Developer',
    billingEmail,
    createdAt: new Date().toISOString(),
  };
  db.organisations.push(org);
  db.save();
  res.status(201).json({ organisation: org });
});

// GET /api/org/team - List team members
router.get('/team', (req: Request, res: Response) => {
  const orgId = (req.query.organisationId as string) || db.organisations[0]?.id;
  const members = db.teamMembers.filter(m => !orgId || m.organisationId === orgId);
  res.json({ members });
});

// POST /api/org/team - Invite team member
router.post('/team', (req: Request, res: Response) => {
  const {
    name,
    email,
    role = 'developer',
    organisationId = db.organisations[0]?.id || 'org_astropic_core',
  } = req.body;

  if (!email || !name) {
    res.status(400).json({ error: 'Member name and email are required.' });
    return;
  }

  const member = {
    id: 'tm_ast_' + crypto.randomBytes(5).toString('hex'),
    organisationId,
    name: String(name).trim(),
    email: String(email).trim().toLowerCase(),
    role,
    status: 'invited' as const,
    joinedAt: new Date().toISOString(),
  };

  db.teamMembers.push(member);
  db.save();
  res.status(201).json({ member });
});

// PATCH /api/org/team/:id - Update member role
router.patch('/team/:id', (req: Request, res: Response) => {
  const member = db.teamMembers.find(m => m.id === req.params.id);
  if (!member) {
    res.status(404).json({ error: 'Team member not found.' });
    return;
  }
  const { role } = req.body;
  if (role) member.role = role;
  db.save();
  res.json({ member });
});

// DELETE /api/org/team/:id - Remove member
router.delete('/team/:id', (req: Request, res: Response) => {
  const idx = db.teamMembers.findIndex(m => m.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Team member not found.' });
    return;
  }
  if (db.teamMembers[idx].role === 'owner' && db.teamMembers.filter(m => m.role === 'owner').length <= 1) {
    res.status(400).json({ error: 'Cannot remove the sole organisation owner.' });
    return;
  }
  db.teamMembers.splice(idx, 1);
  db.save();
  res.json({ removed: true });
});

// GET /api/org/limits - Project rate limits & spend guardrails
router.get('/limits', (req: Request, res: Response) => {
  const projectId = (req.query.projectId as string) || db.projects[0]?.id;
  const project = db.projects.find(p => p.id === projectId) || db.projects[0];
  const matchedPlan = PLANS.find(p => p.name.toLowerCase() === (project?.plan || '').toLowerCase()) || PLANS[0];

  const logs = db.requestLogs.filter(l => l.projectId === project?.id);
  const currentSpendUsd = logs.reduce((acc, l) => acc + l.costUsd, 0);

  res.json({
    project_id: project?.id,
    project_name: project?.name,
    plan: project?.plan || matchedPlan.name,
    rate_limit_rpm: project?.rateLimitRpm || matchedPlan.rateLimitRpm,
    plan_max_rpm: matchedPlan.rateLimitRpm,
    token_quota_per_month: matchedPlan.tokenQuotaPerMonth,
    concurrency_limit: matchedPlan.concurrency,
    monthly_spend_limit_usd: project?.monthlySpendLimitUsd ?? 2500,
    current_spend_usd: Number(currentSpendUsd.toFixed(6)),
    alert_threshold_pct: project?.alertThresholdPct ?? 80,
  });
});

// PATCH /api/org/limits - Update project spend limit, rate limit cap, and alert threshold
router.patch('/limits', (req: Request, res: Response) => {
  const { projectId = db.projects[0]?.id, monthlySpendLimitUsd, rateLimitRpm, alertThresholdPct } = req.body;
  const project = db.projects.find(p => p.id === projectId) || db.projects[0];
  if (!project) {
    res.status(404).json({ error: 'Project not found.' });
    return;
  }

  if (monthlySpendLimitUsd !== undefined) project.monthlySpendLimitUsd = Math.max(0, Number(monthlySpendLimitUsd));
  if (rateLimitRpm !== undefined) project.rateLimitRpm = Math.max(1, Number(rateLimitRpm));
  if (alertThresholdPct !== undefined) project.alertThresholdPct = Math.min(100, Math.max(10, Number(alertThresholdPct)));

  db.save();
  res.json({ project });
});

export default router;

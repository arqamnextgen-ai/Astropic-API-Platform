import { Router, Request, Response } from 'express';
import crypto from 'crypto';
import { db } from '../db.js';

const router = Router();

export const PLANS = [
  {
    id: 'free',
    name: 'Free',
    category: 'Free',
    monthlyPriceUsd: 0,
    rateLimitRpm: 20,
    tokenQuotaPerMonth: 1_000_000,
    concurrency: 2,
    availability: 'configured',
    supportLevel: 'Community Documentation',
    features: ['Access to Quantum Flash', '20 requests / minute', '1M monthly tokens', 'Developer playground access'],
  },
  {
    id: 'developer',
    name: 'Developer',
    category: 'Developer',
    monthlyPriceUsd: 20,
    rateLimitRpm: 90,
    tokenQuotaPerMonth: 10_000_000,
    concurrency: 8,
    availability: 'configured',
    supportLevel: 'Email Support',
    features: ['Quantum & CodeForge access', '90 requests / minute', '10M monthly tokens', 'Scoped API keys & webhooks'],
  },
  {
    id: 'student',
    name: 'Student',
    category: 'Student',
    monthlyPriceUsd: 10,
    rateLimitRpm: 60,
    tokenQuotaPerMonth: 5_000_000,
    concurrency: 5,
    availability: 'configured',
    supportLevel: 'Email Support',
    features: ['Verified student pricing', '60 requests / minute', '5M monthly tokens', 'Embeddings & RAG support'],
  },
  {
    id: 'education',
    name: 'Education',
    category: 'Education',
    monthlyPriceUsd: 15,
    rateLimitRpm: 80,
    tokenQuotaPerMonth: 8_000_000,
    concurrency: 6,
    availability: 'configured',
    supportLevel: 'Academic Support',
    features: ['Research & classroom labs', '80 requests / minute', '8M monthly tokens', 'Team project sharing'],
  },
  {
    id: 'plus',
    name: 'Plus',
    category: 'Plus',
    monthlyPriceUsd: 30,
    rateLimitRpm: 120,
    tokenQuotaPerMonth: 15_000_000,
    concurrency: 10,
    availability: 'configured',
    supportLevel: 'Standard Email',
    features: ['Astropic Frontier 1 access', '120 requests / minute', '15M monthly tokens', 'Webhook event delivery'],
  },
  {
    id: 'pro',
    name: 'Pro',
    category: 'Pro',
    monthlyPriceUsd: 100,
    rateLimitRpm: 300,
    tokenQuotaPerMonth: 50_000_000,
    concurrency: 25,
    availability: 'configured',
    supportLevel: 'Priority Engineering',
    features: ['Frontier Reasoning access', 'Autonomous agent runtime', 'Evaluation suite access', '300 requests / minute'],
  },
  {
    id: 'ultra',
    name: 'Ultra',
    category: 'Ultra',
    monthlyPriceUsd: 250,
    rateLimitRpm: 800,
    tokenQuotaPerMonth: 150_000_000,
    concurrency: 50,
    availability: 'configured',
    supportLevel: '1-Hour SLA',
    features: ['2M token context window', '800 requests / minute', '150M monthly tokens', 'High-concurrency pools'],
  },
  {
    id: 'ultra-pro',
    name: 'Ultra Pro',
    category: 'Ultra Pro',
    monthlyPriceUsd: 600,
    rateLimitRpm: 2500,
    tokenQuotaPerMonth: 500_000_000,
    concurrency: 100,
    availability: 'configured',
    supportLevel: '15-Minute Dedicated Channel',
    features: ['2,500 requests / minute', '500M monthly tokens', 'Multi-region routing priority', '100 concurrent pipelines'],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    category: 'Enterprise',
    monthlyPriceUsd: null,
    rateLimitRpm: 10000,
    tokenQuotaPerMonth: 'Custom Metered',
    concurrency: 'Dedicated Fabric',
    availability: 'enterprise_contact',
    supportLevel: 'Dedicated Solutions Architect',
    features: ['Custom spend & rate contracts', 'Zero-data-retention mode', 'Aurix mTLS enterprise bridge', 'Dedicated deployment topology'],
  },
];

// GET /api/billing/plans
router.get('/plans', (req: Request, res: Response) => {
  res.json({ plans: PLANS });
});

// GET /api/billing/overview - Real metered project billing state (no fabricated charges)
router.get('/overview', (req: Request, res: Response) => {
  const projectId = (req.query.projectId as string) || db.projects[0]?.id;
  const project = db.projects.find(p => p.id === projectId) || db.projects[0];
  const org = db.organisations[0];

  const logs = db.requestLogs.filter(l => l.projectId === project?.id);
  const meteredSpendUsd = logs.reduce((acc, l) => acc + l.costUsd, 0);
  const totalTokens = logs.reduce((acc, l) => acc + l.totalTokens, 0);
  const activePlan = PLANS.find(p => p.name.toLowerCase() === (project?.plan || '').toLowerCase()) || PLANS[7];

  res.json({
    organisation: org,
    project: {
      id: project?.id,
      name: project?.name,
      plan: project?.plan || activePlan.name,
      monthlySpendLimitUsd: project?.monthlySpendLimitUsd ?? 2500,
      alertThresholdPct: project?.alertThresholdPct ?? 80,
      meteredSpendUsd: Number(meteredSpendUsd.toFixed(6)),
      totalTokens,
      requestCount: logs.length,
    },
    active_plan: activePlan,
    payment_methods: db.paymentMethods,
  });
});

// GET /api/billing/invoices - Derives verifiable current-cycle statement from actual request logs
router.get('/invoices', (req: Request, res: Response) => {
  const projectId = (req.query.projectId as string) || db.projects[0]?.id;
  const project = db.projects.find(p => p.id === projectId) || db.projects[0];
  const logs = db.requestLogs.filter(l => l.projectId === project?.id);
  const meteredUsd = Number(logs.reduce((acc, l) => acc + l.costUsd, 0).toFixed(6));
  const tokens = logs.reduce((acc, l) => acc + l.totalTokens, 0);

  const currentCycle = {
    id: `stmt_current_${project?.id || 'default'}`,
    period: new Date().toISOString().slice(0, 7),
    date: new Date().toISOString().slice(0, 10),
    amountUsd: meteredUsd,
    status: 'CURRENT_CYCLE_METERED',
    plan: project?.plan || 'Ultra Pro',
    tokensBilled: tokens.toLocaleString(),
    requestCount: logs.length,
  };

  res.json({
    invoices: logs.length > 0 ? [currentCycle] : [],
    note: 'Statements reflect verified gateway request metering for the active billing period.',
  });
});

// POST /api/billing/payment-methods
router.post('/payment-methods', (req: Request, res: Response) => {
  const { brand = 'Visa', last4 = '4242', expMonth = 12, expYear = 2029 } = req.body;
  const orgId = db.organisations[0]?.id || 'org_astropic_core';
  const method = {
    id: 'pm_ast_' + crypto.randomBytes(5).toString('hex'),
    organisationId: orgId,
    brand: String(brand),
    last4: String(last4).slice(-4),
    expMonth: Number(expMonth),
    expYear: Number(expYear),
    isDefault: db.paymentMethods.length === 0,
  };
  db.paymentMethods.push(method);
  db.save();
  res.status(201).json({ payment_method: method });
});

// POST /api/billing/subscribe
router.post('/subscribe', (req: Request, res: Response) => {
  const { planId, projectId = db.projects[0]?.id } = req.body;
  const project = db.projects.find(p => p.id === projectId) || db.projects[0];
  const matchedPlan = PLANS.find(p => p.id === planId);

  if (!matchedPlan) {
    res.status(400).json({ error: 'Invalid plan identifier.' });
    return;
  }

  project.plan = matchedPlan.name;
  project.rateLimitRpm = matchedPlan.rateLimitRpm;
  db.save();

  res.json({
    message: `Project plan updated to ${matchedPlan.name}.`,
    project,
    plan: matchedPlan,
  });
});

export default router;

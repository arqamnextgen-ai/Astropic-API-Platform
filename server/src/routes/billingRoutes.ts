import { Router, Request, Response } from 'express';
import { db } from '../db.js';

const router = Router();

export const PLANS = [
  {
    id: 'free',
    name: 'Free / Developer',
    monthlyPriceUsd: 0,
    rateLimitRpm: 20,
    tokenQuotaPerMonth: 1_000_000,
    concurrency: 2,
    agiAsiAccess: 'Read-Only',
    supportLevel: 'Community Forum',
    features: ['Access to Quantum Flash', 'Standard community support', 'Public rate limits', 'Sandbox evaluation'],
  },
  {
    id: 'student',
    name: 'Student / Education',
    monthlyPriceUsd: 15,
    rateLimitRpm: 60,
    tokenQuotaPerMonth: 5_000_000,
    concurrency: 5,
    agiAsiAccess: 'Exploratory Sandbox',
    supportLevel: 'Standard Email',
    features: ['Academic grant matching', 'Full Quantum family access', 'Interactive API playground', 'Fast email support'],
  },
  {
    id: 'plus',
    name: 'Plus',
    monthlyPriceUsd: 30,
    rateLimitRpm: 120,
    tokenQuotaPerMonth: 15_000_000,
    concurrency: 10,
    agiAsiAccess: 'Standard Access',
    supportLevel: 'Standard Email',
    features: ['Frontier 1 access', 'Multimodal studio integration', 'Webhook notifications', 'Standard SLA'],
  },
  {
    id: 'pro',
    name: 'Pro',
    monthlyPriceUsd: 100,
    rateLimitRpm: 300,
    tokenQuotaPerMonth: 50_000_000,
    concurrency: 25,
    agiAsiAccess: 'Priority Research Tier',
    supportLevel: 'Dedicated Slack Channel',
    features: ['Deep reasoning model access', 'Autonomous agent state machine', 'Evaluation benchmark suites', 'Dedicated Slack connection'],
  },
  {
    id: 'ultra',
    name: 'Ultra',
    monthlyPriceUsd: 250,
    rateLimitRpm: 800,
    tokenQuotaPerMonth: 150_000_000,
    concurrency: 50,
    agiAsiAccess: 'Deep Reasoning & 4D Visualization',
    supportLevel: '1-Hour SLA',
    features: ['2M token context windows', 'Full 3D & 4D spatiotemporal visualizer', 'High-throughput concurrency', '1-hour SLA guarantee'],
  },
  {
    id: 'ultra-pro',
    name: 'Ultra Pro',
    monthlyPriceUsd: 600,
    rateLimitRpm: 2500,
    tokenQuotaPerMonth: 500_000_000,
    concurrency: 100,
    agiAsiAccess: 'Full Autonomous ASI Tier',
    supportLevel: '15-Minute Dedicated Channel',
    features: ['Autonomous multi-day agent execution', 'Sovereign private cluster failover', 'Continuous model distillation', '15-minute engineering support'],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Sovereign',
    monthlyPriceUsd: null,
    rateLimitRpm: 10000,
    tokenQuotaPerMonth: 'Custom Metered',
    concurrency: 'Dedicated Fabric',
    agiAsiAccess: 'Sovereign Air-Gapped',
    supportLevel: 'Executive TAM & Direct Arch Team',
    features: ['Custom on-premise deployment', 'Zero-data-retention guarantee', 'Aurix direct mTLS adapter', 'Bespoke fine-tuning pipelines'],
  },
];

// GET /api/billing/plans
router.get('/plans', (req: Request, res: Response) => {
  res.json({ plans: PLANS });
});

// GET /api/billing/invoices
router.get('/invoices', (req: Request, res: Response) => {
  const invoices = [
    {
      id: 'inv_ast_2026_09',
      date: '2026-09-30',
      amountUsd: 600.00,
      status: 'PAID',
      plan: 'Ultra Pro',
      tokensBilled: '342,120,400',
      pdfUrl: '#',
    },
    {
      id: 'inv_ast_2026_08',
      date: '2026-08-31',
      amountUsd: 600.00,
      status: 'PAID',
      plan: 'Ultra Pro',
      tokensBilled: '298,410,120',
      pdfUrl: '#',
    },
    {
      id: 'inv_ast_2026_07',
      date: '2026-07-31',
      amountUsd: 100.00,
      status: 'PAID',
      plan: 'Pro',
      tokensBilled: '48,120,000',
      pdfUrl: '#',
    },
  ];

  res.json({ invoices });
});

// POST /api/billing/subscribe
router.post('/subscribe', (req: Request, res: Response) => {
  const { planId, projectId = db.projects[0].id } = req.body;
  const project = db.projects.find(p => p.id === projectId) || db.projects[0];
  const matchedPlan = PLANS.find(p => p.id === planId);

  if (!matchedPlan) {
    res.status(400).json({ error: 'Invalid plan identifier.' });
    return;
  }

  project.plan = matchedPlan.name;
  db.save();

  res.json({
    message: `Project plan upgraded to ${matchedPlan.name}.`,
    project,
  });
});

export default router;

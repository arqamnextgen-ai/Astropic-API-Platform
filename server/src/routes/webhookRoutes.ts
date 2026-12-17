import { Router, Request, Response } from 'express';
import crypto from 'crypto';
import { db } from '../db.js';

const router = Router();

// GET /api/webhooks
router.get('/', (req: Request, res: Response) => {
  const projectId = (req.query.projectId as string) || db.projects[0].id;
  const list = db.webhooks.filter(w => w.projectId === projectId);
  res.json({ webhooks: list });
});

// POST /api/webhooks
router.post('/', (req: Request, res: Response) => {
  const {
    url,
    events = ['task.completed', 'rate_limit.approaching', 'spend.threshold_80'],
    projectId = db.projects[0].id,
  } = req.body;

  if (!url) {
    res.status(400).json({ error: 'Webhook destination URL is required.' });
    return;
  }

  const webhookId = 'wh_ast_' + crypto.randomBytes(6).toString('hex');
  const secret = 'whsec_ast_' + crypto.randomBytes(16).toString('hex');

  const webhook = {
    id: webhookId,
    projectId,
    url,
    events,
    secret,
    active: true,
    createdAt: new Date().toISOString(),
  };

  db.webhooks.push(webhook);
  db.save();

  res.status(201).json({ webhook });
});

// POST /api/webhooks/test - Trigger simulated test payload
router.post('/test', (req: Request, res: Response) => {
  const { webhookId } = req.body;
  const webhook = db.webhooks.find(w => w.id === webhookId);

  const payload = {
    id: 'evt_ast_' + crypto.randomBytes(8).toString('hex'),
    event: 'agent.task_completed',
    created_at: new Date().toISOString(),
    data: {
      task_id: 'task_ast_sample_984',
      status: 'COMPLETED',
      verification_score: 0.998,
    },
  };

  res.json({
    message: 'Test ping dispatched to webhook endpoint.',
    destination_url: webhook?.url || 'https://api.example.com/webhooks/astropic',
    payload,
    delivery_status: 'DELIVERED_HTTP_200',
    latency_ms: 84,
  });
});

export default router;

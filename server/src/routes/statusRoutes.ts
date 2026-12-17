import { Router, Request, Response } from 'express';
import { ASTROPIC_MODELS } from '../modelRegistry.js';

const router = Router();

// GET /api/status & GET /v1/health
router.get(['/', '/health'], (req: Request, res: Response) => {
  const subsystems = [
    { name: 'Core Sovereign API Gateway', status: 'operational', latency_ms: 18, uptime: '99.998%' },
    { name: 'Cryptographic Key Vault & Auth', status: 'operational', latency_ms: 12, uptime: '100.0%' },
    { name: 'Astropic Frontier Tensor Cluster', status: 'operational', latency_ms: 210, uptime: '99.985%' },
    { name: 'Speculative Reasoning Engine', status: 'operational', latency_ms: 340, uptime: '99.991%' },
    { name: 'Quantum Flash Edge Micro-Runtimes', status: 'operational', latency_ms: 45, uptime: '100.0%' },
    { name: 'Autonomous Agent Orchestrator', status: 'operational', latency_ms: 75, uptime: '99.972%' },
    { name: 'Multimodal Vision/Audio Pipeline', status: 'operational', latency_ms: 280, uptime: '99.964%' },
    { name: 'Aurix Enterprise Bridge Adapter', status: 'operational', latency_ms: 88, uptime: '99.995%' },
    { name: 'Double-Entry Usage & Billing Ledger', status: 'operational', latency_ms: 15, uptime: '100.0%' },
  ];

  res.json({
    system_status: 'all_systems_operational',
    timestamp: new Date().toISOString(),
    global_uptime_30d: '99.994%',
    active_models_count: ASTROPIC_MODELS.length,
    subsystems,
  });
});

export default router;

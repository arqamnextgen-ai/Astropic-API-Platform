import { Router, Response } from 'express';
import crypto from 'crypto';
import { AuthenticatedGatewayRequest } from '../gateway.js';
import { getModelById } from '../modelRegistry.js';

const router = Router();

// POST /v1/evaluations/run
router.post('/run', (req: AuthenticatedGatewayRequest, res: Response) => {
  const {
    model_ids = ['astropic-frontier-1', 'astropic-frontier-reasoning-1'],
    benchmark_suite = 'MMLU-Pro & MATH Olympiad Suite',
    sample_size = 50,
  } = req.body;

  const runId = 'eval_run_' + crypto.randomBytes(6).toString('hex');

  const results = model_ids.map((mId: string) => {
    const model = getModelById(mId) || { name: mId };
    const isReasoning = mId.includes('reasoning');
    return {
      model_id: mId,
      model_name: model.name,
      accuracy_score: isReasoning ? 0.942 : 0.884,
      reasoning_depth_score: isReasoning ? 0.968 : 0.825,
      hallucination_rate: isReasoning ? 0.012 : 0.038,
      avg_latency_ms: isReasoning ? 680 : 290,
      safety_compliance_rate: 0.999,
      tests_passed: isReasoning ? Math.floor(sample_size * 0.942) : Math.floor(sample_size * 0.884),
      total_tests: sample_size,
    };
  });

  res.json({
    eval_run_id: runId,
    benchmark_suite,
    timestamp: new Date().toISOString(),
    status: 'COMPLETED',
    models_evaluated: results,
    comparative_verdict: 'astropic-frontier-reasoning-1 demonstrated superior mathematical accuracy and step verification confidence.',
  });
});

export default router;

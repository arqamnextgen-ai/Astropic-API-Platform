import { Router, Response } from 'express';
import { AuthenticatedGatewayRequest, recordGatewayMetrics } from '../gateway.js';
import { getModelById } from '../modelRegistry.js';
import { generateEmbeddingVector, estimateTokens, calculateCost } from '../providerRouter.js';

const router = Router();

// POST /v1/embeddings
router.post('/', (req: AuthenticatedGatewayRequest, res: Response) => {
  const { model: modelId = 'astropic-embed-dense-v2', input } = req.body;

  if (!input) {
    res.status(400).json({
      error: {
        message: 'Missing required parameter "input".',
        type: 'invalid_request_error',
        code: 'missing_input',
      },
    });
    return;
  }

  const model = getModelById(modelId) || getModelById('astropic-embed-dense-v2')!;
  const inputs = Array.isArray(input) ? input : [input];

  let totalTokens = 0;
  const data = inputs.map((item: string, idx: number) => {
    const tokens = estimateTokens(typeof item === 'string' ? item : JSON.stringify(item));
    totalTokens += tokens;
    return {
      object: 'embedding',
      index: idx,
      embedding: generateEmbeddingVector(String(item), 1536),
    };
  });

  const cost = calculateCost(model, totalTokens, 0);

  recordGatewayMetrics(
    req,
    res,
    model.id,
    totalTokens,
    0,
    cost,
    '/v1/embeddings'
  );

  res.json({
    object: 'list',
    data,
    model: model.id,
    usage: {
      prompt_tokens: totalTokens,
      total_tokens: totalTokens,
      estimated_cost_usd: cost,
    },
  });
});

export default router;

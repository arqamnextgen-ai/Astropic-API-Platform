import { Router, Response } from 'express';
import { ASTROPIC_MODELS, getModelById } from '../modelRegistry.js';
import { AuthenticatedGatewayRequest } from '../gateway.js';

const router = Router();

// GET /v1/models - List all models
router.get('/', (req: AuthenticatedGatewayRequest, res: Response) => {
  const modelList = ASTROPIC_MODELS.map(m => ({
    id: m.id,
    object: 'model',
    created: 1773587480,
    owned_by: 'astropic-sovereign',
    name: m.name,
    family: m.family,
    version: m.version,
    description: m.description,
    runtime: m.runtime,
    context_window: m.contextWindow,
    max_output_tokens: m.maxOutputTokens,
    modalities_in: m.supportedInputModalities,
    modalities_out: m.supportedOutputModalities,
    supports_tools: m.supportsTools,
    supports_structured_output: m.supportsStructuredOutput,
    supports_streaming: m.supportsStreaming,
    pricing: m.pricing,
    status: m.operationalStatus,
  }));

  res.json({
    object: 'list',
    data: modelList,
  });
});

// GET /v1/models/:model_id - Retrieve single model
router.get('/:model_id', (req: AuthenticatedGatewayRequest, res: Response) => {
  const model = getModelById(req.params.model_id);
  if (!model) {
    res.status(404).json({
      error: {
        message: `Model '${req.params.model_id}' does not exist in the Astropic Model Registry.`,
        type: 'invalid_request_error',
        code: 'model_not_found',
      },
    });
    return;
  }

  res.json({
    id: model.id,
    object: 'model',
    created: 1773587480,
    owned_by: 'astropic-sovereign',
    name: model.name,
    family: model.family,
    version: model.version,
    description: model.description,
    runtime: model.runtime,
    context_window: model.contextWindow,
    max_output_tokens: model.maxOutputTokens,
    modalities_in: model.supportedInputModalities,
    modalities_out: model.supportedOutputModalities,
    supports_tools: model.supportsTools,
    supports_structured_output: model.supportsStructuredOutput,
    supports_streaming: model.supportsStreaming,
    pricing: model.pricing,
    status: model.operationalStatus,
  });
});

export default router;

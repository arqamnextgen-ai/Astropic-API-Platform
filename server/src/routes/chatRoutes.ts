import { Router, Response } from 'express';
import crypto from 'crypto';
import { AuthenticatedGatewayRequest, recordGatewayMetrics } from '../gateway.js';
import { getModelById } from '../modelRegistry.js';
import {
  generateSovereignResponse,
  estimateTokens,
  calculateCost,
} from '../providerRouter.js';

const router = Router();

// POST /v1/chat/completions
router.post('/completions', (req: AuthenticatedGatewayRequest, res: Response) => {
  const {
    model: requestedModelId,
    messages,
    temperature = 0.7,
    max_tokens = 2048,
    stream = false,
    tools,
    tool_choice,
    response_format,
  } = req.body;

  if (!requestedModelId) {
    res.status(400).json({
      error: {
        message: 'Missing required parameter: "model".',
        type: 'invalid_request_error',
        code: 'missing_model',
      },
    });
    return;
  }

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    res.status(400).json({
      error: {
        message: 'Parameter "messages" must be a non-empty array of message objects.',
        type: 'invalid_request_error',
        code: 'invalid_messages',
      },
    });
    return;
  }

  const model = getModelById(requestedModelId);
  if (!model) {
    res.status(404).json({
      error: {
        message: `The model '${requestedModelId}' does not exist or you do not have permission to access it.`,
        type: 'invalid_request_error',
        code: 'model_not_found',
      },
    });
    return;
  }

  const promptText = messages.map(m => m.content || '').join('\n');
  const promptTokens = estimateTokens(promptText);

  // Generate sovereign intelligence response
  const generated = generateSovereignResponse(model, messages, tools, response_format);
  const completionTokens = generated.toolCalls
    ? estimateTokens(JSON.stringify(generated.toolCalls))
    : estimateTokens(generated.content);

  const cost = calculateCost(model, promptTokens, completionTokens);
  const completionId = 'chatcmpl_ast_' + crypto.randomBytes(8).toString('hex');
  const createdTimestamp = Math.floor(Date.now() / 1000);

  // STREAMING HANDLER (SSE)
  if (stream === true) {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Astropic-Request-ID', req.requestId || 'req_stream');

    const words = (generated.content || '').split(' ');
    let wordIndex = 0;

    // Send initial delta with role
    const initialChunk = {
      id: completionId,
      object: 'chat.completion.chunk',
      created: createdTimestamp,
      model: model.id,
      choices: [
        {
          index: 0,
          delta: { role: 'assistant', content: '' },
          finish_reason: null,
        },
      ],
    };
    res.write(`data: ${JSON.stringify(initialChunk)}\n\n`);

    const interval = setInterval(() => {
      if (wordIndex < words.length) {
        const piece = (wordIndex > 0 ? ' ' : '') + words[wordIndex];
        const chunk = {
          id: completionId,
          object: 'chat.completion.chunk',
          created: createdTimestamp,
          model: model.id,
          choices: [
            {
              index: 0,
              delta: { content: piece },
              finish_reason: null,
            },
          ],
        };
        res.write(`data: ${JSON.stringify(chunk)}\n\n`);
        wordIndex++;
      } else {
        clearInterval(interval);
        // Final finish chunk
        const finalChunk = {
          id: completionId,
          object: 'chat.completion.chunk',
          created: createdTimestamp,
          model: model.id,
          choices: [
            {
              index: 0,
              delta: {},
              finish_reason: 'stop',
            },
          ],
        };
        res.write(`data: ${JSON.stringify(finalChunk)}\n\n`);
        res.write('data: [DONE]\n\n');
        res.end();

        recordGatewayMetrics(
          req,
          res,
          model.id,
          promptTokens,
          completionTokens,
          cost,
          '/v1/chat/completions'
        );
      }
    }, 25);

    return;
  }

  // NON-STREAMING RESPONSE
  recordGatewayMetrics(
    req,
    res,
    model.id,
    promptTokens,
    completionTokens,
    cost,
    '/v1/chat/completions'
  );

  res.json({
    id: completionId,
    object: 'chat.completion',
    created: createdTimestamp,
    model: model.id,
    system_fingerprint: 'fp_astropic_sovereign_2026',
    choices: [
      {
        index: 0,
        message: {
          role: 'assistant',
          content: generated.content || null,
          tool_calls: generated.toolCalls || null,
        },
        finish_reason: generated.toolCalls ? 'tool_calls' : 'stop',
      },
    ],
    usage: {
      prompt_tokens: promptTokens,
      completion_tokens: completionTokens,
      total_tokens: promptTokens + completionTokens,
      cached_tokens: 0,
      estimated_cost_usd: cost,
    },
  });
});

export default router;

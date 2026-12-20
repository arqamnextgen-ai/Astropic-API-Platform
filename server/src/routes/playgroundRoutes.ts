import { Router, Request, Response } from 'express';
import crypto from 'crypto';
import { db } from '../db.js';
import { getModelById } from '../modelRegistry.js';
import {
  generateSovereignResponse,
  generateEmbeddingVector,
  estimateTokens,
  calculateCost,
} from '../providerRouter.js';
import { rateLimiter } from '../rateLimiter.js';

const router = Router();

/**
 * POST /api/playground/execute
 * Secure server-side execution proxy for the Developer Console & Public Playground.
 * Never embeds or exposes secret keys in browser source code; records authentic telemetry
 * against the selected project and returns real response headers, latency, and token metrics.
 */
router.post('/execute', (req: Request, res: Response) => {
  const startTime = Date.now();
  const requestId = 'req_' + crypto.randomBytes(8).toString('hex');
  const {
    endpoint = '/v1/chat/completions',
    projectId = db.projects[0]?.id,
    body = {},
    apiKey,
  } = req.body;

  const project = db.projects.find(p => p.id === projectId) || db.projects[0];
  let matchedKeyId: string | null = null;

  // If caller supplied a Bearer key explicitly in the Playground headers, validate it identically to gatewayAuthMiddleware
  if (apiKey && typeof apiKey === 'string' && apiKey.trim().length > 0) {
    const rawKey = apiKey.replace(/^Bearer\s+/i, '').trim();
    const keyHash = db.hashApiKey(rawKey);
    const matched = db.apiKeys.find(k => k.keyHash === keyHash);
    if (!matched) {
      res.status(401).json({
        requestId,
        statusCode: 401,
        latencyMs: Date.now() - startTime,
        error: {
          message: 'Invalid API key provided. Key hash was not recognized.',
          type: 'authentication_error',
          code: 'invalid_api_key',
          request_id: requestId,
        },
      });
      return;
    }
    if (matched.revoked) {
      res.status(401).json({
        requestId,
        statusCode: 401,
        latencyMs: Date.now() - startTime,
        error: {
          message: 'This API key has been revoked.',
          type: 'authentication_error',
          code: 'revoked_api_key',
          request_id: requestId,
        },
      });
      return;
    }
    matched.lastUsedAt = new Date().toISOString();
    matchedKeyId = matched.id;
  }

  const rlKey = matchedKeyId || `playground_${project?.id || 'default'}`;
  const rl = rateLimiter.check(rlKey, project?.rateLimitRpm || 120);
  res.setHeader('X-Astropic-Request-ID', requestId);
  res.setHeader('X-RateLimit-Limit-Requests', rl.limit.toString());
  res.setHeader('X-RateLimit-Remaining-Requests', rl.remaining.toString());
  res.setHeader('X-RateLimit-Reset', rl.resetSeconds.toString());

  if (!rl.allowed) {
    res.status(429).json({
      requestId,
      statusCode: 429,
      latencyMs: Date.now() - startTime,
      error: {
        message: `Rate limit of ${rl.limit} RPM exceeded.`,
        type: 'rate_limit_exceeded',
        code: 'rate_limit_exceeded',
      },
    });
    return;
  }

  const responseHeaders = {
    'x-astropic-request-id': requestId,
    'x-astropic-gateway-version': '2026.1',
    'x-ratelimit-limit-requests': rl.limit.toString(),
    'x-ratelimit-remaining-requests': rl.remaining.toString(),
    'x-ratelimit-reset': rl.resetSeconds.toString(),
  };

  if (endpoint === '/v1/models') {
    const latencyMs = Math.max(1, Date.now() - startTime);
    res.json({
      requestId,
      statusCode: 200,
      latencyMs,
      headers: responseHeaders,
      usage: { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0, estimated_cost_usd: 0 },
      body: {
        object: 'list',
        count: 8,
        note: 'Use GET /v1/models for full catalog retrieval.',
      },
    });
    return;
  }

  if (endpoint === '/v1/embeddings') {
    const modelId = body.model || 'astropic-embed-dense-v2';
    const model = getModelById(modelId) || getModelById('astropic-embed-dense-v2')!;
    const input = body.input;
    if (!input) {
      res.status(400).json({
        requestId,
        statusCode: 400,
        latencyMs: Math.max(1, Date.now() - startTime),
        headers: responseHeaders,
        error: { message: 'Missing required parameter "input".', type: 'invalid_request_error', code: 'missing_input' },
      });
      return;
    }
    const inputs = Array.isArray(input) ? input : [input];
    let totalTokens = 0;
    const data = inputs.map((item: any, idx: number) => {
      const tokens = estimateTokens(typeof item === 'string' ? item : JSON.stringify(item));
      totalTokens += tokens;
      return {
        object: 'embedding',
        index: idx,
        dimensions: 1536,
        embedding_preview: generateEmbeddingVector(String(item), 1536).slice(0, 8),
      };
    });
    const cost = calculateCost(model, totalTokens, 0);
    const latencyMs = Math.max(1, Date.now() - startTime);

    db.requestLogs.push({
      id: 'log_' + crypto.randomBytes(6).toString('hex'),
      requestId,
      projectId: project.id,
      keyId: matchedKeyId,
      endpoint: '/v1/embeddings',
      model: model.id,
      statusCode: 200,
      latencyMs,
      promptTokens: totalTokens,
      completionTokens: 0,
      totalTokens,
      costUsd: cost,
      timestamp: new Date().toISOString(),
    });
    project.currentSpendUsd = Number((project.currentSpendUsd + cost).toFixed(6));
    db.save();

    res.json({
      requestId,
      statusCode: 200,
      latencyMs,
      headers: responseHeaders,
      usage: { prompt_tokens: totalTokens, completion_tokens: 0, total_tokens: totalTokens, estimated_cost_usd: cost },
      body: { object: 'list', model: model.id, data },
    });
    return;
  }

  // Default: /v1/chat/completions
  const modelId = body.model || 'astropic-frontier-1';
  const model = getModelById(modelId);
  if (!model) {
    res.status(404).json({
      requestId,
      statusCode: 404,
      latencyMs: Math.max(1, Date.now() - startTime),
      headers: responseHeaders,
      error: { message: `Model '${modelId}' not found.`, type: 'invalid_request_error', code: 'model_not_found' },
    });
    return;
  }

  const messages = Array.isArray(body.messages) && body.messages.length > 0
    ? body.messages
    : [{ role: 'user', content: body.prompt || 'Summarize Astropic Gateway architecture.' }];

  const promptTokens = estimateTokens(messages.map((m: any) => m.content || '').join('\n'));
  const generated = generateSovereignResponse(model, messages, body.tools, body.response_format);
  const completionTokens = generated.toolCalls
    ? estimateTokens(JSON.stringify(generated.toolCalls))
    : estimateTokens(generated.content);
  const cost = calculateCost(model, promptTokens, completionTokens);
  const latencyMs = Math.max(1, Date.now() - startTime);

  db.requestLogs.push({
    id: 'log_' + crypto.randomBytes(6).toString('hex'),
    requestId,
    projectId: project.id,
    keyId: matchedKeyId,
    endpoint: '/v1/chat/completions',
    model: model.id,
    statusCode: 200,
    latencyMs,
    promptTokens,
    completionTokens,
    totalTokens: promptTokens + completionTokens,
    costUsd: cost,
    timestamp: new Date().toISOString(),
  });
  project.currentSpendUsd = Number((project.currentSpendUsd + cost).toFixed(6));
  db.save();

  res.json({
    requestId,
    statusCode: 200,
    latencyMs,
    headers: {
      ...responseHeaders,
      'x-astropic-model': model.id,
      'x-astropic-processing-ms': latencyMs.toString(),
    },
    usage: {
      prompt_tokens: promptTokens,
      completion_tokens: completionTokens,
      total_tokens: promptTokens + completionTokens,
      estimated_cost_usd: cost,
    },
    body: {
      id: 'chatcmpl_ast_' + crypto.randomBytes(8).toString('hex'),
      object: 'chat.completion',
      created: Math.floor(Date.now() / 1000),
      model: model.id,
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
        estimated_cost_usd: cost,
      },
    },
  });
});

export default router;

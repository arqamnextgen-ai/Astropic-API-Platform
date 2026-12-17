import { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';
import { db, ApiKeyRecord, Project } from './db.js';
import { rateLimiter } from './rateLimiter.js';
import { CONFIG } from './config.js';

export interface AuthenticatedGatewayRequest extends Request {
  apiKeyRecord?: ApiKeyRecord;
  project?: Project;
  requestId?: string;
  startTime?: number;
}

export function gatewayAuthMiddleware(
  req: AuthenticatedGatewayRequest,
  res: Response,
  next: NextFunction
) {
  const startTime = Date.now();
  const requestId = 'req_' + crypto.randomBytes(8).toString('hex');
  req.requestId = requestId;
  req.startTime = startTime;

  res.setHeader('X-Astropic-Request-ID', requestId);
  res.setHeader('X-Astropic-Gateway-Version', '2026.1');

  const authHeader = req.headers['authorization'];
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      error: {
        message: "Missing or malformed Authorization header. Please pass 'Authorization: Bearer sk-astropic-...'",
        type: 'authentication_error',
        code: 'missing_api_key',
        request_id: requestId,
      },
    });
    return;
  }

  const rawKey = authHeader.substring(7).trim();
  const keyHash = db.hashApiKey(rawKey);

  const matchedKey = db.apiKeys.find(k => k.keyHash === keyHash);

  if (!matchedKey) {
    res.status(401).json({
      error: {
        message: 'Invalid API key provided. Key hash was not recognized.',
        type: 'authentication_error',
        code: 'invalid_api_key',
        request_id: requestId,
      },
    });
    return;
  }

  if (matchedKey.revoked) {
    res.status(401).json({
      error: {
        message: 'This API key has been revoked by the project administrator.',
        type: 'authentication_error',
        code: 'revoked_api_key',
        request_id: requestId,
      },
    });
    return;
  }

  // Update last used timestamp
  matchedKey.lastUsedAt = new Date().toISOString();
  req.apiKeyRecord = matchedKey;

  // Resolve project
  const project = db.projects.find(p => p.id === matchedKey.projectId) || db.projects[0];
  req.project = project;

  // Check rate limit
  const rl = rateLimiter.check(matchedKey.id, CONFIG.RATE_LIMIT_DEFAULT_RPM);
  res.setHeader('X-RateLimit-Limit-Requests', rl.limit.toString());
  res.setHeader('X-RateLimit-Remaining-Requests', rl.remaining.toString());
  res.setHeader('X-RateLimit-Reset', rl.resetSeconds.toString());

  if (!rl.allowed) {
    res.status(429).json({
      error: {
        message: `Rate limit of ${rl.limit} requests per minute exceeded. Retry in ${rl.resetSeconds}s.`,
        type: 'rate_limit_exceeded',
        code: 'rate_limit_exceeded',
        request_id: requestId,
      },
    });
    return;
  }

  next();
}

export function recordGatewayMetrics(
  req: AuthenticatedGatewayRequest,
  res: Response,
  modelId: string,
  promptTokens: number,
  completionTokens: number,
  costUsd: number,
  endpoint: string,
  statusCode: number = 200,
  error?: string
) {
  const latencyMs = req.startTime ? Date.now() - req.startTime : 120;
  if (!res.headersSent) {
    res.setHeader('X-Astropic-Processing-Ms', latencyMs.toString());
    res.setHeader('X-Astropic-Model', modelId);
    res.setHeader('X-Astropic-Tokens-Prompt', promptTokens.toString());
    res.setHeader('X-Astropic-Tokens-Completion', completionTokens.toString());
  }

  const logRecord = {
    id: 'log_' + crypto.randomBytes(6).toString('hex'),
    requestId: req.requestId || 'req_' + Date.now(),
    projectId: req.project?.id || CONFIG.DEFAULT_PROJECT_ID,
    keyId: req.apiKeyRecord?.id || null,
    endpoint,
    model: modelId,
    statusCode,
    latencyMs,
    promptTokens,
    completionTokens,
    totalTokens: promptTokens + completionTokens,
    costUsd,
    timestamp: new Date().toISOString(),
    error,
  };

  db.requestLogs.push(logRecord);

  // Update project spend
  if (req.project) {
    req.project.currentSpendUsd = Number((req.project.currentSpendUsd + costUsd).toFixed(6));
  }

  db.save();
}

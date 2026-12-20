import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { CONFIG } from './config.js';
import { gatewayAuthMiddleware } from './gateway.js';

// Route imports
import authRoutes from './routes/authRoutes.js';
import keyRoutes from './routes/keyRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import modelRoutes from './routes/modelRoutes.js';
import chatRoutes from './routes/chatRoutes.js';
import embeddingsRoutes from './routes/embeddingsRoutes.js';
import agentRoutes from './routes/agentRoutes.js';
import multimodalRoutes from './routes/multimodalRoutes.js';
import evalRoutes from './routes/evalRoutes.js';
import usageRoutes from './routes/usageRoutes.js';
import billingRoutes from './routes/billingRoutes.js';
import webhookRoutes from './routes/webhookRoutes.js';
import statusRoutes from './routes/statusRoutes.js';
import aurixRoutes from './routes/aurixRoutes.js';
import orgRoutes from './routes/orgRoutes.js';
import playgroundRoutes from './routes/playgroundRoutes.js';

const app = express();

// Middleware
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Request logging to stdout (never log Authorization headers or secrets)
app.use((req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    if (req.path !== '/api/status' && req.path !== '/v1/health') {
      console.log(`[${new Date().toISOString()}] ${req.method} ${req.path} -> ${res.statusCode} (${duration}ms)`);
    }
  });
  next();
});

// Health, Status & Changelog
app.use('/v1/health', statusRoutes);
app.use('/api/status', statusRoutes);
app.use('/api/changelog', (req, res, next) => {
  req.url = '/changelog';
  statusRoutes(req, res, next);
});

// Developer Auth & Console Management
app.use('/api/auth', authRoutes);
app.use('/api/org', orgRoutes);
app.use('/api/keys', keyRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/usage', usageRoutes);
app.use('/api/billing', billingRoutes);
app.use('/api/webhooks', webhookRoutes);
app.use('/api/aurix', aurixRoutes);
app.use('/api/playground', playgroundRoutes);

// Public model listing
app.use('/v1/models', modelRoutes);

// Gateway Protected Endpoints (OpenAI-compatible & Astropic Sovereign APIs)
app.use('/v1/chat', gatewayAuthMiddleware as any, chatRoutes);
app.use('/v1/completions', gatewayAuthMiddleware as any, chatRoutes);
app.use('/v1/embeddings', gatewayAuthMiddleware as any, embeddingsRoutes);
app.use('/v1/agents', gatewayAuthMiddleware as any, agentRoutes);
app.use('/v1/multimodal', gatewayAuthMiddleware as any, multimodalRoutes);
app.use('/v1/evaluations', gatewayAuthMiddleware as any, evalRoutes);
app.use('/v1/usage', gatewayAuthMiddleware as any, usageRoutes);

// Serve built client static assets when available (production mode)
const clientDistPath = path.resolve(process.cwd(), '..', 'client', 'dist');
const localClientDistPath = path.resolve(process.cwd(), 'client', 'dist');
const resolvedClientDist = fs.existsSync(clientDistPath)
  ? clientDistPath
  : fs.existsSync(localClientDistPath)
    ? localClientDistPath
    : null;

if (resolvedClientDist) {
  app.use(express.static(resolvedClientDist));
}

// API 404 Handler for /v1/* and /api/*
app.use(['/v1', '/api'], (req: Request, res: Response) => {
  res.status(404).json({
    error: {
      message: `The endpoint ${req.method} ${req.originalUrl} does not exist on the Astropic API Gateway.`,
      type: 'invalid_request_error',
      code: 'endpoint_not_found',
    },
  });
});

// SPA fallback or JSON 404
app.use((req: Request, res: Response) => {
  if (resolvedClientDist && req.method === 'GET') {
    res.sendFile(path.join(resolvedClientDist, 'index.html'));
    return;
  }
  res.status(404).json({
    error: {
      message: `The endpoint ${req.method} ${req.path} does not exist on the Astropic API Gateway.`,
      type: 'invalid_request_error',
      code: 'endpoint_not_found',
    },
  });
});

// Global Error Handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('Unhandled Gateway Exception:', err?.message || 'Internal error');
  res.status(500).json({
    error: {
      message: 'An internal error occurred in the Astropic Gateway fabric.',
      type: 'gateway_error',
      code: 'internal_server_error',
    },
  });
});

app.listen(CONFIG.PORT, () => {
  console.log(`================================================================`);
  console.log(` ASTROPIC API PLATFORM — Sovereign Gateway Running on :${CONFIG.PORT}`);
  console.log(` Documentation & Endpoints: http://localhost:${CONFIG.PORT}/v1/models`);
  console.log(` System Health: http://localhost:${CONFIG.PORT}/api/status`);
  console.log(`================================================================`);
});

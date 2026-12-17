import { Router, Request, Response } from 'express';
import { db } from '../db.js';

const router = Router();

// GET /v1/usage & GET /api/usage/summary
router.get(['/', '/summary'], (req: Request, res: Response) => {
  const projectId = (req.query.projectId as string) || db.projects[0].id;
  const project = db.projects.find(p => p.id === projectId) || db.projects[0];

  const projectLogs = db.requestLogs.filter(l => l.projectId === project.id);

  let totalTokens = 0;
  let promptTokens = 0;
  let completionTokens = 0;
  let totalCostUsd = 0;

  const endpointBreakdown: Record<string, number> = {};
  const modelBreakdown: Record<string, { requests: number; tokens: number; cost: number }> = {};

  projectLogs.forEach(l => {
    totalTokens += l.totalTokens;
    promptTokens += l.promptTokens;
    completionTokens += l.completionTokens;
    totalCostUsd += l.costUsd;

    endpointBreakdown[l.endpoint] = (endpointBreakdown[l.endpoint] || 0) + 1;

    if (!modelBreakdown[l.model]) {
      modelBreakdown[l.model] = { requests: 0, tokens: 0, cost: 0 };
    }
    modelBreakdown[l.model].requests += 1;
    modelBreakdown[l.model].tokens += l.totalTokens;
    modelBreakdown[l.model].cost += l.costUsd;
  });

  res.json({
    project_id: project.id,
    project_name: project.name,
    plan: project.plan,
    spend_limit_usd: project.monthlySpendLimitUsd,
    current_spend_usd: Number(totalCostUsd.toFixed(6)),
    metrics: {
      total_requests: projectLogs.length,
      total_tokens: totalTokens,
      prompt_tokens: promptTokens,
      completion_tokens: completionTokens,
      cache_hit_rate: 0.28,
    },
    endpoint_breakdown: endpointBreakdown,
    model_breakdown: modelBreakdown,
    recent_logs: projectLogs.slice(-50).reverse(),
  });
});

export default router;

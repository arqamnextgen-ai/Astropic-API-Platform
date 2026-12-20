import { Router, Request, Response } from 'express';
import { db } from '../db.js';
import { ASTROPIC_MODELS } from '../modelRegistry.js';

const router = Router();

// GET /v1/usage & GET /api/usage/summary
router.get(['/', '/summary'], (req: Request, res: Response) => {
  const projectId = req.query.projectId as string | undefined;
  const project = (projectId ? db.projects.find(p => p.id === projectId) : db.projects[0]) || db.projects[0];

  const projectLogs = projectId
    ? db.requestLogs.filter(l => l.projectId === project.id)
    : db.requestLogs;

  let totalTokens = 0;
  let promptTokens = 0;
  let completionTokens = 0;
  let totalCostUsd = 0;
  let errorCount = 0;
  const latencies: number[] = [];

  const endpointBreakdown: Record<string, number> = {};
  const modelBreakdown: Record<string, { requests: number; tokens: number; cost: number }> = {};
  const dailyMap: Record<string, { date: string; requests: number; tokens: number; costUsd: number }> = {};

  projectLogs.forEach(l => {
    totalTokens += l.totalTokens;
    promptTokens += l.promptTokens;
    completionTokens += l.completionTokens;
    totalCostUsd += l.costUsd;
    if (l.statusCode >= 400) errorCount += 1;
    latencies.push(l.latencyMs);

    endpointBreakdown[l.endpoint] = (endpointBreakdown[l.endpoint] || 0) + 1;

    if (!modelBreakdown[l.model]) {
      modelBreakdown[l.model] = { requests: 0, tokens: 0, cost: 0 };
    }
    modelBreakdown[l.model].requests += 1;
    modelBreakdown[l.model].tokens += l.totalTokens;
    modelBreakdown[l.model].cost += l.costUsd;

    const day = l.timestamp.slice(0, 10);
    if (!dailyMap[day]) {
      dailyMap[day] = { date: day, requests: 0, tokens: 0, costUsd: 0 };
    }
    dailyMap[day].requests += 1;
    dailyMap[day].tokens += l.totalTokens;
    dailyMap[day].costUsd = Number((dailyMap[day].costUsd + l.costUsd).toFixed(6));
  });

  const sortedLatencies = [...latencies].sort((a, b) => a - b);
  const avgLatencyMs = latencies.length > 0
    ? Math.round(latencies.reduce((acc, v) => acc + v, 0) / latencies.length)
    : 0;
  const p95LatencyMs = sortedLatencies.length > 0
    ? sortedLatencies[Math.min(sortedLatencies.length - 1, Math.floor(sortedLatencies.length * 0.95))]
    : 0;
  const errorRatePct = projectLogs.length > 0
    ? Number(((errorCount / projectLogs.length) * 100).toFixed(2))
    : 0;

  const activeKeysCount = db.apiKeys.filter(k =>
    (!projectId || k.projectId === project.id) && !k.revoked
  ).length;

  res.json({
    project_id: project.id,
    project_name: project.name,
    environment: project.environment,
    plan: project.plan,
    spend_limit_usd: project.monthlySpendLimitUsd,
    current_spend_usd: Number(totalCostUsd.toFixed(6)),
    rate_limit_rpm: project.rateLimitRpm || 120,
    alert_threshold_pct: project.alertThresholdPct ?? 80,
    active_projects_count: db.projects.length,
    available_models_count: ASTROPIC_MODELS.length,
    active_keys_count: activeKeysCount,
    metrics: {
      total_requests: projectLogs.length,
      total_tokens: totalTokens,
      prompt_tokens: promptTokens,
      completion_tokens: completionTokens,
      error_count: errorCount,
      error_rate_pct: errorRatePct,
      avg_latency_ms: avgLatencyMs,
      p95_latency_ms: p95LatencyMs,
    },
    endpoint_breakdown: endpointBreakdown,
    model_breakdown: modelBreakdown,
    daily_usage: Object.values(dailyMap).sort((a, b) => a.date.localeCompare(b.date)),
    recent_logs: projectLogs.slice(-50).reverse(),
  });
});

export default router;

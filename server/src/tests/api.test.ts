import test from 'node:test';
import assert from 'node:assert';
import { db } from '../db.js';
import { ASTROPIC_MODELS, getModelById } from '../modelRegistry.js';
import { rateLimiter } from '../rateLimiter.js';
import { agentEngine } from '../agentRunner.js';
import { generateSovereignResponse, estimateTokens, calculateCost, generateEmbeddingVector } from '../providerRouter.js';

test('1. Model Registry contains full model lineup', () => {
  assert.strictEqual(ASTROPIC_MODELS.length >= 8, true);
  const frontier = getModelById('astropic-frontier-1');
  assert.ok(frontier);
  assert.strictEqual(frontier.contextWindow, 2000000);
  assert.strictEqual(frontier.supportsTools, true);
  assert.strictEqual(frontier.supportsStreaming, true);
});

test('2. Cryptographic API Key hashing and one-time display contract', () => {
  const plainKey = db.generatePlainApiKey();
  assert.ok(plainKey.startsWith('sk-astropic-'));
  
  const hash1 = db.hashApiKey(plainKey);
  const hash2 = db.hashApiKey(plainKey);
  assert.strictEqual(hash1, hash2);
  assert.strictEqual(hash1.length, 64); // SHA-256 hex string

  // Verification that wrong key generates mismatch
  const wrongHash = db.hashApiKey('sk-astropic-invalid-key');
  assert.notStrictEqual(hash1, wrongHash);
});

test('3. Rate Limiter token bucket enforces limit and returns reset seconds', () => {
  const testKeyId = 'test_key_rl_' + Date.now();
  const limit = 5;

  // First 5 requests should pass
  for (let i = 0; i < 5; i++) {
    const status = rateLimiter.check(testKeyId, limit);
    assert.strictEqual(status.allowed, true);
  }

  // 6th request must be rejected with 429 semantics
  const blockedStatus = rateLimiter.check(testKeyId, limit);
  assert.strictEqual(blockedStatus.allowed, false);
  assert.strictEqual(blockedStatus.remaining, 0);
  assert.ok(blockedStatus.resetSeconds > 0);
});

test('4. Autonomous Agent Engine executes deterministic multi-step state machine', (t, done) => {
  const task = agentEngine.createTask(
    'proj_astropic_default_01',
    'Automated Test Optimization',
    'Verify invariant constraints in distributed shard cache',
    'astropic-frontier-reasoning-1',
    ['code_execution', 'web_retrieval'],
    false
  );

  assert.ok(['QUEUED', 'PLANNING'].includes(task.status));
  assert.strictEqual(task.steps.length, 3);

  // Poll state progression
  setTimeout(() => {
    const active = db.agentTasks.find(t => t.id === task.id);
    assert.ok(active);
    assert.ok(['PLANNING', 'RUNNING', 'VERIFYING', 'COMPLETED'].includes(active.status));
    done();
  }, 1400);
});

test('5. Cost and token metering adheres to declared pricing matrix', () => {
  const model = getModelById('astropic-frontier-1')!;
  const promptTokens = 1000;
  const completionTokens = 2000;
  const cost = calculateCost(model, promptTokens, completionTokens);
  
  // (1000 * 3 / 1M) + (2000 * 15 / 1M) = 0.003 + 0.030 = 0.033
  assert.strictEqual(cost, 0.033);
});

test('6. Embeddings generator produces normalized 1536-dimensional vectors', () => {
  const text = 'Astropic sovereign frontier infrastructure';
  const vec = generateEmbeddingVector(text, 1536);
  assert.strictEqual(vec.length, 1536);
  assert.ok(typeof vec[0] === 'number');
  assert.ok(vec[0] >= -1.0 && vec[0] <= 1.0);
});

test('7. Sovereign response generator handles reasoning & code workloads', () => {
  const reasoningModel = getModelById('astropic-frontier-reasoning-1')!;
  const reasoningRes = generateSovereignResponse(
    reasoningModel,
    [{ role: 'user', content: 'Calculate distributed cluster speedup' }]
  );
  assert.ok(reasoningRes.content.includes('Deconstruction'));
  assert.ok(reasoningRes.content.includes('Verification'));

  const codeModel = getModelById('astropic-code-synthesizer')!;
  const codeRes = generateSovereignResponse(
    codeModel,
    [{ role: 'user', content: 'Write a TypeScript client' }]
  );
  assert.ok(codeRes.content.includes('```typescript'));
});

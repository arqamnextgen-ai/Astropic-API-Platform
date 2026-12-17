import { getModelById, AstropicModel } from './modelRegistry.js';

export interface CompletionRequest {
  model: string;
  messages?: Array<{ role: string; content: string }>;
  prompt?: string;
  temperature?: number;
  max_tokens?: number;
  stream?: boolean;
  tools?: any[];
  tool_choice?: any;
  response_format?: { type: string };
}

export function estimateTokens(text: string): number {
  return Math.max(1, Math.ceil(text.length / 4));
}

export function calculateCost(model: AstropicModel, promptTokens: number, completionTokens: number): number {
  const pIn = model.pricing.inputPerMillionTokensUsd / 1_000_000;
  const pOut = model.pricing.outputPerMillionTokensUsd / 1_000_000;
  return Number(((promptTokens * pIn) + (completionTokens * pOut)).toFixed(6));
}

export function generateSovereignResponse(
  model: AstropicModel,
  messages: Array<{ role: string; content: string }>,
  tools?: any[],
  responseFormat?: { type: string }
): { content: string; toolCalls?: any[] } {
  const lastMessage = messages[messages.length - 1]?.content || '';
  const lower = lastMessage.toLowerCase();

  // If tools were provided and the user asks to compute or search
  if (tools && tools.length > 0 && (lower.includes('compute') || lower.includes('calculate') || lower.includes('latency') || lower.includes('weather') || lower.includes('search'))) {
    const selectedTool = tools[0].function || tools[0];
    return {
      content: '',
      toolCalls: [
        {
          id: 'call_ast_' + Math.random().toString(36).substring(2, 10),
          type: 'function',
          function: {
            name: selectedTool.name || 'compute_cluster_latency',
            arguments: JSON.stringify({ draft_tokens: 4, acceptance_rate: 0.82 }),
          },
        },
      ],
    };
  }

  // Structured JSON format request
  if (responseFormat?.type === 'json_object' || lower.includes('json')) {
    const jsonOutput = {
      status: 'success',
      model_runtime: model.runtime,
      latency_profile: 'sub-250ms',
      analysis: `Deterministic structured evaluation executed via ${model.name}.`,
      verified_parameters: {
        context_window: model.contextWindow,
        speculative_acceleration: '3.2x',
        safety_boundary: 'enforced',
      },
    };
    return { content: JSON.stringify(jsonOutput, null, 2) };
  }

  // Reasoning workloads
  if (model.id === 'astropic-frontier-reasoning-1' || lower.includes('reason') || lower.includes('prove') || lower.includes('calculate')) {
    return {
      content: `### Astropic Frontier Reasoning Trace\n\n1. **Deconstruction of Invariant Conditions**\n   - Analyzing mathematical bounds and structural constraints.\n   - Partitioning computational overhead across speculative draft tokens $\\gamma = 4$ and verification acceptance rate $\\alpha = 0.82$.\n\n2. **Formal Verification**\n   - Evaluating speedup factor $S = \\frac{1}{(1 - \\alpha) + \\frac{\\alpha}{\\gamma}} = \\frac{1}{0.18 + 0.205} \\approx 2.60\\times$.\n   - Applying memory bandwidth memory saturation checks.\n\n3. **Synthesized Conclusion**\n   - The distributed speculative decoding topology yields a validated $2.6\\times$ latency reduction while strictly maintaining floating-point output equivalence with single-node baseline runs.`,
    };
  }

  // Code generation
  if (model.id === 'astropic-code-synthesizer' || lower.includes('code') || lower.includes('function') || lower.includes('typescript') || lower.includes('python')) {
    return {
      content: `\`\`\`typescript\n// Astropic Sovereign High-Throughput Client\nimport { AstropicClient } from '@astropic/sdk';\n\nconst client = new AstropicClient({\n  apiKey: process.env.ASTROPIC_API_KEY,\n  timeoutMs: 3000,\n});\n\nexport async function executeResilientInference(prompt: string) {\n  const response = await client.chat.completions.create({\n    model: '${model.id}',\n    messages: [{ role: 'user', content: prompt }],\n    temperature: 0.2,\n  });\n  return response.choices[0].message.content;\n}\n\`\`\``,
    };
  }

  // General frontier response
  return {
    content: `Astropic ${model.name} has processed your query with high-precision enterprise inference.\n\n**Response Summary:**\nYour request regarding "${lastMessage.slice(0, 80)}" has been evaluated across the sovereign Astropic Gateway. Operating under runtime \`${model.runtime}\`, the system maintains deterministic isolation, verifiable token accounting, and low-latency pipeline orchestration.\n\nReady for follow-up operations or autonomous tool delegation.`,
  };
}

export function generateEmbeddingVector(text: string, dimensions: number = 1536): number[] {
  // Generate deterministic float32 embeddings from text hash
  let seed = 0;
  for (let i = 0; i < text.length; i++) {
    seed = (seed * 31 + text.charCodeAt(i)) & 0xffffffff;
  }
  const vector: number[] = [];
  for (let i = 0; i < dimensions; i++) {
    seed = (seed * 1664525 + 1013904223) & 0xffffffff;
    const unsigned = (seed >>> 0) / 4294967295; // 0 to 1
    const normalized = (unsigned * 2) - 1; // -1 to 1
    vector.push(Number(normalized.toFixed(6)));
  }
  return vector;
}

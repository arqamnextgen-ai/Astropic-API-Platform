export interface AstropicModel {
  id: string;
  name: string;
  family: string;
  version: string;
  description: string;
  runtime: string;
  contextWindow: number;
  maxOutputTokens: number;
  supportedInputModalities: ('text' | 'image' | 'audio' | 'video' | 'document' | 'code')[];
  supportedOutputModalities: ('text' | 'code' | 'vector' | 'audio' | 'image')[];
  supportsTools: boolean;
  supportsStructuredOutput: boolean;
  supportsStreaming: boolean;
  pricing: {
    inputPerMillionTokensUsd: number;
    outputPerMillionTokensUsd: number;
    cachedInputPerMillionTokensUsd: number;
  };
  operationalStatus: 'operational' | 'degraded' | 'maintenance';
  isAgiAsiTrack?: boolean;
}

export const ASTROPIC_MODELS: AstropicModel[] = [
  {
    id: 'astropic-frontier-1',
    name: 'Astropic Frontier Ultra',
    family: 'Frontier',
    version: '2026.10-rev3',
    description: 'Flagship frontier foundation model with 2M token context, state-of-the-art multimodal reasoning, and deep agent tool orchestration.',
    runtime: 'Astropic TensorRT-vLLM Sovereign Cluster',
    contextWindow: 2000000,
    maxOutputTokens: 8192,
    supportedInputModalities: ['text', 'image', 'document', 'audio'],
    supportedOutputModalities: ['text', 'code'],
    supportsTools: true,
    supportsStructuredOutput: true,
    supportsStreaming: true,
    pricing: {
      inputPerMillionTokensUsd: 3.00,
      outputPerMillionTokensUsd: 15.00,
      cachedInputPerMillionTokensUsd: 0.75,
    },
    operationalStatus: 'operational',
  },
  {
    id: 'astropic-frontier-reasoning-1',
    name: 'Astropic Frontier Reasoning',
    family: 'Frontier',
    version: '2026.10-R1',
    description: 'Deep chain-of-thought mathematical reasoning, competitive programming, and formal verification engine with internal reflection cycles.',
    runtime: 'Astropic Dedicated Speculative Cluster',
    contextWindow: 1000000,
    maxOutputTokens: 16384,
    supportedInputModalities: ['text', 'code', 'document'],
    supportedOutputModalities: ['text', 'code'],
    supportsTools: true,
    supportsStructuredOutput: true,
    supportsStreaming: true,
    pricing: {
      inputPerMillionTokensUsd: 5.00,
      outputPerMillionTokensUsd: 25.00,
      cachedInputPerMillionTokensUsd: 1.25,
    },
    operationalStatus: 'operational',
    isAgiAsiTrack: true,
  },
  {
    id: 'astropic-quantum-1',
    name: 'Astropic Quantum Standard',
    family: 'Quantum',
    version: '2026.09-v4',
    description: 'High-throughput, balanced intelligence model optimized for production conversational systems and workflow automation.',
    runtime: 'Astropic Edge Optimized Engine',
    contextWindow: 256000,
    maxOutputTokens: 4096,
    supportedInputModalities: ['text', 'image'],
    supportedOutputModalities: ['text'],
    supportsTools: true,
    supportsStructuredOutput: true,
    supportsStreaming: true,
    pricing: {
      inputPerMillionTokensUsd: 0.80,
      outputPerMillionTokensUsd: 3.20,
      cachedInputPerMillionTokensUsd: 0.20,
    },
    operationalStatus: 'operational',
  },
  {
    id: 'astropic-quantum-flash',
    name: 'Astropic Quantum Flash',
    family: 'Quantum',
    version: '2026.10-flash',
    description: 'Ultra-low latency model engineered for sub-100ms time-to-first-token responses and real-time interactive user interfaces.',
    runtime: 'Astropic Flash Micro-Runtime',
    contextWindow: 128000,
    maxOutputTokens: 4096,
    supportedInputModalities: ['text', 'code'],
    supportedOutputModalities: ['text', 'code'],
    supportsTools: true,
    supportsStructuredOutput: true,
    supportsStreaming: true,
    pricing: {
      inputPerMillionTokensUsd: 0.15,
      outputPerMillionTokensUsd: 0.60,
      cachedInputPerMillionTokensUsd: 0.04,
    },
    operationalStatus: 'operational',
  },
  {
    id: 'astropic-multimodal-studio',
    name: 'Astropic Omnimodal 1.2',
    family: 'Omnimodal',
    version: '2026.08',
    description: 'Comprehensive cross-modal intelligence engine supporting high-resolution vision, speech-to-speech, and spatiotemporal video understanding.',
    runtime: 'Astropic Vision-Audio Pipeline',
    contextWindow: 512000,
    maxOutputTokens: 4096,
    supportedInputModalities: ['text', 'image', 'audio', 'video'],
    supportedOutputModalities: ['text', 'image', 'audio'],
    supportsTools: true,
    supportsStructuredOutput: true,
    supportsStreaming: true,
    pricing: {
      inputPerMillionTokensUsd: 2.50,
      outputPerMillionTokensUsd: 10.00,
      cachedInputPerMillionTokensUsd: 0.62,
    },
    operationalStatus: 'operational',
  },
  {
    id: 'astropic-embed-dense-v2',
    name: 'Astropic Dense Embeddings',
    family: 'Embedding',
    version: '2026.06-v2',
    description: '1,536-dimensional semantic representation model with MTEB leading multilingual retrieval and cross-encoder re-ranking capabilities.',
    runtime: 'Astropic Vector Accelerator',
    contextWindow: 8192,
    maxOutputTokens: 1536,
    supportedInputModalities: ['text'],
    supportedOutputModalities: ['vector'],
    supportsTools: false,
    supportsStructuredOutput: false,
    supportsStreaming: false,
    pricing: {
      inputPerMillionTokensUsd: 0.05,
      outputPerMillionTokensUsd: 0.00,
      cachedInputPerMillionTokensUsd: 0.01,
    },
    operationalStatus: 'operational',
  },
  {
    id: 'astropic-code-synthesizer',
    name: 'Astropic CodeForge Pro',
    family: 'Code',
    version: '2026.09',
    description: 'Dedicated software engineering model with verified syntax trees, multi-file refactoring, test synthesis, and git conflict resolution.',
    runtime: 'Astropic Code Sandbox Engine',
    contextWindow: 128000,
    maxOutputTokens: 8192,
    supportedInputModalities: ['text', 'code'],
    supportedOutputModalities: ['code', 'text'],
    supportsTools: true,
    supportsStructuredOutput: true,
    supportsStreaming: true,
    pricing: {
      inputPerMillionTokensUsd: 0.75,
      outputPerMillionTokensUsd: 3.00,
      cachedInputPerMillionTokensUsd: 0.18,
    },
    operationalStatus: 'operational',
  },
  {
    id: 'astropic-aurix-enterprise-v1',
    name: 'Aurix Enterprise Orchestrator',
    family: 'Aurix',
    version: '2026.10-enterprise',
    description: 'Sovereign multi-agent enterprise orchestrator bridging Astropic gateway with corporate knowledge bases and ERP APIs.',
    runtime: 'Aurix mTLS Enterprise Fabric',
    contextWindow: 256000,
    maxOutputTokens: 8192,
    supportedInputModalities: ['text', 'document'],
    supportedOutputModalities: ['text'],
    supportsTools: true,
    supportsStructuredOutput: true,
    supportsStreaming: true,
    pricing: {
      inputPerMillionTokensUsd: 4.00,
      outputPerMillionTokensUsd: 16.00,
      cachedInputPerMillionTokensUsd: 1.00,
    },
    operationalStatus: 'operational',
  },
];

export function getModelById(id: string): AstropicModel | undefined {
  return ASTROPIC_MODELS.find(m => m.id === id);
}

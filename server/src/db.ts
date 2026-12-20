import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { CONFIG } from './config.js';

export interface User {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  role?: 'owner' | 'admin' | 'developer' | 'viewer';
  createdAt: string;
}

export interface Organisation {
  id: string;
  name: string;
  slug: string;
  tier: string;
  billingEmail: string;
  createdAt: string;
}

export interface TeamMember {
  id: string;
  organisationId: string;
  name: string;
  email: string;
  role: 'owner' | 'admin' | 'developer' | 'viewer';
  status: 'active' | 'invited';
  joinedAt: string;
}

export interface Project {
  id: string;
  organisationId?: string;
  userId: string;
  name: string;
  description: string;
  environment: 'development' | 'staging' | 'production';
  plan: string;
  monthlySpendLimitUsd: number;
  currentSpendUsd: number;
  rateLimitRpm?: number;
  alertThresholdPct?: number;
  createdAt: string;
}

export interface ApiKeyRecord {
  id: string;
  userId: string;
  projectId: string;
  name: string;
  keyPrefix: string; // e.g. "sk-astropic-7a8f..."
  keyHash: string;   // SHA-256 hash of plaintext key
  scopes: string[];  // e.g. ["*", "chat:write", "models:read", "agents:write"]
  environment?: 'production' | 'staging' | 'development';
  expiresAt?: string | null;
  rotatedFromKeyId?: string | null;
  revoked: boolean;
  createdAt: string;
  lastUsedAt: string | null;
}

export interface RequestLogRecord {
  id: string;
  requestId: string;
  projectId: string;
  keyId: string | null;
  endpoint: string;
  model: string;
  statusCode: number;
  latencyMs: number;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  costUsd: number;
  timestamp: string;
  error?: string;
}

export interface AgentTaskRecord {
  id: string;
  projectId: string;
  name: string;
  goal: string;
  model: string;
  status: 'QUEUED' | 'PLANNING' | 'AWAITING_APPROVAL' | 'RUNNING' | 'VERIFYING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
  steps: Array<{
    stepNumber: number;
    description: string;
    action?: string;
    result?: string;
    status: 'pending' | 'running' | 'completed' | 'failed' | 'requires_approval';
  }>;
  logs: Array<{
    timestamp: string;
    level: string;
    message: string;
  }>;
  result?: any;
  createdAt: string;
  updatedAt: string;
}

export interface WebhookRecord {
  id: string;
  projectId: string;
  url: string;
  events: string[];
  secret: string;
  active: boolean;
  lastDeliveryStatus?: string;
  lastDeliveryAt?: string | null;
  createdAt: string;
}

export interface PaymentMethodRecord {
  id: string;
  organisationId: string;
  brand: string;
  last4: string;
  expMonth: number;
  expYear: number;
  isDefault: boolean;
}

class Database {
  private dbPath: string;
  public organisations: Organisation[] = [];
  public teamMembers: TeamMember[] = [];
  public users: User[] = [];
  public projects: Project[] = [];
  public apiKeys: ApiKeyRecord[] = [];
  public requestLogs: RequestLogRecord[] = [];
  public agentTasks: AgentTaskRecord[] = [];
  public webhooks: WebhookRecord[] = [];
  public paymentMethods: PaymentMethodRecord[] = [];

  constructor() {
    this.dbPath = path.join(CONFIG.DATA_DIR, 'astropic_store.json');
    this.init();
  }

  private init() {
    if (!fs.existsSync(CONFIG.DATA_DIR)) {
      fs.mkdirSync(CONFIG.DATA_DIR, { recursive: true });
    }

    if (fs.existsSync(this.dbPath)) {
      try {
        const raw = fs.readFileSync(this.dbPath, 'utf-8');
        const data = JSON.parse(raw);
        this.organisations = data.organisations || [];
        this.teamMembers = data.teamMembers || [];
        this.users = data.users || [];
        this.projects = data.projects || [];
        this.apiKeys = data.apiKeys || [];
        this.requestLogs = data.requestLogs || [];
        this.agentTasks = data.agentTasks || [];
        this.webhooks = data.webhooks || [];
        this.paymentMethods = data.paymentMethods || [];
        this.ensureOrgDefaults();
      } catch (err) {
        console.warn('Could not parse database file, initializing defaults', err);
        this.seedDefaults();
      }
    } else {
      this.seedDefaults();
    }
  }

  private ensureOrgDefaults() {
    let dirty = false;
    if (this.organisations.length === 0) {
      this.organisations = [
        {
          id: 'org_astropic_core',
          name: 'Astropic Engineering',
          slug: 'astropic-engineering',
          tier: 'Ultra Pro',
          billingEmail: 'billing@astropic.com',
          createdAt: new Date().toISOString(),
        },
      ];
      dirty = true;
    }
    if (this.teamMembers.length === 0 && this.users.length > 0) {
      this.teamMembers = [
        {
          id: 'tm_ast_owner_01',
          organisationId: this.organisations[0].id,
          name: this.users[0].name,
          email: this.users[0].email,
          role: 'owner',
          status: 'active',
          joinedAt: this.users[0].createdAt,
        },
      ];
      dirty = true;
    }
    this.projects.forEach(p => {
      if (!p.organisationId) {
        p.organisationId = this.organisations[0].id;
        dirty = true;
      }
      if (p.alertThresholdPct === undefined) {
        p.alertThresholdPct = 80;
        dirty = true;
      }
    });
    this.apiKeys.forEach(k => {
      if (!k.environment) {
        const proj = this.projects.find(p => p.id === k.projectId);
        k.environment = proj?.environment || 'production';
        dirty = true;
      }
    });
    if (dirty) this.save();
  }

  public save() {
    try {
      const data = {
        organisations: this.organisations,
        teamMembers: this.teamMembers,
        users: this.users,
        projects: this.projects,
        apiKeys: this.apiKeys,
        requestLogs: this.requestLogs.slice(-1000),
        agentTasks: this.agentTasks,
        webhooks: this.webhooks,
        paymentMethods: this.paymentMethods,
      };
      fs.writeFileSync(this.dbPath, JSON.stringify(data, null, 2), 'utf-8');
    } catch (e) {
      console.error('Error saving database:', e);
    }
  }

  private seedDefaults() {
    const defaultUserId = 'user_astropic_demo_admin';
    const defaultOrgId = 'org_astropic_core';
    const demoPasswordHash = this.hashPassword('AstropicEnterprise2026!');

    this.organisations = [
      {
        id: defaultOrgId,
        name: 'Astropic Engineering',
        slug: 'astropic-engineering',
        tier: 'Ultra Pro',
        billingEmail: 'billing@astropic.com',
        createdAt: new Date().toISOString(),
      },
    ];

    this.users = [
      {
        id: defaultUserId,
        email: 'developer@astropic.com',
        name: 'Lead AI Engineer',
        passwordHash: demoPasswordHash,
        role: 'owner',
        createdAt: new Date().toISOString(),
      },
    ];

    this.teamMembers = [
      {
        id: 'tm_ast_owner_01',
        organisationId: defaultOrgId,
        name: 'Lead AI Engineer',
        email: 'developer@astropic.com',
        role: 'owner',
        status: 'active',
        joinedAt: new Date().toISOString(),
      },
    ];

    const defaultProjId = CONFIG.DEFAULT_PROJECT_ID;
    this.projects = [
      {
        id: defaultProjId,
        organisationId: defaultOrgId,
        userId: defaultUserId,
        name: 'Enterprise Core Frontier',
        description: 'Production Autonomous AI & Gateway Workload',
        environment: 'production',
        plan: 'Ultra Pro',
        monthlySpendLimitUsd: 2500,
        currentSpendUsd: 0.02954,
        rateLimitRpm: 2500,
        alertThresholdPct: 80,
        createdAt: new Date().toISOString(),
      },
      {
        id: 'proj_astropic_staging_02',
        organisationId: defaultOrgId,
        userId: defaultUserId,
        name: 'Aurix & Agent Lab',
        description: 'Multi-modal research and multi-step agent testing',
        environment: 'staging',
        plan: 'Pro',
        monthlySpendLimitUsd: 1000,
        currentSpendUsd: 0,
        rateLimitRpm: 300,
        alertThresholdPct: 80,
        createdAt: new Date().toISOString(),
      },
    ];

    // Seed a valid default local gateway API key hash (plaintext is never stored)
    const demoPlainKey = 'sk-astropic-demo-live-key-2026-prod';
    const demoHash = this.hashApiKey(demoPlainKey);

    this.apiKeys = [
      {
        id: 'ast_key_primary_enterprise',
        userId: defaultUserId,
        projectId: defaultProjId,
        name: 'Production Primary Gateway Key',
        keyPrefix: 'sk-astropic-demo...',
        keyHash: demoHash,
        scopes: ['*'],
        environment: 'production',
        expiresAt: null,
        rotatedFromKeyId: null,
        revoked: false,
        createdAt: new Date().toISOString(),
        lastUsedAt: new Date().toISOString(),
      },
    ];

    // Seed initial verifiable operational logs matching project currentSpendUsd
    this.requestLogs = [
      {
        id: 'log_01',
        requestId: 'req_8f102a1b',
        projectId: defaultProjId,
        keyId: 'ast_key_primary_enterprise',
        endpoint: '/v1/chat/completions',
        model: 'astropic-frontier-1',
        statusCode: 200,
        latencyMs: 312,
        promptTokens: 142,
        completionTokens: 284,
        totalTokens: 426,
        costUsd: 0.004686,
        timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
      },
      {
        id: 'log_02',
        requestId: 'req_91b2c40d',
        projectId: defaultProjId,
        keyId: 'ast_key_primary_enterprise',
        endpoint: '/v1/chat/completions',
        model: 'astropic-frontier-reasoning-1',
        statusCode: 200,
        latencyMs: 745,
        promptTokens: 520,
        completionTokens: 890,
        totalTokens: 1410,
        costUsd: 0.02485,
        timestamp: new Date(Date.now() - 1000 * 60 * 18).toISOString(),
      },
      {
        id: 'log_03',
        requestId: 'req_a4e819cd',
        projectId: defaultProjId,
        keyId: 'ast_key_primary_enterprise',
        endpoint: '/v1/embeddings',
        model: 'astropic-embed-dense-v2',
        statusCode: 200,
        latencyMs: 48,
        promptTokens: 82,
        completionTokens: 0,
        totalTokens: 82,
        costUsd: 0.000004,
        timestamp: new Date(Date.now() - 1000 * 60 * 42).toISOString(),
      },
    ];

    this.agentTasks = [
      {
        id: 'task_ast_01a9df8812c',
        projectId: defaultProjId,
        name: 'Database Latency & Index Optimizer',
        goal: 'Profile query executions and generate B-tree composite index proposals',
        model: 'astropic-frontier-reasoning-1',
        status: 'COMPLETED',
        steps: [
          { stepNumber: 1, description: 'Analyze slow query logs across 1M rows', status: 'completed', result: 'Identified 3 unbounded table scans in transaction table' },
          { stepNumber: 2, description: 'Calculate index selectivity and cardinality', status: 'completed', result: 'Proposed compound index (tenant_id, created_at, status)' },
          { stepNumber: 3, description: 'Generate deterministic migration script', status: 'completed', result: 'Migration script validated in isolated sandbox' },
        ],
        logs: [
          { timestamp: new Date(Date.now() - 3600000).toISOString(), level: 'INFO', message: 'Task initialized by autonomous orchestrator' },
          { timestamp: new Date(Date.now() - 3550000).toISOString(), level: 'INFO', message: 'Step 1 verification succeeded' },
          { timestamp: new Date(Date.now() - 3500000).toISOString(), level: 'INFO', message: 'Task completed successfully' },
        ],
        result: { recommendation: 'CREATE INDEX idx_transactions_tenant_date ON transactions (tenant_id, created_at DESC);' },
        createdAt: new Date(Date.now() - 3600000).toISOString(),
        updatedAt: new Date(Date.now() - 3500000).toISOString(),
      },
    ];

    this.paymentMethods = [];
    this.save();
  }

  public hashApiKey(plaintextKey: string): string {
    return crypto.createHash('sha256').update(plaintextKey).digest('hex');
  }

  public hashPassword(password: string): string {
    return crypto.createHash('sha256').update(password + 'astropic_salt_9281').digest('hex');
  }

  public generatePlainApiKey(): string {
    const entropy = crypto.randomBytes(24).toString('hex');
    return `sk-astropic-${entropy}`;
  }
}

export const db = new Database();

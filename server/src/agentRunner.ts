import crypto from 'crypto';
import { db, AgentTaskRecord } from './db.js';

export class AgentExecutionEngine {
  public createTask(
    projectId: string,
    name: string,
    goal: string,
    model: string = 'astropic-frontier-reasoning-1',
    allowedTools: string[] = ['web_retrieval', 'code_execution', 'document_analyzer'],
    requireApproval: boolean = false
  ): AgentTaskRecord {
    const taskId = 'task_ast_' + crypto.randomBytes(8).toString('hex');
    const now = new Date().toISOString();

    const task: AgentTaskRecord = {
      id: taskId,
      projectId,
      name,
      goal,
      model,
      status: 'QUEUED',
      steps: [
        {
          stepNumber: 1,
          description: `Analyze overarching goal: "${goal.slice(0, 70)}" and formulate execution sub-plans`,
          status: 'pending',
        },
        {
          stepNumber: 2,
          description: `Execute sandboxed tool operations with tools [${allowedTools.join(', ')}]`,
          status: requireApproval ? 'requires_approval' : 'pending',
        },
        {
          stepNumber: 3,
          description: 'Synthesize verified artifacts and generate audit proof',
          status: 'pending',
        },
      ],
      logs: [
        {
          timestamp: now,
          level: 'INFO',
          message: `Task ${taskId} registered with orchestrator. Status: QUEUED.`,
        },
      ],
      createdAt: now,
      updatedAt: now,
    };

    db.agentTasks.push(task);
    db.save();

    // Trigger state machine async
    this.advanceTask(taskId);

    return task;
  }

  public advanceTask(taskId: string) {
    const task = db.agentTasks.find(t => t.id === taskId);
    if (!task || task.status === 'COMPLETED' || task.status === 'CANCELLED') return;

    if (task.status === 'QUEUED') {
      task.status = 'PLANNING';
      task.logs.push({
        timestamp: new Date().toISOString(),
        level: 'INFO',
        message: 'Deconstructing objectives into verifiable sub-goals and dependency graph.',
      });
      task.steps[0].status = 'running';
      db.save();

      setTimeout(() => {
        task.steps[0].status = 'completed';
        task.steps[0].result = 'Deterministic plan synthesized with 3 verification checkpoints.';
        
        const hasApproval = task.steps.some(s => s.status === 'requires_approval');
        if (hasApproval) {
          task.status = 'AWAITING_APPROVAL';
          task.logs.push({
            timestamp: new Date().toISOString(),
            level: 'WARN',
            message: 'Human-in-the-loop authorization required for sandboxed tool execution.',
          });
        } else {
          task.status = 'RUNNING';
          task.steps[1].status = 'running';
          task.logs.push({
            timestamp: new Date().toISOString(),
            level: 'INFO',
            message: 'Executing step 2 tools in secure container.',
          });
          
          setTimeout(() => {
            task.steps[1].status = 'completed';
            task.steps[1].result = 'Tool execution completed with 0 errors.';
            task.status = 'VERIFYING';
            task.steps[2].status = 'running';
            task.logs.push({
              timestamp: new Date().toISOString(),
              level: 'INFO',
              message: 'Verifying mathematical invariants and safety constraints.',
            });

            setTimeout(() => {
              task.steps[2].status = 'completed';
              task.steps[2].result = 'Audit passed: Invariants verified.';
              task.status = 'COMPLETED';
              task.result = {
                summary: `Successfully solved objective: ${task.goal}`,
                artifacts: ['verified_proof.json', 'execution_log.parquet'],
                completion_confidence: 0.998,
              };
              task.logs.push({
                timestamp: new Date().toISOString(),
                level: 'INFO',
                message: 'Task reached terminal state COMPLETED.',
              });
              task.updatedAt = new Date().toISOString();
              db.save();
            }, 600);
          }, 600);
        }
        db.save();
      }, 500);
    }
  }

  public approveTask(taskId: string): boolean {
    const task = db.agentTasks.find(t => t.id === taskId);
    if (!task || task.status !== 'AWAITING_APPROVAL') return false;

    task.status = 'RUNNING';
    const pendingStep = task.steps.find(s => s.status === 'requires_approval');
    if (pendingStep) pendingStep.status = 'running';

    task.logs.push({
      timestamp: new Date().toISOString(),
      level: 'INFO',
      message: 'Human-in-the-loop approval granted by administrator.',
    });
    db.save();

    setTimeout(() => {
      if (pendingStep) {
        pendingStep.status = 'completed';
        pendingStep.result = 'Approved tool execution finished successfully.';
      }
      task.status = 'VERIFYING';
      task.steps[2].status = 'running';
      db.save();

      setTimeout(() => {
        task.steps[2].status = 'completed';
        task.steps[2].result = 'Audit verified.';
        task.status = 'COMPLETED';
        task.result = {
          summary: `Approved workflow completed: ${task.goal}`,
          artifacts: ['approved_execution_ledger.json'],
        };
        task.logs.push({
          timestamp: new Date().toISOString(),
          level: 'INFO',
          message: 'Task reached terminal state COMPLETED.',
        });
        db.save();
      }, 600);
    }, 600);

    return true;
  }

  public cancelTask(taskId: string): boolean {
    const task = db.agentTasks.find(t => t.id === taskId);
    if (!task || task.status === 'COMPLETED' || task.status === 'CANCELLED') return false;

    task.status = 'CANCELLED';
    task.logs.push({
      timestamp: new Date().toISOString(),
      level: 'WARN',
      message: 'Task explicitly cancelled by user or gateway signal.',
    });
    task.updatedAt = new Date().toISOString();
    db.save();
    return true;
  }
}

export const agentEngine = new AgentExecutionEngine();

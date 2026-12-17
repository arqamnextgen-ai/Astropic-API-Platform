import { Router, Response } from 'express';
import { AuthenticatedGatewayRequest } from '../gateway.js';
import { agentEngine } from '../agentRunner.js';
import { db } from '../db.js';

const router = Router();

// POST /v1/agents/tasks - Submit autonomous agent workflow
router.post('/tasks', (req: AuthenticatedGatewayRequest, res: Response) => {
  const {
    name = 'Autonomous System Task',
    goal,
    model = 'astropic-frontier-reasoning-1',
    allowed_tools = ['web_retrieval', 'code_execution', 'document_analyzer'],
    require_approval = false,
  } = req.body;

  if (!goal) {
    res.status(400).json({
      error: {
        message: 'Missing required parameter: "goal".',
        type: 'invalid_request_error',
        code: 'missing_goal',
      },
    });
    return;
  }

  const projectId = req.project?.id || 'proj_astropic_default_01';
  const task = agentEngine.createTask(
    projectId,
    name,
    goal,
    model,
    allowed_tools,
    require_approval
  );

  res.status(201).json({
    task_id: task.id,
    project_id: task.projectId,
    name: task.name,
    goal: task.goal,
    model: task.model,
    status: task.status,
    steps: task.steps,
    logs: task.logs,
    created_at: task.createdAt,
  });
});

// GET /v1/agents/tasks/:task_id - Inspect task status
router.get('/tasks/:task_id', (req: AuthenticatedGatewayRequest, res: Response) => {
  const task = db.agentTasks.find(t => t.id === req.params.task_id);
  if (!task) {
    res.status(404).json({
      error: {
        message: `Agent task '${req.params.task_id}' not found.`,
        type: 'invalid_request_error',
        code: 'task_not_found',
      },
    });
    return;
  }

  res.json(task);
});

// POST /v1/agents/tasks/:task_id/approve - Grant human-in-the-loop authorization
router.post('/tasks/:task_id/approve', (req: AuthenticatedGatewayRequest, res: Response) => {
  const success = agentEngine.approveTask(req.params.task_id);
  if (!success) {
    res.status(400).json({
      error: {
        message: `Task '${req.params.task_id}' is not in AWAITING_APPROVAL state or was not found.`,
        type: 'invalid_request_error',
        code: 'cannot_approve_task',
      },
    });
    return;
  }

  const task = db.agentTasks.find(t => t.id === req.params.task_id);
  res.json({
    message: 'Task execution approved. Transitioned to RUNNING.',
    task,
  });
});

// POST /v1/agents/tasks/:task_id/cancel - Abort task
router.post('/tasks/:task_id/cancel', (req: AuthenticatedGatewayRequest, res: Response) => {
  const success = agentEngine.cancelTask(req.params.task_id);
  if (!success) {
    res.status(400).json({
      error: {
        message: `Task '${req.params.task_id}' cannot be cancelled.`,
        type: 'invalid_request_error',
        code: 'cannot_cancel_task',
      },
    });
    return;
  }

  const task = db.agentTasks.find(t => t.id === req.params.task_id);
  res.json({
    message: 'Task cancelled successfully.',
    task,
  });
});

export default router;

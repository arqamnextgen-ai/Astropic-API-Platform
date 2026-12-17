import React, { useEffect, useState } from 'react';
import { Bot, Plus, CheckCircle, Clock, ShieldAlert, Play, XCircle, RefreshCw } from 'lucide-react';

export const AgentsPage: React.FC = () => {
  const [tasks, setTasks] = useState<any[]>([]);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [goal, setGoal] = useState('Analyze database latency and synthesize index proposals');
  const [requireApproval, setRequireApproval] = useState(false);

  const fetchTasks = () => {
    // Poll active tasks from db via usage or agent API
    fetch('/v1/agents/tasks/task_ast_01a9df8812c', {
      headers: { Authorization: 'Bearer sk-astropic-demo-live-key-2026-prod' }
    })
      .then(res => res.json())
      .then(t => {
        if (!t.error) setTasks([t]);
      })
      .catch(console.error);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmitTask = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/v1/agents/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer sk-astropic-demo-live-key-2026-prod',
      },
      body: JSON.stringify({
        goal,
        model: 'astropic-frontier-reasoning-1',
        allowed_tools: ['web_retrieval', 'code_execution', 'document_analyzer'],
        require_approval: requireApproval,
      }),
    });
    const data = await res.json();
    setTasks(prev => [data, ...prev]);
    setShowSubmitModal(false);
  };

  const handleApprove = async (id: string) => {
    await fetch(`/v1/agents/tasks/${id}/approve`, {
      method: 'POST',
      headers: { Authorization: 'Bearer sk-astropic-demo-live-key-2026-prod' },
    });
    fetchTasks();
  };

  const handleCancel = async (id: string) => {
    await fetch(`/v1/agents/tasks/${id}/cancel`, {
      method: 'POST',
      headers: { Authorization: 'Bearer sk-astropic-demo-live-key-2026-prod' },
    });
    fetchTasks();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
        <div>
          <span className="dev-badge" style={{ marginBottom: '8px' }}>Autonomous State Machine</span>
          <h1 style={{ fontSize: '1.8rem' }}>Autonomous Agent Workflows</h1>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn btn-secondary btn-sm" onClick={fetchTasks}>
            <RefreshCw size={13} />
            <span>Refresh</span>
          </button>
          <button className="btn btn-primary" onClick={() => setShowSubmitModal(true)}>
            <Plus size={15} />
            <span>Launch Agent Task</span>
          </button>
        </div>
      </div>

      {/* Active Tasks Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {tasks.map((t) => (
          <div key={t.id || t.task_id} className="card card-luxury" style={{ padding: '28px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <span className="dev-badge">
                  Status: {t.status}
                </span>
                <span style={{ marginLeft: '12px', fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-muted)' }}>
                  ID: {t.id || t.task_id}
                </span>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                {t.status === 'AWAITING_APPROVAL' && (
                  <button className="btn btn-primary btn-sm" onClick={() => handleApprove(t.id || t.task_id)}>
                    <CheckCircle size={13} />
                    <span>Approve Checkpoint</span>
                  </button>
                )}
                {['QUEUED', 'PLANNING', 'RUNNING', 'AWAITING_APPROVAL'].includes(t.status) && (
                  <button className="btn btn-secondary btn-sm" onClick={() => handleCancel(t.id || t.task_id)}>
                    <XCircle size={13} />
                    <span>Cancel Task</span>
                  </button>
                )}
              </div>
            </div>

            <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>{t.name || 'Autonomous Task'}</h3>
            <p style={{ fontSize: '13.5px', marginBottom: '20px' }}>{t.goal}</p>

            {/* Steps Progress Lattice */}
            <div style={{
              backgroundColor: 'var(--bg-subtle)',
              borderRadius: '8px',
              padding: '16px',
              marginBottom: '16px',
            }}>
              <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '10px', textTransform: 'uppercase' }}>
                Execution Sub-Step Ledger
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {t.steps?.map((s: any, idx: number) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px' }}>
                    <span style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      backgroundColor: s.status === 'completed' ? '#16a34a' : '#0284c7',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '11px',
                      fontWeight: 600,
                    }}>
                      {s.stepNumber || idx + 1}
                    </span>
                    <span style={{ flex: 1, color: 'var(--text-primary)' }}>{s.description}</span>
                    <span className="dev-badge" style={{ fontSize: '10px' }}>{s.status}</span>
                  </div>
                ))}
              </div>
            </div>

            {t.result && (
              <div style={{
                backgroundColor: '#0d1117',
                color: '#e6edf3',
                padding: '12px 16px',
                borderRadius: '6px',
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
              }}>
                <span style={{ color: '#27c93f', fontWeight: 600 }}>// VERIFIED COMPLETION ARTIFACT:</span>
                <pre style={{ margin: '4px 0 0', whiteSpace: 'pre-wrap' }}>{JSON.stringify(t.result, null, 2)}</pre>
              </div>
            )}
          </div>
        ))}
      </div>

      {showSubmitModal && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(15,23,42,0.6)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000,
          padding: '24px',
        }}>
          <div className="card" style={{ maxWidth: '540px', width: '100%', padding: '28px' }}>
            <h3 style={{ marginBottom: '16px' }}>Submit Autonomous Agent Task</h3>
            <form onSubmit={handleSubmitTask} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '4px' }}>
                  GOAL SPECIFICATION
                </label>
                <textarea
                  rows={4}
                  required
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', outline: 'none' }}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input
                  type="checkbox"
                  id="appCheck"
                  checked={requireApproval}
                  onChange={(e) => setRequireApproval(e.target.checked)}
                />
                <label htmlFor="appCheck" style={{ fontSize: '13px' }}>
                  Require human-in-the-loop approval before executing consequential tool actions
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '12px' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowSubmitModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Dispatch Task</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

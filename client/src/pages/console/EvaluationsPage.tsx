import React, { useState } from 'react';
import { Activity, Play, CheckCircle, BarChart3, AlertCircle } from 'lucide-react';

export const EvaluationsPage: React.FC = () => {
  const [running, setRunning] = useState(false);
  const [evalResult, setEvalResult] = useState<any>(null);

  const handleRunEval = async () => {
    setRunning(true);
    try {
      const res = await fetch('/v1/evaluations/run', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer sk-astropic-demo-live-key-2026-prod',
        },
        body: JSON.stringify({
          model_ids: ['astropic-frontier-1', 'astropic-frontier-reasoning-1'],
          benchmark_suite: 'MMLU-Pro & Olympiad Formal Proofs',
          sample_size: 100,
        }),
      });
      const data = await res.json();
      setEvalResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setRunning(false);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
        <div>
          <span className="dev-badge" style={{ marginBottom: '8px' }}>Benchmark Suite</span>
          <h1 style={{ fontSize: '1.8rem' }}>Model & Application Evaluations</h1>
        </div>
        <button className="btn btn-primary" onClick={handleRunEval} disabled={running}>
          <Play size={14} />
          <span>{running ? 'Running Benchmarks...' : 'Execute Evaluation Run'}</span>
        </button>
      </div>

      <div className="card" style={{ padding: '28px', marginBottom: '32px' }}>
        <h3 style={{ marginBottom: '14px' }}>Automated Accuracy & Reasoning Suite</h3>
        <p style={{ fontSize: '13.5px', marginBottom: '24px' }}>
          Compare accuracy, formal deduction soundness, hallucination rates, and latency profiles across candidate models against standardized datasets.
        </p>

        {evalResult && (
          <div>
            <div style={{
              backgroundColor: 'var(--bg-subtle)',
              padding: '16px',
              borderRadius: '8px',
              marginBottom: '24px',
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
            }}>
              <div>RUN ID: <strong>{evalResult.eval_run_id}</strong></div>
              <div>SUITE: <strong>{evalResult.benchmark_suite}</strong></div>
              <div style={{ color: 'var(--accent-crimson)', marginTop: '4px' }}>{evalResult.comparative_verdict}</div>
            </div>

            <table className="table-editorial">
              <thead>
                <tr>
                  <th>Model</th>
                  <th>Accuracy</th>
                  <th>Reasoning Depth</th>
                  <th>Hallucination</th>
                  <th>Avg Latency</th>
                  <th>Passed Tests</th>
                </tr>
              </thead>
              <tbody>
                {evalResult.models_evaluated?.map((m: any) => (
                  <tr key={m.model_id}>
                    <td><strong>{m.model_name}</strong></td>
                    <td style={{ color: '#16a34a', fontWeight: 600 }}>{(m.accuracy_score * 100).toFixed(1)}%</td>
                    <td>{(m.reasoning_depth_score * 100).toFixed(1)}%</td>
                    <td style={{ color: 'var(--accent-crimson)' }}>{(m.hallucination_rate * 100).toFixed(1)}%</td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{m.avg_latency_ms}ms</td>
                    <td>{m.tests_passed} / {m.total_tests}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!evalResult && !running && (
          <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13.5px' }}>
            Click "Execute Evaluation Run" to benchmark Astropic Frontier models against MMLU-Pro test sets.
          </div>
        )}
      </div>
    </div>
  );
};

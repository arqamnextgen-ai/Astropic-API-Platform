import React from 'react';
import { Layers, Sparkles, Brain, Cpu, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface ResearchPageProps {
  navigate: (route: string) => void;
}

export const ResearchPage: React.FC<ResearchPageProps> = ({ navigate }) => {
  return (
    <div className="section-py">
      <div className="container" style={{ maxWidth: '960px' }}>
        {/* Header */}
        <div style={{ marginBottom: '40px' }}>
          <span className="dev-badge" style={{ marginBottom: '14px' }}>Frontier Scientific Roadmap</span>
          <h1 style={{ marginBottom: '16px' }}>AGI & ASI Research Track</h1>
          <p>
            Astropic pursues Artificial General Intelligence (AGI) and Artificial Superintelligence (ASI) as scientific engineering milestones grounded in verifiable evaluation criteria, formal theorem proofs, and non-fabrication principles.
          </p>
        </div>

        {/* Scientific Progression Roadmap */}
        <div className="card card-luxury" style={{ padding: '36px', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '24px' }}>Nine-Stage Independent Research Progression</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
            {[
              { step: '01', title: 'Hypothesis Formulation', desc: 'Mathematical modeling of multi-horizon tree-of-thought exploration.' },
              { step: '02', title: 'Dataset Curation', desc: 'Decontaminated Olympiad mathematics and scientific verification corpora.' },
              { step: '03', title: 'Baseline Evaluation', desc: 'Formal zero-shot and few-shot benchmark sweeps on GAIA and SWE-bench.' },
              { step: '04', title: 'Architecture Refinement', desc: 'Speculative draft acceleration and spatiotemporal tensor field routing.' },
              { step: '05', title: 'Alignment & Containment', desc: 'Automated adversarial red-teaming against unauthorized tool execution.' },
              { step: '06', title: 'Formal Verification', desc: 'Symbolic theorem provers verifying model deduction soundness.' },
              { step: '07', title: 'Sandboxed Canary Rollout', desc: 'Isolated canary clusters testing safety constraints in volatile memory.' },
              { step: '08', title: 'Continuous Telemetry', desc: 'Double-entry token ledgers and sub-millisecond drift detection.' },
              { step: '09', title: 'Iterative Model Distillation', desc: 'Compressing verified superintelligent reasoning into efficient edge runtimes.' },
            ].map(stage => (
              <div key={stage.step} style={{ backgroundColor: 'var(--bg-surface)', padding: '18px', borderRadius: '8px', border: '1px solid var(--border-silk)' }}>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  Stage {stage.step}
                </span>
                <h4 style={{ margin: '6px 0 8px', fontSize: '14px' }}>{stage.title}</h4>
                <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  {stage.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AGI Studio Callout */}
        <div className="card" style={{ padding: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <h3 style={{ marginBottom: '6px' }}>Interactive AGI & ASI Research Studio</h3>
            <div style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
              Experience the 3D/4D spatiotemporal tensor visualizer, multi-horizon thought trees, and prompt ablation panel inspired by Gemini 4 Argon, Google AI Studio, OpenAI, and Meta Muse.
            </div>
          </div>
          <button className="btn btn-azure" onClick={() => navigate('/studio/agi-asi')}>
            <Sparkles size={14} />
            <span>Launch AGI Studio</span>
          </button>
        </div>
      </div>
    </div>
  );
};

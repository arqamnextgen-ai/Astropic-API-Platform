import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, Sliders, Layers, Eye } from 'lucide-react';

interface AgiAsiVisualizerProps {
  mode?: 'AGI' | 'ASI';
}

export const AgiAsiVisualizer: React.FC<AgiAsiVisualizerProps> = ({ mode = 'AGI' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [dimensionMode, setDimensionMode] = useState<'3D' | '4D'>('4D');
  const [temporalPhase, setTemporalPhase] = useState(0.5);
  const [rotationSpeed, setRotationSpeed] = useState(1.0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let angleX = 0;
    let angleY = 0;
    let angleZW = 0; // 4th dimensional temporal plane rotation

    // 4D Tesseract vertices (16 vertices: ±1, ±1, ±1, ±1)
    const vertices4D: number[][] = [];
    for (let i = 0; i < 16; i++) {
      vertices4D.push([
        (i & 1) ? 1 : -1,
        (i & 2) ? 1 : -1,
        (i & 4) ? 1 : -1,
        (i & 8) ? 1 : -1,
      ]);
    }

    // Connect vertices that differ by exactly 1 bit (32 edges in 4D hypercube)
    const edges: [number, number][] = [];
    for (let i = 0; i < 16; i++) {
      for (let j = i + 1; j < 16; j++) {
        let diff = 0;
        for (let d = 0; d < 4; d++) {
          if (vertices4D[i][d] !== vertices4D[j][d]) diff++;
        }
        if (diff === 1) edges.push([i, j]);
      }
    }

    const render = () => {
      // Resize handling
      const width = canvas.width = canvas.parentElement?.clientWidth || 600;
      const height = canvas.height = 420;

      ctx.clearRect(0, 0, width, height);

      // Background ambient gradient
      const bgGrad = ctx.createRadialGradient(width / 2, height / 2, 20, width / 2, height / 2, width / 2);
      if (mode === 'ASI') {
        bgGrad.addColorStop(0, '#1a0b12');
        bgGrad.addColorStop(0.6, '#0f172a');
        bgGrad.addColorStop(1, '#080d1a');
      } else {
        bgGrad.addColorStop(0, '#0d1829');
        bgGrad.addColorStop(0.6, '#08111e');
        bgGrad.addColorStop(1, '#050a12');
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Update angles
      if (isPlaying) {
        angleX += 0.008 * rotationSpeed;
        angleY += 0.012 * rotationSpeed;
        if (dimensionMode === '4D') {
          angleZW += 0.015 * rotationSpeed;
        }
      }

      // Project vertices from 4D -> 3D -> 2D
      const projected2D: { x: number; y: number; z: number; w: number }[] = [];

      vertices4D.forEach((v) => {
        let [x, y, z, w] = v;

        // 4D Rotation in ZW plane (Temporal dimension rotation)
        if (dimensionMode === '4D') {
          const cosZW = Math.cos(angleZW + temporalPhase * Math.PI);
          const sinZW = Math.sin(angleZW + temporalPhase * Math.PI);
          const newZ = z * cosZW - w * sinZW;
          const newW = z * sinZW + w * cosZW;
          z = newZ;
          w = newW;
        } else {
          w = 0;
        }

        // 3D Rotation in XY & XZ
        const cosX = Math.cos(angleX);
        const sinX = Math.sin(angleX);
        const cosY = Math.cos(angleY);
        const sinY = Math.sin(angleY);

        // Y-axis rotation
        const x1 = x * cosY + z * sinY;
        const z1 = -x * sinY + z * cosY;

        // X-axis rotation
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;

        // 4D Stereographic perspective projection to 3D
        const distance4D = 2.4;
        const scale4D = 1 / (distance4D - w * 0.45);
        const pX = x1 * scale4D;
        const pY = y2 * scale4D;
        const pZ = z2 * scale4D;

        // 3D Perspective projection to 2D Screen
        const distance3D = 3.0;
        const scale2D = 180 / (distance3D + pZ * 0.4);

        projected2D.push({
          x: width / 2 + pX * scale2D,
          y: height / 2 + pY * scale2D,
          z: pZ,
          w: w,
        });
      });

      // Draw 4D/3D Edges with chromatic gradient
      edges.forEach(([i, j]) => {
        const p1 = projected2D[i];
        const p2 = projected2D[j];

        const edgeGrad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
        if (mode === 'ASI') {
          // Harvard Crimson to Quantum Violet-Azure
          edgeGrad.addColorStop(0, `rgba(139, 0, 0, ${0.45 + p1.w * 0.3})`);
          edgeGrad.addColorStop(1, `rgba(2, 132, 199, ${0.45 + p2.w * 0.3})`);
        } else {
          // Quantum Azure to Emerald
          edgeGrad.addColorStop(0, `rgba(2, 132, 199, ${0.4 + p1.w * 0.25})`);
          edgeGrad.addColorStop(1, `rgba(56, 189, 248, ${0.4 + p2.w * 0.25})`);
        }

        ctx.strokeStyle = edgeGrad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      });

      // Draw high-dimensional nodes
      projected2D.forEach((p, idx) => {
        const nodeRadius = Math.max(2.5, 4.5 + p.z * 1.5);
        ctx.beginPath();
        ctx.arc(p.x, p.y, nodeRadius, 0, Math.PI * 2);

        if (mode === 'ASI') {
          ctx.fillStyle = idx % 2 === 0 ? '#8b0000' : '#0284c7';
          ctx.shadowColor = '#8b0000';
        } else {
          ctx.fillStyle = '#0284c7';
          ctx.shadowColor = '#38bdf8';
        }
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Draw telemetry overlay
      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.fillText(`TOPOLOGY: ${dimensionMode} HYPERCUBE TESSERACT`, 20, 30);
      ctx.fillText(`TEMPORAL PHASE (t): ${temporalPhase.toFixed(2)}π`, 20, 48);
      ctx.fillText(`ENTROPY EIGENVALUE: ${(0.9842 + Math.sin(angleX) * 0.005).toFixed(4)}`, 20, 66);
      ctx.fillText(`MODE: ${mode === 'ASI' ? 'SUPERINTELLIGENCE (EXTREME)' : 'GENERAL INTELLIGENCE (FRONTIER)'}`, 20, 84);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying, dimensionMode, temporalPhase, rotationSpeed, mode]);

  return (
    <div style={{
      borderRadius: '12px',
      overflow: 'hidden',
      border: mode === 'ASI' ? '1px solid rgba(139, 0, 0, 0.4)' : '1px solid var(--accent-azure-border)',
      boxShadow: 'var(--shadow-floating)',
      backgroundColor: '#080d1a',
    }}>
      {/* Visualizer Canvas */}
      <div style={{ position: 'relative', width: '100%', height: '420px' }}>
        <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
        
        {/* Mode Tag in top right */}
        <div style={{
          position: 'absolute',
          top: '16px',
          right: '16px',
          display: 'flex',
          gap: '8px',
        }}>
          <span style={{
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            color: '#e2e8f0',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            fontFamily: 'var(--font-body)',
            fontSize: '11.5px',
            padding: '3px 9px',
            borderRadius: '4px',
            fontWeight: 500,
          }}>
            {dimensionMode} Spatiotemporal Engine
          </span>
        </div>
      </div>

      {/* Control Bar */}
      <div style={{
        padding: '14px 20px',
        backgroundColor: '#0d1322',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px',
        fontFamily: 'var(--font-mono)',
        fontSize: '12px',
        color: '#94a3b8',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: 'none',
              color: '#ffffff',
              padding: '6px 12px',
              borderRadius: '4px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            {isPlaying ? <Pause size={13} /> : <Play size={13} />}
            <span>{isPlaying ? 'Pause' : 'Resume'}</span>
          </button>

          <div style={{ display: 'flex', gap: '4px', background: 'rgba(0,0,0,0.3)', padding: '2px', borderRadius: '4px' }}>
            <button
              onClick={() => setDimensionMode('3D')}
              style={{
                background: dimensionMode === '3D' ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                border: 'none',
                color: '#ffffff',
                padding: '4px 10px',
                borderRadius: '3px',
                cursor: 'pointer',
                fontFamily: 'var(--font-body)',
              }}
            >
              3D
            </button>
            <button
              onClick={() => setDimensionMode('4D')}
              style={{
                background: dimensionMode === '4D' ? 'var(--accent-crimson)' : 'transparent',
                border: 'none',
                color: '#ffffff',
                padding: '4px 10px',
                borderRadius: '3px',
                cursor: 'pointer',
                fontFamily: 'var(--font-body)',
              }}
            >
              4D Spatiotemporal
            </button>
          </div>
        </div>

        {/* Temporal Phase Slider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span>Temporal Slice (t):</span>
          <input
            type="range"
            min="0"
            max="2"
            step="0.05"
            value={temporalPhase}
            onChange={(e) => setTemporalPhase(parseFloat(e.target.value))}
            style={{ width: '100px', accentColor: mode === 'ASI' ? '#8b0000' : '#0284c7' }}
          />
          <span>{(temporalPhase * 100).toFixed(0)}%</span>
        </div>

        {/* Speed Slider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span>Rotation Velocity:</span>
          <input
            type="range"
            min="0.2"
            max="3.0"
            step="0.2"
            value={rotationSpeed}
            onChange={(e) => setRotationSpeed(parseFloat(e.target.value))}
            style={{ width: '80px', accentColor: mode === 'ASI' ? '#8b0000' : '#0284c7' }}
          />
          <span>{rotationSpeed.toFixed(1)}x</span>
        </div>
      </div>
    </div>
  );
};

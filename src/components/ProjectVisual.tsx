import React from 'react';
import { CalendarCheck2, ShieldCheck, Bot, Workflow, BarChart2, Database } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectVisualProps {
  kind: ProjectItem['visualKind'];
  compact?: boolean;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ kind, compact = false }) => {
  if (kind === 'healthcare') {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border p-4 ${compact ? 'h-48' : 'h-64'}`}
        style={{
          borderColor: 'var(--border-subtle)',
          background: 'linear-gradient(145deg var(--in-oklab), rgba(56,189,248,0.12), rgba(15,23,42,0.55))',
        }}
      >
        <div className="flex items-center justify-between text-[11px] font-mono">
          <span className="inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5" style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-surface)', color: 'var(--accent-sky)' }}>
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            JWT + RBAC
          </span>
          <span style={{ color: 'var(--text-muted)' }}>Spring Boot · MySQL</span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border p-2.5" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}>
            <p className="text-[10px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>
              Patient Portal
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
              <CalendarCheck2 className="h-3.5 w-3.5" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
              Book / Reschedule
            </p>
            <div className="mt-2 space-y-1">
              <div className="h-1.5 w-4/5 rounded-full bg-sky-400/35" />
              <div className="h-1.5 w-3/5 rounded-full bg-emerald-400/35" />
            </div>
          </div>

          <div className="rounded-lg border p-2.5" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}>
            <p className="text-[10px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>
              Admin Console
            </p>
            <p className="mt-1 text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
              Role &amp; Slot Control
            </p>
            <div className="mt-2 flex gap-1.5">
              <span className="rounded px-1.5 py-0.5 font-mono text-[9px] bg-emerald-500/15 text-emerald-400">200 OK</span>
              <span className="rounded px-1.5 py-0.5 font-mono text-[9px] bg-sky-500/15 text-sky-400">Docker</span>
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between rounded-lg border px-3 py-1.5 font-mono text-[10px]" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-canvas)', color: 'var(--text-secondary)' }}>
          <span>React UI</span>
          <span aria-hidden="true">→</span>
          <span>Spring REST API</span>
          <span aria-hidden="true">→</span>
          <span>MySQL</span>
        </div>
      </div>
    );
  }

  if (kind === 'ai-agent') {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border p-4 ${compact ? 'h-48' : 'h-64'}`}
        style={{
          borderColor: 'var(--border-subtle)',
          background: 'linear-gradient(145deg var(--in-oklab), rgba(129,140,248,0.14), rgba(15,23,42,0.55))',
        }}
      >
        <div className="flex items-center justify-between text-[11px] font-mono">
          <span className="inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5" style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-surface)', color: 'var(--accent-indigo)' }}>
            <Bot className="h-3.5 w-3.5" aria-hidden="true" />
            LangGraph Multi-Agent
          </span>
          <span style={{ color: 'var(--text-muted)' }}>OpenAI · n8n</span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {['Planner Node', 'Parallel Search', 'Synthesis Node'].map((step, i) => (
            <div
              key={step}
              className="rounded-lg border p-2 text-center"
              style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}
            >
              <Workflow className="mx-auto h-3.5 w-3.5" style={{ color: i === 1 ? 'var(--accent-sky)' : 'var(--accent-indigo)' }} aria-hidden="true" />
              <p className="mt-1 text-[10px] font-semibold leading-tight" style={{ color: 'var(--text-primary)' }}>
                {step}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-3 rounded-lg border p-2.5 font-mono text-[10px]" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-canvas)', color: 'var(--text-secondary)' }}>
          <div className="flex items-center justify-between">
            <span style={{ color: 'var(--accent-emerald)' }}>status: parallel_workflow_ready</span>
            <span>output: structured_json</span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-700/40">
            <div className="h-full w-4/5 rounded-full bg-indigo-400/75" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-xl border p-4 ${compact ? 'h-48' : 'h-64'}`}
      style={{
        borderColor: 'var(--border-subtle)',
        background: 'linear-gradient(145deg var(--in-oklab), rgba(52,211,153,0.12), rgba(15,23,42,0.55))',
      }}
    >
      <div className="flex items-center justify-between text-[11px] font-mono">
        <span className="inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5" style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-surface)', color: 'var(--accent-emerald)' }}>
          <BarChart2 className="h-3.5 w-3.5" aria-hidden="true" />
          Taxi Analytics &amp; ML
        </span>
        <span style={{ color: 'var(--text-muted)' }}>Python · SQL · Pandas</span>
      </div>

      {/* Mini Data Bars */}
      <div className="mt-3 flex h-16 items-end gap-1.5 rounded-lg border px-3 py-2" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}>
        {[38, 62, 54, 78, 92, 70, 86, 64, 95].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t"
            style={{
              height: `${h}%`,
              background: i % 2 === 0 ? 'var(--accent-emerald)' : 'var(--accent-sky)',
              opacity: 0.78,
            }}
          />
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between rounded-lg border px-3 py-1.5 font-mono text-[10px]" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-canvas)', color: 'var(--text-secondary)' }}>
        <span className="inline-flex items-center gap-1">
          <Database className="h-3 w-3" style={{ color: 'var(--accent-amber)' }} aria-hidden="true" />
          Raw Taxi Data
        </span>
        <span aria-hidden="true">→</span>
        <span>Transform + EDA</span>
        <span aria-hidden="true">→</span>
        <span>Prediction</span>
      </div>
    </div>
  );
};

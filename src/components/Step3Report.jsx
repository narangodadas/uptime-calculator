import React from 'react';
import { Activity, ShieldCheck, ArrowLeft, RotateCcw, TrendingUp, PauseCircle, AlertTriangle } from 'lucide-react';
import { calculateDowntimes } from '../utils/calculations';

export default function Step3Report({ totalMinutes, incidents, onBack, onReset }) {
  // Aluth function eken details okkoma gannawa
  const { totalPlanned, totalUnplanned, plannedPercentage, unplannedPercentage, uptimePercentage } = calculateDowntimes(incidents, totalMinutes);

  const isPerfect = Number(uptimePercentage) >= 99.9;
  const uptimeMinutes = Math.max(totalMinutes - totalPlanned - totalUnplanned, 0);

  return (
    <div
      className="p-8 rounded-3xl border animate-fade-in"
      style={{ backgroundColor: 'var(--bg-panel)', borderColor: 'var(--border)', boxShadow: 'var(--shadow-md)' }}
    >
      <div className="text-center mb-8">
        <div
          className="inline-flex p-4 rounded-full mb-4"
          style={{
            color: isPerfect ? 'var(--status-ok)' : 'var(--accent)',
            backgroundColor: isPerfect ? 'var(--status-ok-soft)' : 'var(--accent-soft)',
          }}
        >
          {isPerfect ? <ShieldCheck size={44} /> : <Activity size={44} />}
        </div>
        <span className="block text-xs font-semibold tracking-wide mb-1" style={{ color: 'var(--text-muted)' }}>STEP 3</span>
        <h2 className="font-display text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>Availability Report</h2>
        <p className="text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>Calculated based on your network SLA parameters.</p>
      </div>

      {/* Three equally-highlighted headline stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div
          className="p-6 rounded-2xl border-2 flex flex-col items-center text-center"
          style={{ backgroundColor: 'var(--status-ok-soft)', borderColor: 'var(--status-ok)' }}
        >
          <div className="p-2.5 rounded-xl mb-3" style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--status-ok)' }}>
            <TrendingUp size={22} />
          </div>
          <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--status-ok)' }}>Final Uptime</p>
          <p className="font-display text-4xl font-extrabold mb-1" style={{ color: 'var(--status-ok)' }}>{uptimePercentage}%</p>
          <p className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>{uptimeMinutes.toLocaleString()} min up</p>
        </div>

        <div
          className="p-6 rounded-2xl border-2 flex flex-col items-center text-center"
          style={{ backgroundColor: 'var(--status-warn-soft)', borderColor: 'var(--status-warn)' }}
        >
          <div className="p-2.5 rounded-xl mb-3" style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--status-warn)' }}>
            <PauseCircle size={22} />
          </div>
          <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--status-warn)' }}>Planned Downtime</p>
          <p className="font-display text-4xl font-extrabold mb-1" style={{ color: 'var(--status-warn)' }}>{plannedPercentage}%</p>
          <p className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>{totalPlanned.toLocaleString()} min</p>
        </div>

        <div
          className="p-6 rounded-2xl border-2 flex flex-col items-center text-center"
          style={{ backgroundColor: 'var(--status-critical-soft)', borderColor: 'var(--status-critical)' }}
        >
          <div className="p-2.5 rounded-xl mb-3" style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--status-critical)' }}>
            <AlertTriangle size={22} />
          </div>
          <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--status-critical)' }}>Unplanned Downtime</p>
          <p className="font-display text-4xl font-extrabold mb-1" style={{ color: 'var(--status-critical)' }}>{unplannedPercentage}%</p>
          <p className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>{totalUnplanned.toLocaleString()} min</p>
        </div>
      </div>

      {/* Composition bar: visualizes how the three stats relate to the whole */}
      <div className="mb-8">
        <div className="flex h-3 w-full rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-panel-alt)' }}>
          <div className="bar-fill h-full" style={{ width: `${uptimePercentage}%`, backgroundColor: 'var(--status-ok)' }}></div>
          <div className="bar-fill h-full" style={{ width: `${plannedPercentage}%`, backgroundColor: 'var(--status-warn)' }}></div>
          <div className="bar-fill h-full" style={{ width: `${unplannedPercentage}%`, backgroundColor: 'var(--status-critical)' }}></div>
        </div>
        <div className="flex justify-between mt-2 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
          <span>Baseline total: {totalMinutes.toLocaleString()} min</span>
          <span>Uptime · Planned · Unplanned</span>
        </div>
      </div>

      <div className="flex justify-between gap-4">
        <button
          onClick={onBack}
          className="px-6 py-3 rounded-xl font-semibold transition-all border"
          style={{ borderColor: 'var(--border-strong)', color: 'var(--text-secondary)', backgroundColor: 'var(--bg-panel)' }}
        >
          <span className="inline-flex items-center gap-2"><ArrowLeft size={18} /> Edit Incidents</span>
        </button>
        <button
          onClick={onReset}
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-all border"
          style={{ backgroundColor: 'var(--bg-panel-alt)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
        >
          <RotateCcw size={18} /> Start New Calculation
        </button>
      </div>
    </div>
  );
}
import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';

export default function Step1Baseline({ startDate, setStartDate, endDate, setEndDate, onNext }) {
  const isNextDisabled = !startDate || !endDate || new Date(startDate) > new Date(endDate);

  return (
    <div
      className="p-8 rounded-3xl border animate-fade-in"
      style={{ backgroundColor: 'var(--bg-panel)', borderColor: 'var(--border)', boxShadow: 'var(--shadow-md)' }}
    >
      <div className="flex items-center gap-3 mb-2">
        <div
          className="p-3 rounded-xl"
          style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
        >
          <Calendar size={22} />
        </div>
        <div>
          <span className="block text-xs font-semibold tracking-wide" style={{ color: 'var(--text-muted)' }}>STEP 1</span>
          <h2 className="font-display text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Select Date Range</h2>
        </div>
      </div>

      <p className="text-sm mb-8 mt-4" style={{ color: 'var(--text-secondary)' }}>
        Set the baseline period to calculate the maximum possible uptime minutes.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
            Start Date
          </label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full p-3 rounded-xl outline-none border transition-all"
            style={{
              backgroundColor: 'var(--bg-panel-alt)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
            End Date
          </label>
          <input
            type="date"
            value={endDate}
            min={startDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full p-3 rounded-xl outline-none border transition-all"
            style={{
              backgroundColor: 'var(--bg-panel-alt)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          />
        </div>
      </div>

      <button
        onClick={onNext}
        disabled={isNextDisabled}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-all"
        style={
          isNextDisabled
            ? { backgroundColor: 'var(--bg-panel-alt)', color: 'var(--text-muted)', cursor: 'not-allowed', border: '1px solid var(--border)' }
            : { background: 'linear-gradient(135deg, var(--accent), var(--accent-hover))', color: 'var(--accent-contrast)', boxShadow: 'var(--shadow-md)' }
        }
      >
        Calculate Baseline <ArrowRight size={18} />
      </button>
    </div>
  );
}
import React, { useState, useEffect } from 'react';
import Step1Baseline from './components/Step1Baseline';
import Step2Incidents from './components/Step2Incidents';
import Step3Report from './components/Step3Report';
import ThemeToggle from './components/ThemeToggle';
import { calculateTotalMinutes } from './utils/calculations';
import { Activity, Check } from 'lucide-react';
import './App.css';

const STEPS = [
  { num: 1, label: 'Baseline' },
  { num: 2, label: 'Incidents' },
  { num: 3, label: 'Report' },
];

export default function App() {
  const [step, setStep] = useState(1);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [incidents, setIncidents] = useState([]);

  // Light mode is the default; falls back to a saved preference if present.
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    return window.localStorage.getItem('sla-theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('sla-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  const totalMinutes = calculateTotalMinutes(startDate, endDate);

  const resetAll = () => {
    // Incidents clear karala kelinma Step 2 ekata yanawa
    setIncidents([]);
    setStep(2);
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4">
      {/* Header */}
      <div className="w-full max-w-2xl flex items-start justify-between mb-10">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div
              className="p-2.5 rounded-xl text-white shadow-md"
              style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-hover))' }}
            >
              <Activity size={24} />
            </div>
            <h1 className="font-display text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
              SLA Calculator
            </h1>
          </div>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Network availability &amp; uptime reporting
          </p>
        </div>
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </div>

      {/* Progress Stepper */}
      <div className="w-full max-w-2xl mb-8">
        <div className="relative flex justify-between items-center">
          <div
            className="absolute left-0 top-4 w-full h-1 rounded-full -z-10"
            style={{ backgroundColor: 'var(--border)' }}
          ></div>
          <div
            className="bar-fill absolute left-0 top-4 h-1 rounded-full -z-10"
            style={{ width: `${((step - 1) / 2) * 100}%`, backgroundColor: 'var(--accent)' }}
          ></div>

          {STEPS.map(({ num, label }) => {
            const done = step > num;
            const active = step === num;
            return (
              <div key={num} className="flex flex-col items-center gap-2">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all duration-300"
                  style={{
                    backgroundColor: done || active ? 'var(--accent)' : 'var(--bg-panel)',
                    borderColor: done || active ? 'var(--accent)' : 'var(--border-strong)',
                    color: done || active ? 'var(--accent-contrast)' : 'var(--text-muted)',
                    boxShadow: active ? '0 0 0 5px var(--accent-soft)' : 'none',
                  }}
                >
                  {done ? <Check size={16} /> : num}
                </div>
                <span
                  className="text-xs font-semibold tracking-wide"
                  style={{ color: done || active ? 'var(--accent)' : 'var(--text-muted)' }}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="w-full max-w-2xl">
        {step === 1 && (
          <Step1Baseline
            startDate={startDate} setStartDate={setStartDate}
            endDate={endDate} setEndDate={setEndDate}
            onNext={() => setStep(2)}
          />
        )}
        {step === 2 && (
          <Step2Incidents
            incidents={incidents} setIncidents={setIncidents}
            totalMinutes={totalMinutes}
            onNext={() => setStep(3)}
            onBack={() => setStep(1)}
          />
        )}
        {step === 3 && (
          <Step3Report
            totalMinutes={totalMinutes}
            incidents={incidents}
            onBack={() => setStep(2)}
            onReset={resetAll}
          />
        )}
      </div>

      <p className="mt-10 text-xs" style={{ color: 'var(--text-muted)' }}>
        SLA Calculator · uptime &amp; availability reporting
      </p>
    </div>
  );
}
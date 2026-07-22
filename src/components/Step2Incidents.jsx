import React from 'react';
import { Clock, Plus, Trash2, ArrowRight, ArrowLeft } from 'lucide-react';

export default function Step2Incidents({ incidents, setIncidents, onNext, onBack, totalMinutes }) {
  const addIncident = () => {
    // Default widihata 'Unplanned' kiyala set wela add wenna haduwa
    setIncidents([...incidents, { id: Date.now(), duration: '', type: 'Unplanned' }]);
  };

  const removeIncident = (id) => {
    setIncidents(incidents.filter(inc => inc.id !== id));
  };

  const updateIncident = (id, field, value) => {
    setIncidents(incidents.map(inc => inc.id === id ? { ...inc, [field]: value } : inc));
  };

  return (
    <div
      className="p-8 rounded-3xl border animate-fade-in"
      style={{ backgroundColor: 'var(--bg-panel)', borderColor: 'var(--border)', boxShadow: 'var(--shadow-md)' }}
    >
      <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
        <div className="flex items-center gap-3">
          <div
            className="p-3 rounded-xl"
            style={{ backgroundColor: 'var(--status-critical-soft)', color: 'var(--status-critical)' }}
          >
            <Clock size={22} />
          </div>
          <div>
            <span className="block text-xs font-semibold tracking-wide" style={{ color: 'var(--text-muted)' }}>STEP 2</span>
            <h2 className="font-display text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Log Downtime</h2>
          </div>
        </div>
        <div
          className="text-right px-4 py-2 rounded-xl"
          style={{ backgroundColor: 'var(--bg-panel-alt)', border: '1px solid var(--border)' }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Available</p>
          <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{totalMinutes.toLocaleString()} min</p>
        </div>
      </div>

      <div className="mb-8 max-h-[400px] overflow-y-auto pr-2 custom-scroll">
        {incidents.length === 0 ? (
          <div
            className="text-center py-10 rounded-2xl border-2 border-dashed"
            style={{ backgroundColor: 'var(--bg-panel-alt)', borderColor: 'var(--border-strong)' }}
          >
            <p className="mb-4 text-sm" style={{ color: 'var(--text-secondary)' }}>No incidents logged. System was 100% up?</p>
            <button
              onClick={addIncident}
              className="inline-flex items-center gap-2 px-5 py-2.5 font-semibold rounded-xl transition-all"
              style={{ backgroundColor: 'var(--bg-panel)', border: '1px solid var(--border-strong)', color: 'var(--text-primary)', boxShadow: 'var(--shadow-sm)' }}
            >
              <Plus size={18} /> Add First Incident
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {incidents.map((incident, index) => {
              const isPlanned = (incident.type || 'Unplanned') === 'Planned';
              const tint = isPlanned ? 'var(--status-warn)' : 'var(--status-critical)';
              const tintSoft = isPlanned ? 'var(--status-warn-soft)' : 'var(--status-critical-soft)';
              return (
                <div
                  key={incident.id}
                  className="flex flex-wrap gap-3 items-center p-4 rounded-2xl border"
                  style={{ backgroundColor: 'var(--bg-panel-alt)', borderColor: 'var(--border)' }}
                >
                  <div className="text-xs font-bold w-6" style={{ color: 'var(--text-muted)' }}>
                    {String(index + 1).padStart(2, '0')}
                  </div>

                  <select
                    value={incident.type || 'Unplanned'}
                    onChange={(e) => updateIncident(incident.id, 'type', e.target.value)}
                    className="p-2.5 rounded-lg outline-none text-xs font-bold uppercase tracking-wide cursor-pointer border"
                    style={{ backgroundColor: tintSoft, borderColor: tint, color: tint }}
                  >
                    <option value="Unplanned">Unplanned</option>
                    <option value="Planned">Planned</option>
                  </select>

                  <div className="flex-1 min-w-[140px] flex items-center gap-2">
                    <input
                      type="number"
                      min="0"
                      placeholder="Duration"
                      value={incident.duration}
                      onChange={(e) => updateIncident(incident.id, 'duration', e.target.value)}
                      className="w-full p-2.5 rounded-lg outline-none border transition-all"
                      style={{ backgroundColor: 'var(--bg-panel)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
                    />
                    <span className="text-xs font-semibold w-10" style={{ color: 'var(--text-muted)' }}>min</span>
                  </div>

                  <button
                    onClick={() => removeIncident(incident.id)}
                    className="p-2.5 rounded-lg transition-all"
                    style={{ color: 'var(--text-muted)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--status-critical)'; e.currentTarget.style.backgroundColor = 'var(--status-critical-soft)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.backgroundColor = 'transparent'; }}
                    aria-label="Remove incident"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              );
            })}

            <button
              onClick={addIncident}
              className="w-full flex items-center justify-center gap-2 py-4 mt-2 rounded-2xl border-2 border-dashed font-semibold transition-all"
              style={{ backgroundColor: 'var(--bg-panel-alt)', borderColor: 'var(--border-strong)', color: 'var(--text-secondary)' }}
            >
              <Plus size={20} /> Add Another Incident
            </button>
          </div>
        )}
      </div>

      <div className="flex justify-between gap-4">
        <button
          onClick={onBack}
          className="px-6 py-3 rounded-xl font-semibold transition-all border"
          style={{ borderColor: 'var(--border-strong)', color: 'var(--text-secondary)', backgroundColor: 'var(--bg-panel)' }}
        >
          <span className="inline-flex items-center gap-2"><ArrowLeft size={18} /> Back</span>
        </button>
        <button
          onClick={onNext}
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-all"
          style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-hover))', color: 'var(--accent-contrast)', boxShadow: 'var(--shadow-md)' }}
        >
          Generate Final Report <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
import React, { useState } from 'react';
import { ChevronLeft, Save, Star, Smile, Meh, Frown, Thermometer, Wind, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const SymptomRecord: React.FC = () => {
  const [symptoms, setSymptoms] = useState({
    tremor: 0,
    rigidity: 0,
    slowness: 0,
    mood: 3,
    sleep: 3,
    status: 'ON' // ON = Meds working, OFF = Meds worn off
  });

  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      alert('Symptom record saved successfully!');
    }, 1500);
  };

  const SymptomCard = ({ title, field, icon: Icon }: any) => (
    <div className="premium-card mb-4">
      <div className="flex items-center gap-2 mb-3">
        <Icon size={20} color="var(--primary-blue)" />
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{title}</h3>
      </div>
      <div className="scale-0-5">
        {[0, 1, 2, 3, 4, 5].map(val => (
          <button 
            key={val}
            className={`scale-btn ${symptoms[field as keyof typeof symptoms] === val ? 'selected' : ''}`}
            onClick={() => setSymptoms({ ...symptoms, [field]: val })}
          >
            {val}
          </button>
        ))}
      </div>
      <p style={{ color: 'var(--text-gray)', fontSize: '0.8rem', marginTop: '10px', textAlign: 'center' }}>
        {valToText(val as number)}
      </p>
    </div>
  );

  const valToText = (v: number) => {
    if (v === 0) return 'None';
    if (v <= 2) return 'Mild';
    if (v <= 4) return 'Moderate';
    return 'Severe';
  };

  return (
    <motion.div 
      className="p-6 pb-32"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button className="p-3 bg-white rounded-2xl shadow-sm border border-slate-100" onClick={() => window.history.back()}>
          <ChevronLeft size={24} />
        </button>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Record Symptoms</h1>
      </div>

      <div className="mb-6">
        <p style={{ color: 'var(--text-gray)', marginBottom: '8px', fontWeight: 500 }}>How are you feeling right now?</p>
        <div className="flex gap-4">
          <button 
            className={`btn-large flex-1 ${symptoms.status === 'ON' ? 'status-emerald' : 'bg-white text-slate-400 border border-slate-200 shadow-none'}`}
            style={{ borderRadius: '24px', opacity: symptoms.status === 'ON' ? 1 : 0.6 }}
            onClick={() => setSymptoms({ ...symptoms, status: 'ON' })}
          >
            ON (Medicated)
          </button>
          <button 
            className={`btn-large flex-1 ${symptoms.status === 'OFF' ? 'status-red' : 'bg-white text-slate-400 border border-slate-200 shadow-none'}`}
            style={{ borderRadius: '24px', opacity: symptoms.status === 'OFF' ? 1 : 0.6 }}
            onClick={() => setSymptoms({ ...symptoms, status: 'OFF' })}
          >
            OFF (Symptoms)
          </button>
        </div>
      </div>

      <SymptomCard title="Tremor (Shaking)" field="tremor" icon={Wind} />
      <SymptomCard title="Rigidity (Stiffness)" field="rigidity" icon={Thermometer} />
      <SymptomCard title="Bradykinesia (Slowness)" field="slowness" icon={Activity} />

      {/* Mood Selector */}
      <div className="premium-card mb-4">
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '16px' }}>How is your mood?</h3>
        <div className="flex justify-around">
          {[
            { v: 1, icon: Frown, color: '#ef4444' },
            { v: 3, icon: Meh, color: '#fbbf24' },
            { v: 5, icon: Smile, color: '#10b981' },
          ].map(m => (
            <button 
              key={m.v}
              onClick={() => setSymptoms({ ...symptoms, mood: m.v })}
              className="p-4 rounded-3xl transition-all"
              style={{ 
                background: symptoms.mood === m.v ? m.color + '20' : 'transparent',
                border: `2px solid ${symptoms.mood === m.v ? m.color : 'transparent'}`
              }}
            >
              <m.icon size={36} color={symptoms.mood === m.v ? m.color : '#cbd5e1'} strokeWidth={2.5} />
            </button>
          ))}
        </div>
      </div>

      {/* Sleep Selector */}
      <div className="premium-card mb-8">
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '12px' }}>How did you sleep last night?</h3>
        <div className="flex justify-center gap-2">
          {[1, 2, 3, 4, 5].map(star => (
            <button 
              key={star} 
              onClick={() => setSymptoms({ ...symptoms, sleep: star })}
              className="p-2"
            >
              <Star 
                size={32} 
                fill={symptoms.sleep >= star ? '#fbbf24' : 'none'} 
                color={symptoms.sleep >= star ? '#fbbf24' : '#cbd5e1'} 
              />
            </button>
          ))}
        </div>
      </div>

      {/* Save Button */}
      <button 
        className="btn-large btn-primary shadow-xl"
        onClick={handleSave}
        disabled={saving}
      >
        {saving ? 'Saving...' : (
          <>
            <Save size={24} />
            Save My Symptoms
          </>
        )}
      </button>

      <p style={{ textAlign: 'center', marginTop: '20px', color: 'var(--text-gray)', fontSize: '0.85rem' }}>
        Data will be sent to Dr. Smith immediately.
      </p>
    </motion.div>
  );
};

export default SymptomRecord;

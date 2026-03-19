import React, { useState } from 'react';
import { ChevronLeft, Save, Star, Smile, Meh, Frown, Thermometer, Wind, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SymptomRecord: React.FC = () => {
  const [symptoms, setSymptoms] = useState({
    tremor: 0,
    rigidity: 0,
    slowness: 0,
    mood: 3,
    sleep: 3,
    status: 'ON' // ON = Medicado, OFF = Síntomas retornando
  });

  const [saving, setSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    }, 1200);
  };

  const valToText = (v: number) => {
    if (v === 0) return 'Ninguno';
    if (v <= 2) return 'Leve';
    if (v <= 4) return 'Moderado';
    return 'Severo';
  };

  const SymptomCard = ({ title, field, icon: Icon }: any) => (
    <div className="premium-card mb-4 border border-slate-100">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
          <Icon size={20} />
        </div>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{title}</h3>
      </div>
      <div className="scale-0-5 mb-2">
        {[0, 1, 2, 3, 4, 5].map(val => (
          <button 
            key={val}
            className={`scale-btn ${symptoms[field as keyof typeof symptoms] === val ? 'selected' : ''}`}
            style={{ fontSize: '1.1rem', height: '56px' }}
            onClick={() => setSymptoms({ ...symptoms, [field]: val })}
          >
            {val}
          </button>
        ))}
      </div>
      <div className="flex justify-between px-2">
        <span style={{ color: 'var(--text-gray)', fontSize: '0.8rem' }}>Sin síntoma</span>
        <span style={{ color: 'var(--text-gray)', fontSize: '0.8rem', fontWeight: 700, color: symptoms[field as keyof typeof symptoms] > 3 ? '#ef4444' : '#64748b' }}>
           {valToText(symptoms[field as keyof typeof symptoms] as number)}
        </span>
      </div>
    </div>
  );

  return (
    <motion.div 
      className="p-6 pb-32 bg-slate-50 min-h-screen"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
    >
      {/* Cabecera */}
      <div className="flex items-center justify-between mb-8">
        <button className="p-3 bg-white rounded-2xl shadow-sm border border-slate-200" onClick={() => window.history.back()}>
          <ChevronLeft size={24} />
        </button>
        <div className="flex items-center gap-2">
           <img src="/logo.svg" alt="CareMotion" className="h-8 w-auto" />
           <span style={{ fontWeight: 800 }}>CareMotion</span>
        </div>
        <div style={{ width: 44 }}></div>
      </div>

      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '24px' }}>Registrar Síntomas</h1>

      <div className="mb-8">
        <p style={{ color: 'var(--text-gray)', marginBottom: '12px', fontWeight: 700, fontSize: '0.95rem' }}>¿Cómo te sientes ahora mismo?</p>
        <div className="flex gap-4">
          <button 
            className={`btn-large flex-1 ${symptoms.status === 'ON' ? 'status-emerald' : 'bg-white text-slate-400 border border-slate-200 shadow-none'}`}
            style={{ borderRadius: '24px', opacity: symptoms.status === 'ON' ? 1 : 0.6, height: '64px' }}
            onClick={() => setSymptoms({ ...symptoms, status: 'ON' })}
          >
            ON (Medicado)
          </button>
          <button 
            className={`btn-large flex-1 ${symptoms.status === 'OFF' ? 'status-red' : 'bg-white text-slate-400 border border-slate-200 shadow-none'}`}
            style={{ borderRadius: '24px', opacity: symptoms.status === 'OFF' ? 1 : 0.6, height: '64px' }}
            onClick={() => setSymptoms({ ...symptoms, status: 'OFF' })}
          >
            OFF (Síntomas)
          </button>
        </div>
      </div>

      <SymptomCard title="Temblor" field="tremor" icon={Wind} />
      <SymptomCard title="Rigidez" field="rigidity" icon={Thermometer} />
      <SymptomCard title="Lentitud" field="slowness" icon={Activity} />

      {/* Ánimo */}
      <div className="premium-card mb-4 border border-slate-100">
        <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '20px' }}>¿Cómo está tu ánimo?</h3>
        <div className="flex justify-around">
          {[
            { v: 1, icon: Frown, color: '#ef4444' },
            { v: 3, icon: Meh, color: '#fbbf24' },
            { v: 5, icon: Smile, color: '#10b981' },
          ].map(m => (
            <button 
              key={m.v}
              onClick={() => setSymptoms({ ...symptoms, mood: m.v })}
              className="p-5 rounded-[28px] transition-all"
              style={{ 
                background: symptoms.mood === m.v ? m.color + '15' : 'transparent',
                border: `2px solid ${symptoms.mood === m.v ? m.color : 'transparent'}`
              }}
            >
              <m.icon size={42} color={symptoms.mood === m.v ? m.color : '#cbd5e1'} strokeWidth={2.5} />
            </button>
          ))}
        </div>
      </div>

      {/* Sueño */}
      <div className="premium-card mb-10 border border-slate-100">
        <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '16px' }}>¿Cómo dormiste anoche?</h3>
        <div className="flex justify-center gap-2">
          {[1, 2, 3, 4, 5].map(star => (
            <button 
              key={star} 
              onClick={() => setSymptoms({ ...symptoms, sleep: star })}
              className="p-2"
            >
              <Star 
                size={36} 
                fill={symptoms.sleep >= star ? '#fbbf24' : 'none'} 
                color={symptoms.sleep >= star ? '#fbbf24' : '#cbd5e1'} 
              />
            </button>
          ))}
        </div>
      </div>

      {/* Botón de Guardar */}
      <div className="fixed bottom-8 left-6 right-6">
        <button 
          className="btn-large btn-primary shadow-2xl h-[72px]"
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? (
             <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <>
              <Save size={24} />
              Guardar Mis Síntomas
            </>
          )}
        </button>
      </div>

      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed top-20 left-6 right-6 p-4 bg-emerald-600 text-white rounded-3xl shadow-2xl text-center z-50 font-bold"
          >
            ¡Datos guardados correctamente!
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default SymptomRecord;

import React, { useState } from 'react';
import { Pill, Activity, History, Phone, Settings, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard: React.FC = () => {
  const [medTaken, setMedTaken] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      className="p-6 pb-32 animate-fade"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Cabecera con Logo */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <img src="/logo.svg" alt="CareMotion" className="h-10 w-auto" />
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>CareMotion</h1>
        </div>
        <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#ffedd5', overflow: 'hidden', border: '2px solid white', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=John" alt="Avatar" />
        </div>
      </div>

      <div className="mb-6">
          <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem', fontWeight: 500 }}>Buenos días</p>
          <h2 style={{ fontSize: '1.75rem', marginTop: '2px' }}>¡Hola, Juan!</h2>
      </div>

      {/* Tarjeta de Estado de Salud */}
      <motion.div 
        className="premium-card status-emerald mb-6 text-white"
        variants={itemVariants}
      >
        <div className="flex items-center gap-3 mb-2">
          <CheckCircle size={28} />
          <h2 style={{ fontSize: '1.4rem' }}>¡Lo estás haciendo bien!</h2>
        </div>
        <p style={{ opacity: 0.9, fontSize: '0.95rem' }}>Tu adherencia es del 98% hoy. ¡Sigue así!</p>
      </motion.div>

      {/* Recordatorio de Medicación */}
      <motion.div 
        className="premium-card mb-6"
        variants={itemVariants}
        style={{ borderLeft: '6px solid var(--primary-blue)' }}
      >
        <div className="flex justify-between items-start mb-4">
          <div>
            <p style={{ color: 'var(--text-gray)', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Próxima Medicación</p>
            <h3 style={{ fontSize: '1.3rem', margin: '4px 0' }}>Levodopa 100mg</h3>
            <p style={{ color: 'var(--primary-blue)', fontWeight: 700 }}>a las 11:30 AM</p>
          </div>
          <Pill size={32} color="var(--primary-blue)" style={{ opacity: 0.8 }} />
        </div>
        
        {!medTaken ? (
          <button 
            className="btn-large btn-primary"
            onClick={() => setMedTaken(true)}
          >
            Ya tomé mi medicina
          </button>
        ) : (
          <div className="flex items-center justify-center gap-2 p-5 rounded-[24px] bg-emerald-50 text-emerald-600 font-bold" style={{ background: '#f0fdf4', color: '#16a34a' }}>
            <CheckCircle size={20} />
            Tomada a las 11:28 AM
          </div>
        )}
      </motion.div>

      {/* Cuadrícula de Acciones Rápidas */}
      <div className="mb-4">
        <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '16px', paddingLeft: '4px' }}>Acciones Rápidas</h3>
        <div className="grid-2x2">
          {[
            { name: 'Síntomas', icon: Activity, color: '#f0f9ff', iconColor: '#3b82f6', route: '/symptoms' },
            { name: 'Historial', icon: History, color: '#f5f3ff', iconColor: '#8b5cf6', route: '/history' },
            { name: 'Médico', icon: Phone, color: '#fef2f2', iconColor: '#ef4444', route: '/contact' },
            { name: 'Ajustes', icon: Settings, color: '#f8fafc', iconColor: '#64748b', route: '/settings' },
          ].map((action, i) => (
            <motion.div 
              key={action.name}
              className="premium-card flex flex-col items-center justify-center text-center gap-3"
              style={{ padding: '24px 16px', borderRadius: '32px' }}
              variants={itemVariants}
              whileTap={{ scale: 0.95 }}
            >
              <div 
                style={{ 
                  background: action.color, 
                  color: action.iconColor, 
                  padding: '16px', 
                  borderRadius: '20px' 
                }}
              >
                <action.icon size={28} />
              </div>
              <span style={{ fontWeight: 700, color: 'var(--text-dark)', fontSize: '0.9rem' }}>{action.name}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Consejo Proactivo */}
      <motion.div 
        className="premium-card"
        variants={itemVariants}
        style={{ marginTop: '24px', background: 'rgba(59, 130, 246, 0.04)', border: '1px solid rgba(59, 130, 246, 0.1)' }}
      >
        <p style={{ color: 'var(--text-gray)', fontStyle: 'italic', textAlign: 'center', fontSize: '0.85rem', lineHeight: '1.5' }}>
          "Mantenerte hidratado ayuda a tu cuerpo a absorber la Levodopa de manera más efectiva. ¡No olvides beber agua!"
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;

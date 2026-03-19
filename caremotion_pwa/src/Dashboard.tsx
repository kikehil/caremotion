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
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem', fontWeight: 500 }}>Good morning</p>
          <h1 style={{ fontSize: '1.75rem', marginTop: '2px' }}>Hello, John!</h1>
        </div>
        <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#ffedd5', overflow: 'hidden' }}>
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=John" alt="Avatar" />
        </div>
      </div>

      {/* Health Status Card */}
      <motion.div 
        className="premium-card status-emerald mb-6 text-white"
        variants={itemVariants}
      >
        <div className="flex items-center gap-3 mb-2">
          <CheckCircle size={28} />
          <h2 style={{ fontSize: '1.4rem' }}>You're doing great!</h2>
        </div>
        <p style={{ opacity: 0.9, fontSize: '0.95rem' }}>Your compliance is 98% today. Keep it up!</p>
      </motion.div>

      {/* Medication Reminder Card */}
      <motion.div 
        className="premium-card mb-6"
        variants={itemVariants}
        style={{ borderLeft: '6px solid var(--primary-blue)' }}
      >
        <div className="flex justify-between items-start mb-4">
          <div>
            <p style={{ color: 'var(--text-gray)', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Next Medication</p>
            <h3 style={{ fontSize: '1.25rem', margin: '4px 0' }}>Levodopa 100mg</h3>
            <p style={{ color: 'var(--primary-blue)', fontWeight: 600 }}>at 11:30 AM</p>
          </div>
          <Pill size={32} color="var(--primary-blue)" style={{ opacity: 0.8 }} />
        </div>
        
        {!medTaken ? (
          <button 
            className="btn-large btn-primary"
            onClick={() => setMedTaken(true)}
          >
            I took my medicine
          </button>
        ) : (
          <div className="flex items-center justify-center gap-2 p-4 rounded-3xl bg-emerald-50 text-emerald-600 font-bold" style={{ background: '#f0fdf4', color: '#16a34a' }}>
            <CheckCircle size={20} />
            Taken at 11:28 AM
          </div>
        )}
      </motion.div>

      {/* Quick Actions Grid */}
      <div className="mb-4">
        <h3 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Quick Actions</h3>
        <div className="grid-2x2">
          {[
            { name: 'Record Symptoms', icon: Activity, color: '#f0f9ff', iconColor: '#3b82f6', route: '/symptoms' },
            { name: 'History', icon: History, color: '#f5f3ff', iconColor: '#8b5cf6', route: '/history' },
            { name: 'Contact Doctor', icon: Phone, color: '#fef2f2', iconColor: '#ef4444', route: '/contact' },
            { name: 'Settings', icon: Settings, color: '#f8fafc', iconColor: '#64748b', route: '/settings' },
          ].map((action, i) => (
            <motion.div 
              key={action.name}
              className="premium-card flex flex-col items-center justify-center text-center gap-3"
              style={{ padding: '24px 16px', borderRadius: '28px' }}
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
              <span style={{ fontWeight: 600, color: 'var(--text-dark)', fontSize: '0.9rem' }}>{action.name}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Proactive Tip */}
      <motion.div 
        className="premium-card"
        variants={itemVariants}
        style={{ marginTop: '24px', background: 'linear-gradient(rgba(59, 130, 246, 0.05), rgba(59, 130, 246, 0.05))' }}
      >
        <p style={{ color: 'var(--text-gray)', fontStyle: 'italic', textAlign: 'center', fontSize: '0.9rem' }}>
          "Staying hydrated helps your body absorb Levodopa more effectively. Don't forget to drink water!"
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;

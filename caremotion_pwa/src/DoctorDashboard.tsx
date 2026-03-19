import React, { useState } from 'react';
import { Search, Filter, Plus, Bell, MessageSquare, Phone, ChevronRight, AlertTriangle, TrendingUp, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const DoctorDashboard: React.FC = () => {
  const [patients] = useState([
    { id: 1, name: 'John Miller', status: 'green', compliance: '98%', lastUpdate: '10 min ago', meds: 'Levodopa taken', icon: 'JM' },
    { id: 2, name: 'Sarah Wilson', status: 'yellow', compliance: '85%', lastUpdate: '2 hours ago', meds: 'Missed morning dose', icon: 'SW' },
    { id: 3, name: 'Robert Blake', status: 'red', compliance: '62%', lastUpdate: '5 min ago', meds: 'Critical tremor report', icon: 'RB' },
    { id: 4, name: 'Emily Davis', status: 'green', compliance: '92%', lastUpdate: '1 hour ago', meds: 'On schedule', icon: 'ED' },
  ]);

  const StatusDot = ({ color }: { color: string }) => {
    const bgColor = color === 'green' ? '#10b981' : color === 'yellow' ? '#fbbf24' : '#ef4444';
    return <div style={{ width: 12, height: 12, borderRadius: '50%', background: bgColor, border: '2px solid white', boxShadow: '0 0 0 1px #e2e8f0' }} />;
  };

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Clinical Panel</h1>
          <p style={{ color: 'var(--text-gray)', fontWeight: 500 }}>Welcome back, Dr. Smith</p>
        </div>
        <div className="flex gap-4">
          <button className="premium-card p-4 hover:bg-slate-50 relative">
            <Bell size={24} />
            <div className="absolute top-3 right-3 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />
          </button>
          <button className="premium-card" style={{ background: 'var(--primary-blue)', color: 'white', padding: '12px 24px', borderRadius: '16px' }}>
            <div className="flex items-center gap-2 font-semibold">
              <Plus size={20} /> Add Patient
            </div>
          </button>
        </div>
      </div>

      {/* Stats Quick View */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
        {[
          { label: 'Active Patients', val: '24', color: 'blue' },
          { label: 'High Alerts', val: '03', color: 'red' },
          { label: 'Avg Compliance', val: '88%', color: 'emerald' },
          { label: 'Reports Today', val: '12', color: 'slate' },
        ].map(stat => (
          <div key={stat.label} className="premium-card">
            <p style={{ color: 'var(--text-gray)', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase' }}>{stat.label}</p>
            <h2 style={{ fontSize: '1.75rem', marginTop: '4px' }}>{stat.val}</h2>
          </div>
        ))}
      </div>

      {/* Filters and Search */}
      <div className="flex gap-4 mb-6">
        <div className="premium-card flex-1 flex items-center gap-3 p-4 py-3" style={{ background: '#fff' }}>
          <Search size={20} color="#94a3b8" />
          <input 
            type="text" 
            placeholder="Search patient name, ID or status..." 
            className="flex-1 border-none focus:outline-none bg-transparent"
          />
        </div>
        <button className="premium-card px-6 flex items-center gap-2">
          <Filter size={20} /> Filter
        </button>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
        {/* Patient List */}
        <div>
          <h3 className="mb-4" style={{ fontSize: '1.25rem', fontWeight: 700 }}>Active Patients</h3>
          <div className="flex flex-col gap-4">
            {patients.map(p => (
              <motion.div 
                key={p.id} 
                className="premium-card flex items-center justify-between hover:shadow-lg transition-shadow cursor-pointer"
                whileHover={{ x: 5 }}
              >
                <div className="flex items-center gap-5">
                  <div style={{ width: 56, height: 56, borderRadius: '20px', background: '#e0f2fe', color: '#0369a1', display: 'flex', alignItems: 'center', justifyCenter: 'center', fontWeight: 800, fontSize: '1.2rem', justifyContent: 'center' }}>
                    {p.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 style={{ fontWeight: 700, fontSize: '1.1rem' }}>{p.name}</h4>
                      <StatusDot color={p.status} />
                    </div>
                    <p style={{ color: 'var(--text-gray)', fontSize: '0.85rem' }}>Updated {p.lastUpdate}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center gap-2 justify-end mb-1">
                    <TrendingUp size={16} color="#10b981" />
                    <span style={{ fontWeight: 700 }}>{p.compliance}</span>
                  </div>
                  <p style={{ color: 'var(--text-gray)', fontSize: '0.8rem' }}>Compliance</p>
                </div>
                
                <div className="flex gap-2">
                  <button className="p-3 rounded-2xl hover:bg-slate-100"><MessageSquare size={20} /></button>
                  <button className="p-3 rounded-2xl hover:bg-slate-100"><ChevronRight size={20} /></button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sidebar Alerts */}
        <div>
          <h3 className="mb-4" style={{ fontSize: '1.25rem', fontWeight: 700 }}>Critical Alerts</h3>
          <div 
            className="premium-card mb-6" 
            style={{ 
              background: '#fef2f2', 
              border: '1px solid #fee2e2',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div className="flex gap-4 items-start mb-4">
              <div className="p-3 bg-red-100 rounded-2xl text-red-600">
                <AlertTriangle size={24} />
              </div>
              <div>
                <h4 style={{ fontWeight: 800, color: '#991b1b' }}>Robert Blake</h4>
                <p style={{ color: '#b91c1c', fontSize: '0.9rem', fontWeight: 500 }}>High tremors reported (Level 4)</p>
              </div>
            </div>
            
            <p style={{ color: '#7f1d1d', fontSize: '0.85rem', marginBottom: '20px' }}>
              Patient reports severe rigidity and tremors 2 hours after last Levodopa dose. Possible medication wearing-off.
            </p>
            
            <div className="flex gap-3">
              <button className="btn-large status-red flex-1" style={{ padding: '12px', fontSize: '0.9rem' }}>
                <Phone size={18} /> Call Patient
              </button>
              <button className="btn-large bg-white text-slate-800 border-slate-200 flex-1" style={{ padding: '12px', fontSize: '0.9rem', border: '1px solid #e2e8f0' }}>
                Review History
              </button>
            </div>
          </div>

          {/* Recently Resolved */}
          <div className="premium-card">
             <h4 style={{ fontWeight: 700, marginBottom: '16px' }}>Recently Resolved</h4>
             <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl mb-3">
                <CheckCircle size={20} color="#10b981" />
                <div>
                  <p style={{ fontWeight: 600, fontSize: '0.85rem' }}>Medication adjustment</p>
                  <p style={{ fontSize: '0.75rem', color: '#64748b' }}>John Doe - 5h ago</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;

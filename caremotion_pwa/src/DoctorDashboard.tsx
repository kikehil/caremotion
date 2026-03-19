import React, { useState } from 'react';
import { Search, Filter, Plus, Bell, MessageSquare, Phone, ChevronRight, AlertTriangle, TrendingUp, CheckCircle, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';

const DoctorDashboard: React.FC = () => {
  const [patients] = useState([
    { id: 1, name: 'Juan Mendoza', status: 'green', compliance: '98%', lastUpdate: 'hace 10 min', meds: 'Levodopa tomada', icon: 'JM' },
    { id: 2, name: 'Sara Wilson', status: 'yellow', compliance: '85%', lastUpdate: 'hace 2 horas', meds: 'Dosis mañana omitida', icon: 'SW' },
    { id: 3, name: 'Roberto Blake', status: 'red', compliance: '62%', lastUpdate: 'hace 5 min', meds: 'Reporte temblor crítico', icon: 'RB' },
    { id: 4, name: 'Emilio Davis', status: 'green', compliance: '92%', lastUpdate: 'hace 1 hora', meds: 'En horario', icon: 'ED' },
  ]);

  const StatusDot = ({ color }: { color: string }) => {
    const bgColor = color === 'green' ? '#10b981' : color === 'yellow' ? '#fbbf24' : '#ef4444';
    return <div style={{ width: 12, height: 12, borderRadius: '50%', background: bgColor, border: '2px solid white', boxShadow: '0 0 0 1px #e2e8f0' }} />;
  };

  return (
    <div className="p-10 bg-slate-50 min-h-screen">
      {/* Cabecera */}
      <div className="flex justify-between items-center mb-10">
        <div className="flex items-center gap-4">
           <img src="/logo.svg" alt="CareMotion" className="h-12 w-auto" />
           <div style={{ height: '40px', width: '2px', background: '#e2e8f0' }}></div>
           <div>
             <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Panel Clínico</h1>
             <p style={{ color: 'var(--text-gray)', fontWeight: 600 }}>Bienvenido, Dr. Smith</p>
           </div>
        </div>
        <div className="flex gap-4">
          <button className="premium-card p-4 hover:bg-slate-50 relative flex items-center justify-center">
            <Bell size={24} />
            <div className="absolute top-4 right-4 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />
          </button>
          <button className="premium-card" style={{ background: 'var(--primary-blue)', color: 'white', padding: '12px 24px', borderRadius: '16px' }}>
            <div className="flex items-center gap-2 font-bold">
              <Plus size={20} /> Añadir Paciente
            </div>
          </button>
        </div>
      </div>

      {/* Vista Rápida de Estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Pacientes Activos', val: '24', color: 'blue' },
          { label: 'Alertas Altas', val: '03', color: 'red' },
          { label: 'Adherencia Promedio', val: '88%', color: 'emerald' },
          { label: 'Reportes Hoy', val: '12', color: 'slate' },
        ].map(stat => (
          <div key={stat.label} className="premium-card border border-slate-100">
            <p style={{ color: 'var(--text-gray)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>{stat.label}</p>
            <h2 style={{ fontSize: '2.25rem', marginTop: '6px', fontWeight: 800 }}>{stat.val}</h2>
          </div>
        ))}
      </div>

      {/* Filtros y Búsqueda */}
      <div className="flex gap-4 mb-8">
        <div className="premium-card flex-1 flex items-center gap-3 p-4 py-4 bg-white border border-slate-100">
          <Search size={22} color="#94a3b8" />
          <input 
            type="text" 
            placeholder="Buscar por nombre de paciente, ID o estado..." 
            className="flex-1 border-none focus:outline-none bg-transparent font-medium"
          />
        </div>
        <button className="premium-card px-8 flex items-center gap-2 font-bold border border-slate-100 shadow-sm bg-white">
          <Filter size={20} /> Filtrar
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Lista de Pacientes */}
        <div className="lg:col-span-2">
          <h3 className="mb-6" style={{ fontSize: '1.35rem', fontWeight: 800 }}>Pacientes Activos</h3>
          <div className="flex flex-col gap-5">
            {patients.map(p => (
              <motion.div 
                key={p.id} 
                className="premium-card flex items-center justify-between hover:shadow-xl transition-all cursor-pointer border border-slate-100 bg-white"
                whileHover={{ x: 8 }}
                style={{ padding: '24px 32px', borderRadius: '32px' }}
              >
                <div className="flex items-center gap-6">
                  <div style={{ width: 64, height: 64, borderRadius: '22px', background: '#eff6ff', color: '#1d4ed8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1.4rem' }}>
                    {p.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <h4 style={{ fontWeight: 800, fontSize: '1.25rem' }}>{p.name}</h4>
                      <StatusDot color={p.status} />
                    </div>
                    <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem', fontWeight: 500 }}>Actualizado {p.lastUpdate}</p>
                  </div>
                </div>
                
                <div className="text-right px-6 border-l border-slate-100">
                  <div className="flex items-center gap-2 justify-end mb-1">
                    <TrendingUp size={18} color="#10b981" />
                    <span style={{ fontWeight: 800, fontSize: '1.2rem' }}>{p.compliance}</span>
                  </div>
                  <p style={{ color: 'var(--text-gray)', fontSize: '0.85rem', fontWeight: 600 }}>CUMPLIMIENTO</p>
                </div>
                
                <div className="flex gap-3">
                  <button className="p-4 rounded-[20px] bg-slate-50 text-slate-600 hover:bg-slate-100 transition-colors">
                    <MessageSquare size={22} />
                  </button>
                  <button className="p-4 rounded-[20px] bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors">
                    <ChevronRight size={22} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Alertas Críticas */}
        <div>
          <h3 className="mb-6" style={{ fontSize: '1.35rem', fontWeight: 800 }}>Alertas Críticas</h3>
          <div 
            className="premium-card mb-8" 
            style={{ 
              background: '#fff1f2', 
              border: '1px solid #fee2e2',
              padding: '32px'
            }}
          >
            <div className="flex gap-4 items-start mb-6">
              <div className="p-4 bg-red-100 rounded-2xl text-red-600 shadow-sm">
                <AlertTriangle size={32} />
              </div>
              <div>
                <h4 style={{ fontWeight: 800, color: '#991b1b', fontSize: '1.2rem' }}>Roberto Blake</h4>
                <p style={{ color: '#b91c1c', fontSize: '0.95rem', fontWeight: 700 }}>Temblores altos reportados (Nivel 4)</p>
              </div>
            </div>
            
            <p style={{ color: '#7f1d1d', fontSize: '0.9rem', marginBottom: '24px', lineHeight: '1.6', fontWeight: 500 }}>
              El paciente reporta rigidez severa y temblores 2 horas después de la última dosis de Levodopa. Posible agotamiento de la medicación ("Wearing-off").
            </p>
            
            <div className="flex flex-col gap-3">
              <button className="btn-large status-red" style={{ height: '60px', fontWeight: 800 }}>
                <Phone size={20} /> Llamar al Paciente
              </button>
              <button className="btn-large bg-white text-slate-800 border-slate-200" style={{ height: '60px', fontWeight: 700, border: '1px solid #e2e8f0' }}>
                Ver Historial Completo
              </button>
            </div>
          </div>

          {/* Recientemente Resueltas */}
          <div className="premium-card bg-white border border-slate-100">
             <h4 style={{ fontWeight: 800, marginBottom: '20px', fontSize: '1.1rem' }}>Recientemente Resueltas</h4>
             <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                   <CheckCircle size={22} color="#10b981" />
                   <div>
                     <p style={{ fontWeight: 700, fontSize: '0.9rem', lineHeight: '1.2' }}>Ajuste de dosis completado</p>
                     <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '4px' }}>Juan Mendoza - hace 5h</p>
                   </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl opacity-60">
                   <CheckCircle size={22} color="#10b981" />
                   <div>
                     <p style={{ fontWeight: 700, fontSize: '0.9rem', lineHeight: '1.2' }}>Llamada de seguimiento</p>
                     <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '4px' }}>Sara Wilson - ayer</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;

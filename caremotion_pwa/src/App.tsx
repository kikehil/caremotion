import React, { useState, useEffect } from 'react'
import './index.css'
import Login from './Login'
import Dashboard from './Dashboard'
import SymptomRecord from './SymptomRecord'
import DoctorDashboard from './DoctorDashboard'
import { Home, Pill, History, User } from 'lucide-react'
import { AnimatePresence } from 'framer-motion'

type View = 'dashboard' | 'symptoms' | 'history' | 'profile' | 'doctor_audit';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState<'patient' | 'doctor'>('patient');
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const handleLogin = (selectedRole: 'patient' | 'doctor') => {
    setRole(selectedRole);
    setIsLoggedIn(true);
    setCurrentView(selectedRole === 'doctor' ? 'doctor_audit' : 'dashboard');
  };

  const NavItem = ({ icon: Icon, label, view }: { icon: any, label: string, view: View }) => (
    <button 
      className={`nav-item ${currentView === view ? 'active' : ''}`}
      onClick={() => setCurrentView(view)}
      style={{ background: 'none', border: 'none', cursor: 'pointer', flex: 1 }}
    >
      <Icon size={24} color={currentView === view ? 'var(--primary-blue)' : 'var(--text-gray)'} />
      <span className="font-semibold">{label}</span>
    </button>
  );

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="max-w-md mx-auto min-h-screen bg-soft relative">
      <AnimatePresence mode="wait">
        {role === 'patient' ? (
          <>
            {currentView === 'dashboard' && <Dashboard key="dashboard" />}
            {currentView === 'symptoms' && <SymptomRecord key="symptoms" />}
            {currentView === 'history' && (
              <div className="p-8 text-center mt-20" key="history">
                 <h2 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>History Coming Soon...</h2>
                 <p style={{ color: 'var(--text-gray)' }}>We are preparing your detailed health charts.</p>
                 <button className="btn-large btn-primary mt-8" onClick={() => setCurrentView('dashboard')}>Go Back</button>
              </div>
            )}
            {currentView === 'profile' && (
              <div className="p-8 text-center mt-20" key="profile">
                 <div style={{ width: 100, height: 100, borderRadius: '50%', background: '#ffedd5', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <User size={60} color="#ea580c" />
                 </div>
                 <h2 style={{ fontSize: '1.75rem' }}>John Doe</h2>
                 <p style={{ color: 'var(--text-gray)' }}>Patient #9421 - Dr. Smith</p>
                 <button className="btn-large status-red mt-10" onClick={() => setIsLoggedIn(false)}>Log Out</button>
              </div>
            )}

            {/* Bottom Navigation for Patient */}
            <div className="bottom-nav">
              <NavItem icon={Home} label="Home" view="dashboard" />
              <NavItem icon={Pill} label="Medications" view="s_meds" as View />
              <NavItem icon={History} label="History" view="history" />
              <NavItem icon={User} label="Profile" view="profile" />
              
              {/* Special Button for Symptoms */}
              <button 
                onClick={() => setCurrentView('symptoms')}
                style={{
                  position: 'absolute',
                  top: '-32px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '64px',
                  height: '64px',
                  borderRadius: '32px',
                  background: 'var(--primary-blue)',
                  color: 'white',
                  border: '6px solid white',
                  boxShadow: '0 8px 15px rgba(59, 130, 246, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <div style={{ fontWeight: 800, fontSize: '1.5rem' }}>+</div>
              </button>
            </div>
          </>
        ) : (
          <DoctorDashboard key="doctor" />
        )}
      </AnimatePresence>

      {/* Logout button for Doctor UI (which doesn't have bottom nav in this simplified mock) */}
      {role === 'doctor' && (
        <button 
          onClick={() => setIsLoggedIn(false)}
          style={{ position: 'fixed', top: '32px', right: '32px', color: '#ef4444', fontWeight: 700, background: 'white', padding: '10px 20px', borderRadius: '16px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
        >
          Logout
        </button>
      )}
    </div>
  )
}

export default App

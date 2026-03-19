import React, { useState } from 'react';
import { Mail, Lock, LogIn, User, Stethoscope } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoginProps {
  onLogin: (role: 'patient' | 'doctor') => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [role, setRole] = useState<'patient' | 'doctor'>('patient');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin(role);
    }, 1200);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50">
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-md p-8 pt-12 pb-14 bg-white rounded-[40px] shadow-2xl relative border border-slate-100"
      >
        {/* Logotipo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mx-auto mb-6">
             <img src="/logo.png" alt="CareMotion Logo" className="h-20 w-auto object-contain" />
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-dark)', margin: 0 }}>CareMotion</h1>
          <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem', fontWeight: 500, marginTop: '4px' }}>
            {role === 'patient' ? "Portal de Monitoreo del Paciente" : "Portal de Especialista Clínico"}
          </p>
        </div>

        {/* Selector de Rol */}
        <div className="flex p-2 bg-slate-100 rounded-3xl mb-8 gap-2">
          <button 
            type="button"
            className={`flex-1 py-3 px-4 rounded-2xl flex items-center justify-center gap-2 transition-all font-semibold ${role === 'patient' ? 'bg-white shadow-md text-blue-600' : 'text-slate-500'}`}
            onClick={() => setRole('patient')}
          >
            <User size={18} /> Paciente
          </button>
          <button 
            type="button"
            className={`flex-1 py-3 px-4 rounded-2xl flex items-center justify-center gap-2 transition-all font-semibold ${role === 'doctor' ? 'bg-white shadow-md text-blue-600' : 'text-slate-500'}`}
            onClick={() => setRole('doctor')}
          >
            <Stethoscope size={18} /> Médico
          </button>
        </div>

        {/* Formulario de Inicio de Sesión */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="relative">
            <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="email" 
              placeholder="Correo electrónico" 
              className="w-full py-5 pl-14 pr-6 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all font-medium text-lg"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="relative">
            <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="password" 
              placeholder="Contraseña" 
              className="w-full py-5 pl-14 pr-6 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all font-medium text-lg"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button 
            type="submit" 
            className="btn-large btn-primary mt-4 relative overflow-hidden h-[72px]" 
            disabled={loading}
          >
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  exit={{ opacity: 0 }}
                  className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"
                />
              ) : (
                <motion.div 
                  key="text" 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center gap-2"
                >
                  <LogIn size={24} /> Iniciar Sesión
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </form>

        <div className="mt-8 text-center flex flex-col gap-3">
          <button className="text-blue-600 font-bold hover:underline">¿Olvidaste tu contraseña?</button>
          <p className="text-slate-400 text-xs font-medium">Al iniciar sesión, aceptas nuestra <span className="text-slate-600 underline">Política de Privacidad</span></p>
        </div>
      </motion.div>
      
      {/* Fondos Decorativos */}
      <div className="fixed -bottom-20 -left-20 w-80 h-80 bg-blue-100 rounded-full blur-[100px] -z-10" />
      <div className="fixed -top-20 -right-20 w-80 h-80 bg-emerald-100 rounded-full blur-[100px] -z-10" />
    </div>
  );
};

export default Login;

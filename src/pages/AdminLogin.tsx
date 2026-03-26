import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck, Lock, Mail, ArrowRight, AlertCircle } from 'lucide-react';
import { adminLogin } from '../services/api';

const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await adminLogin(email, password);
      navigate('/admin');
    } catch (err: any) {
      setError(err.message || 'Access Denied: Biometric mismatch.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-3 xs:p-4 sm:p-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-magenta-500/10 rounded-full blur-[120px] animate-pulse delay-1000"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-white/5 border border-white/10 p-6 xs:p-8 sm:p-10 rounded-[2.5rem] backdrop-blur-xl shadow-2xl">
          <div className="text-center mb-8 xs:mb-10">
            <div className="w-16 xs:w-20 h-16 xs:h-20 bg-cyan-500/10 text-cyan-400 rounded-3xl flex items-center justify-center mx-auto mb-4 xs:mb-6 border border-cyan-500/20">
              <ShieldCheck className="w-8 xs:w-10 h-8 xs:h-10" />
            </div>
            <h1 className="text-2xl xs:text-3xl font-black tracking-tighter text-white mb-2 uppercase">Secure Access</h1>
            <p className="text-gray-500 text-[10px] xs:text-xs font-mono uppercase tracking-widest">Administrator Protocol Required</p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-2xl mb-8 flex items-start space-x-3 text-sm"
            >
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>{error}</span>
            </motion.div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 xs:space-y-6">
            <div className="space-y-2">
              <label className="block text-[10px] uppercase tracking-widest text-gray-500 ml-1">Identity Link</label>
              <div className="relative group">
                <Mail className="absolute left-3 xs:left-4 top-1/2 -translate-y-1/2 w-4 xs:w-5 h-4 xs:h-5 text-gray-500 group-focus-within:text-cyan-400 transition-colors pointer-events-none" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@futuratravels.com"
                  className="w-full bg-black/50 border border-white/10 rounded-2xl pl-10 xs:pl-12 pr-4 py-3 xs:py-4 text-sm xs:text-base text-white focus:border-cyan-500 outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] uppercase tracking-widest text-gray-500 ml-1">Security Key</label>
              <div className="relative group">
                <Lock className="absolute left-3 xs:left-4 top-1/2 -translate-y-1/2 w-4 xs:w-5 h-4 xs:h-5 text-gray-500 group-focus-within:text-cyan-400 transition-colors pointer-events-none" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-black/50 border border-white/10 rounded-2xl pl-10 xs:pl-12 pr-4 py-3 xs:py-4 text-sm xs:text-base text-white focus:border-cyan-500 outline-none transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 xs:py-5 bg-cyan-500 text-black text-sm xs:text-base font-black rounded-2xl hover:bg-cyan-400 transition-all flex items-center justify-center space-x-3 group disabled:opacity-50"
            >
              {loading ? (
                <div className="w-6 h-6 border-3 border-black border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>AUTHENTICATE</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-10 text-center">
            <button
              onClick={() => navigate('/')}
              className="text-gray-600 text-[10px] uppercase tracking-widest hover:text-white transition-colors"
            >
              Return to Public Sector
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;

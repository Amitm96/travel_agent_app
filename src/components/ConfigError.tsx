import React from 'react';
import { AlertCircle, Settings } from 'lucide-react';

interface ConfigErrorProps {
  message: string;
}

const ConfigError: React.FC<ConfigErrorProps> = ({ message }) => {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white/5 border border-red-500/50 p-8 rounded-[2.5rem] backdrop-blur-xl text-center">
        <div className="w-16 h-16 bg-red-500/10 text-red-400 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black tracking-tighter text-white mb-4 uppercase">Configuration Required</h2>
        <p className="text-gray-400 text-sm mb-8 leading-relaxed">
          {message}
        </p>
        <div className="flex items-center justify-center space-x-2 text-cyan-400 font-mono text-[10px] uppercase tracking-widest">
          <Settings className="w-4 h-4" />
          <span>Check Settings &gt; Secrets</span>
        </div>
      </div>
    </div>
  );
};

export default ConfigError;

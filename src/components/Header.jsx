import React from 'react';
import { Monitor, Smartphone, Play, Download } from 'lucide-react';

const Header = ({ 
  format, 
  setFormat, 
  isPlaying, 
  setIsPlaying, 
  activeSceneIndex, 
  onExport 
}) => {
  return (
    <header className="h-[80px] bg-white border-b border-slate-200 px-10 flex items-center justify-between z-10 shadow-sm shrink-0">
      <div className="flex items-center gap-12">
        <div className="flex flex-col">
          <h1 className="text-xl font-black text-[#0066FF] leading-none tracking-tight uppercase">ADSMOTION STUDIO</h1>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">SAHNE {activeSceneIndex + 1} DÜZENLENİYOR</p>
        </div>
        
        {/* Format Switcher */}
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button 
            onClick={() => setFormat('landscape')}
            className={`flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-bold transition-all ${
              format === 'landscape' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <Monitor size={16} /> Yatay
          </button>
          <button 
            onClick={() => setFormat('portrait')}
            className={`flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-bold transition-all ${
              format === 'portrait' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <Smartphone size={16} /> Dikey
          </button>
        </div>
      </div>

      <div className="flex gap-4">
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className={`flex items-center gap-2 px-8 py-3 rounded-full font-black text-xs transition-all shadow-lg active:scale-95 ${
            isPlaying ? 'bg-slate-800 text-white shadow-slate-200' : 'bg-[#0066FF] text-white hover:bg-blue-700 shadow-blue-200'
          }`}
        >
          <Play size={18} fill="white" /> {isPlaying ? 'DURDUR' : 'OYNAT'}
        </button>
        <button 
          onClick={onExport}
          className="flex items-center gap-2 px-8 py-3 bg-white border border-slate-200 rounded-full font-black text-xs text-slate-700 hover:bg-slate-50 transition-all shadow-sm active:scale-95"
        >
          <Download size={18} /> DIŞA AKTAR
        </button>
      </div>
    </header>
  );
};

export default Header;

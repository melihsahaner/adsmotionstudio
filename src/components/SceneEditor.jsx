import React from 'react';
import { 
  Sparkles, 
  Layers, 
  Type, 
  Palette, 
  Image as ImageIcon, 
  Upload 
} from 'lucide-react';

const SceneEditor = ({ activeScene, updateScene, activeSceneIndex, globalLogo, setGlobalLogo }) => {
  const transitionOptions = [
    { name: 'Solma (Fade)', value: 'fade' },
    { name: 'Sağa Kayma', value: 'slide-right' },
    { name: 'Sola Kayma', value: 'slide-left' },
    { name: 'Yukarı Kayma', value: 'slide-up' },
    { name: 'Büyüme (Zoom)', value: 'zoom' },
    { name: 'Dönme (Flip)', value: 'flip' }
  ];

  const handleImageUpload = (e, field) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (field === 'logo') {
          setGlobalLogo(reader.result);
        } else {
          updateScene(field, reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-[450px] bg-[#F8FAFC] border-r border-slate-200 p-8 overflow-y-auto h-[calc(100vh-80px)] scroll-hide shrink-0">
      <div className="space-y-10 pb-12">
        
        {/* SAHNE AKIŞI */}
        <section className="bg-[#EDF4FF] border border-blue-100 rounded-[24px] p-6 shadow-sm">
          <label className="flex items-center gap-2 text-xs font-black text-[#0066FF] mb-6 uppercase tracking-wider">
            <Sparkles size={16} /> SAHNE AKIŞI
          </label>
          <div className="space-y-6">
            <div>
              <span className="label-style text-blue-400">GEÇİŞ EFEKTİ</span>
              <div className="relative">
                <select 
                  value={activeScene.transition}
                  onChange={(e) => updateScene('transition', e.target.value)}
                  className="w-full input-style bg-white border-blue-100 shadow-sm appearance-none cursor-pointer pr-10"
                >
                  {transitionOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.name}</option>
                  ))}
                </select>
                <Layers size={16} className="absolute right-4 top-4 text-blue-200 pointer-events-none" />
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="label-style text-blue-400">SÜRE</span>
                <span className="text-xs font-black text-blue-600 bg-white px-3 py-1 rounded-lg border border-blue-100 shadow-sm">{activeScene.duration}s</span>
              </div>
              <input 
                type="range" min="1" max="10" 
                value={activeScene.duration}
                onChange={(e) => updateScene('duration', parseInt(e.target.value))}
                className="w-full h-1.5 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-[#0066FF]"
              />
            </div>
          </div>
        </section>

        {/* İÇERİK */}
        <section className="bg-white border border-slate-100 rounded-[24px] p-6 shadow-sm">
          <label className="flex items-center gap-2 text-xs font-black text-slate-400 mb-6 uppercase tracking-wider">
            <Type size={16} className="text-[#0066FF]" /> İÇERİK
          </label>
          <div className="space-y-6">
            <div>
              <span className="label-style">BAŞLIK</span>
              <input 
                type="text" 
                value={activeScene.title}
                onChange={(e) => updateScene('title', e.target.value)}
                className="w-full input-style"
                placeholder="Başlık girin..."
              />
            </div>
            <div>
              <span className="label-style">AÇIKLAMA</span>
              <textarea 
                rows="3"
                value={activeScene.description}
                onChange={(e) => updateScene('description', e.target.value)}
                className="w-full input-style resize-none"
                placeholder="Açıklama girin..."
              />
            </div>
          </div>
        </section>

        {/* TİPOGRAFİ */}
        <section className="bg-white border border-slate-100 rounded-[24px] p-6 shadow-sm">
          <label className="flex items-center gap-2 text-xs font-black text-slate-400 mb-6 uppercase tracking-wider">
            <Type size={16} className="text-[#0066FF]" /> TİPOGRAFİ
          </label>
          <div className="grid grid-cols-2 gap-4">
             <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <span className="label-style">Arkaplan</span>
              <input 
                type="color" 
                value={activeScene.bgColor}
                onChange={(e) => updateScene('bgColor', e.target.value)}
                className="w-full h-8 rounded-lg cursor-pointer border-none bg-transparent"
              />
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <span className="label-style">Yazı Rengi</span>
              <input 
                type="color" 
                value={activeScene.textColor}
                onChange={(e) => updateScene('textColor', e.target.value)}
                className="w-full h-8 rounded-lg cursor-pointer border-none bg-transparent"
              />
            </div>
          </div>

          <div className="space-y-6 mt-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="label-style">BAŞLIK BOYUTU</span>
                <span className="text-[10px] font-black text-slate-400">{activeScene.titleSize}px</span>
              </div>
              <input 
                type="range" min="24" max="120" 
                value={activeScene.titleSize}
                onChange={(e) => updateScene('titleSize', parseInt(e.target.value))}
                className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0066FF]"
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="label-style">AÇIKLAMA BOYUTU</span>
                <span className="text-[10px] font-black text-slate-400">{activeScene.descSize}px</span>
              </div>
              <input 
                type="range" min="12" max="48" 
                value={activeScene.descSize}
                onChange={(e) => updateScene('descSize', parseInt(e.target.value))}
                className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0066FF]"
              />
            </div>
          </div>
        </section>

        {/* MEDYA */}
        <section className="bg-white border border-slate-100 rounded-[24px] p-6 shadow-sm">
           <label className="flex items-center gap-2 text-xs font-black text-slate-400 mb-6 uppercase tracking-wider">
            <ImageIcon size={16} className="text-[#0066FF]" /> MEDYA
          </label>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative border-2 border-dashed border-slate-200 rounded-2xl p-4 text-center hover:bg-blue-50 hover:border-[#0066FF] cursor-pointer transition-all group overflow-hidden">
              <input type="file" onChange={(e) => handleImageUpload(e, 'bgImage')} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
              <Upload size={20} className="mx-auto text-slate-300 group-hover:text-[#0066FF] mb-2 transition-transform group-hover:-translate-y-1" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Arkaplan</span>
              {activeScene.bgImage && (
                <div className="absolute inset-0 pointer-events-none opacity-30"><img src={activeScene.bgImage} className="w-full h-full object-cover" alt="bg" /></div>
              )}
            </div>

            <div className="relative border-2 border-dashed border-slate-200 rounded-2xl p-4 text-center hover:bg-blue-50 hover:border-[#0066FF] cursor-pointer transition-all group overflow-hidden">
              <input type="file" onChange={(e) => handleImageUpload(e, 'logo')} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
              <Upload size={20} className="mx-auto text-slate-300 group-hover:text-[#0066FF] mb-2 transition-transform group-hover:-translate-y-1" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Logo</span>
              {globalLogo && (
                <div className="absolute inset-0 pointer-events-none p-2 flex items-center justify-center bg-white/80">
                  <img src={globalLogo} className="max-w-full max-h-full object-contain" alt="logo" />
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default SceneEditor;

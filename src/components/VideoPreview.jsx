import React from 'react';
import { ChevronLeft, ChevronRight, Grid, Sparkles, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const VideoPreview = React.forwardRef(({ 
  scenes, 
  previewSceneIndex, 
  isPlaying, 
  progress, 
  format, 
  activeSceneIndex, 
  setActiveSceneIndex, 
  setIsPlaying,
  isExporting,
  globalLogo
}, ref) => {
  const currentScene = scenes[previewSceneIndex];

  const getTransitionProps = (type) => {
    switch (type) {
      case 'fade': return { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } };
      case 'slide-right': return { initial: { x: -100, opacity: 0 }, animate: { x: 0, opacity: 1 }, exit: { x: 100, opacity: 0 } };
      case 'slide-left': return { initial: { x: 100, opacity: 0 }, animate: { x: 0, opacity: 1 }, exit: { x: -100, opacity: 0 } };
      case 'slide-up': return { initial: { y: 100, opacity: 0 }, animate: { y: 0, opacity: 1 }, exit: { y: -100, opacity: 0 } };
      case 'zoom': return { initial: { scale: 0.8, opacity: 0 }, animate: { scale: 1, opacity: 1 }, exit: { scale: 1.2, opacity: 0 } };
      case 'flip': return { initial: { rotateY: 90, opacity: 0 }, animate: { rotateY: 0, opacity: 1 }, exit: { rotateY: -90, opacity: 0 } };
      default: return { initial: { opacity: 0 }, animate: { opacity: 1 } };
    }
  };

  const transitionProps = getTransitionProps(currentScene.transition);

  return (
    <div className="flex-1 bg-[#F1F5F9] flex flex-col items-center justify-center relative p-12 overflow-hidden">
      
      {/* Centered Preview Area */}
      <div className={`relative transition-all duration-700 ease-in-out flex flex-col items-center ${format === 'portrait' ? 'h-full max-h-[750px]' : 'w-full max-w-5xl'}`}>
        
        <div 
          ref={ref}
          className={`bg-white relative transition-all duration-700 ease-in-out ${
            isExporting 
              ? 'rounded-none border-0 shadow-none' 
              : 'rounded-[32px] border-[12px] border-white shadow-2xl'
          } ${
            format === 'landscape' ? 'w-full aspect-video' : 'h-full aspect-[9/16]'
          }`}
          style={{
            backgroundColor: currentScene.bgColor,
            backgroundImage: currentScene.bgImage ? `url(${currentScene.bgImage})` : 'none',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Overlay for better text visibility with bg images */}
          {currentScene.bgImage && (
            <div className="absolute inset-0 bg-black/20" />
          )}

          {/* Global Logo Rendering */}
          <AnimatePresence>
            {globalLogo && (
              <motion.div 
                key="global-logo"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute top-12 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
              >
                <img 
                  src={globalLogo} 
                  className={`object-contain drop-shadow-2xl ${format === 'portrait' ? 'h-12' : 'h-16'}`} 
                  alt="logo" 
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Animated Content */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={`${previewSceneIndex}-${isPlaying}-${isExporting}`}
              {...transitionProps}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center px-12 z-10"
              style={{ fontFamily: currentScene.fontFamily }}
            >
              <h2 
                className="font-black mb-6 drop-shadow-2xl tracking-tight leading-[1.1]"
                style={{ 
                  color: currentScene.textColor,
                  fontSize: `${format === 'portrait' ? currentScene.titleSize * 0.75 : currentScene.titleSize}px`,
                }}
              >
                {currentScene.title}
              </h2>
              <p 
                className="leading-relaxed drop-shadow-lg opacity-90 font-medium max-w-[85%]"
                style={{ 
                  color: currentScene.textColor,
                  fontSize: `${format === 'portrait' ? currentScene.descSize * 0.85 : currentScene.descSize}px`,
                }}
              >
                {currentScene.description}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Progress Bar */}
          {isPlaying && (
            <div className="absolute bottom-0 left-0 w-full h-2 bg-black/10 z-20 overflow-hidden">
              <motion.div 
                className="h-full bg-white shadow-[0_0_20px_rgba(255,255,255,1)]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1, ease: "linear" }}
              />
            </div>
          )}
        </div>

        {/* NAVIGATION CAPSULE */}
        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex items-center bg-white rounded-full p-2 shadow-2xl border border-slate-50 min-w-[340px]">
          <button 
            onClick={() => { setActiveSceneIndex((activeSceneIndex - 1 + scenes.length) % scenes.length); setIsPlaying(false); }}
            className="p-3 hover:bg-slate-50 rounded-full text-slate-400 hover:text-[#0066FF] transition-all active:scale-95"
          >
            <ChevronLeft size={24} />
          </button>
          
          <div className="flex-1 text-center px-8 border-x border-slate-50">
            <span className="text-[11px] font-black text-slate-800 uppercase tracking-[0.2em]">
              SAHNE {isPlaying ? previewSceneIndex + 1 : activeSceneIndex + 1}
            </span>
          </div>

          <button 
             onClick={() => { setActiveSceneIndex((activeSceneIndex + 1) % scenes.length); setIsPlaying(false); }}
             className="p-3 hover:bg-slate-50 rounded-full text-slate-400 hover:text-[#0066FF] transition-all active:scale-95"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* FLOATING TOOLS (Right) */}
      <div className="absolute bottom-12 right-12 flex flex-col gap-2 bg-[#1A1A1A] rounded-[20px] p-3 shadow-2xl border border-white/5 z-30">
        <button className="p-3 text-slate-400 hover:text-white transition-colors"><Grid size={20} /></button>
        <button className="p-3 text-slate-400 hover:text-white transition-colors"><Sparkles size={20} /></button>
        <button className="p-3 text-slate-400 hover:text-white transition-colors border-t border-white/10 pt-4"><Maximize2 size={20} /></button>
      </div>
    </div>
  );
});

export default VideoPreview;

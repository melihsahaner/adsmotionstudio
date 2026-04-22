import React from 'react';
import { Plus, Trash2, Video, Settings } from 'lucide-react';

const Sidebar = ({ 
  scenes, 
  activeSceneIndex, 
  setActiveSceneIndex, 
  addScene, 
  deleteScene, 
  setIsPlaying 
}) => {
  return (
    <aside className="w-[100px] bg-white border-r border-slate-200 flex flex-col items-center py-8 gap-10 z-20 shrink-0">
      <div className="w-14 h-14 bg-[#0066FF] rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-200/50 hover:scale-105 transition-transform cursor-pointer">
        <Video size={28} />
      </div>
      
      <div className="flex-1 flex flex-col gap-6 overflow-y-auto w-full px-4 scroll-hide">
        {scenes.map((scene, idx) => (
          <button
            key={scene.id}
            onClick={() => { setActiveSceneIndex(idx); setIsPlaying(false); }}
            className={`relative w-full aspect-square rounded-xl border-2 transition-all duration-300 flex flex-col items-center justify-center text-sm font-black group ${
              activeSceneIndex === idx 
                ? 'border-blue-600 bg-blue-50 text-blue-600' 
                : 'border-transparent bg-slate-50 text-slate-400 hover:bg-slate-100'
            }`}
          >
            S{idx + 1}
            {scenes.length > 1 && (
              <div 
                onClick={(e) => { e.stopPropagation(); deleteScene(idx); }}
                className={`absolute -top-2 -right-2 bg-red-500 text-white rounded-lg p-1.5 shadow-md transition-all duration-300 ${
                  activeSceneIndex === idx ? 'scale-100 opacity-100' : 'scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100'
                }`}
              >
                <Trash2 size={12} />
              </div>
            )}
          </button>
        ))}
        <button 
          onClick={addScene}
          className="w-full aspect-square rounded-xl border-2 border-dashed border-slate-300 text-slate-300 flex items-center justify-center hover:border-blue-400 hover:text-blue-400 hover:bg-blue-50 transition-all"
        >
          <Plus size={24} />
        </button>
      </div>

      <button className="text-slate-300 hover:text-slate-600 hover:rotate-90 transition-all p-3 rounded-xl hover:bg-slate-50">
        <Settings size={22} />
      </button>
    </aside>
  );
};

export default Sidebar;

import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import SceneEditor from './components/SceneEditor';
import VideoPreview from './components/VideoPreview';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import { toPng } from 'html-to-image';

const App = () => {
  // Application State
  const [scenes, setScenes] = useState([
    {
      id: 1,
      title: "AdsMotion Studio",
      description: "Create premium ad creatives in seconds with dynamic transitions.",
      bgColor: "#0066FF",
      textColor: "#FFFFFF",
      bgImage: null,
      logo: null,
      duration: 3,
      titleSize: 56,
      descSize: 20,
      fontFamily: 'ui-sans-serif, system-ui, sans-serif',
      transition: 'fade'
    },
    {
      id: 2,
      title: "Professional Results",
      description: "Elevate your brand with high-end motion graphics and elegant typography.",
      bgColor: "#F8FAFC",
      textColor: "#1E293B",
      bgImage: null,
      logo: null,
      duration: 3,
      titleSize: 48,
      descSize: 22,
      fontFamily: 'ui-sans-serif, system-ui, sans-serif',
      transition: 'slide-right'
    }
  ]);

  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [previewSceneIndex, setPreviewSceneIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [format, setFormat] = useState('landscape');
  
  // Export & Global Branding State
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportMessage, setExportMessage] = useState('');
  const [globalLogo, setGlobalLogo] = useState(null);
  
  const ffmpegRef = useRef(new FFmpeg());
  const previewRef = useRef(null);

  const activeScene = scenes[activeSceneIndex];

  const loadFFmpeg = async () => {
    const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/esm';
    const ffmpeg = ffmpegRef.current;
    
    setExportMessage('Loading FFmpeg engine...');
    
    ffmpeg.on('log', ({ message }) => {
      console.log('FFmpeg:', message);
    });

    await ffmpeg.load({
      coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
      wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
    });
    
    setExportMessage('Ready to export!');
  };

  useEffect(() => {
    loadFFmpeg();
  }, []);

  // Video Preview Toggle Logic
  useEffect(() => {
    if (!isPlaying && !isExporting) {
      setPreviewSceneIndex(activeSceneIndex);
      setProgress(0);
    }
  }, [isPlaying, isExporting, activeSceneIndex]);

  // Animation Timer Effect
  useEffect(() => {
    if (!isPlaying || isExporting) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        const currentDuration = scenes[previewSceneIndex]?.duration || 3;
        const increment = (100 / (currentDuration * 1000)) * 100;
        return Math.min(prev + increment, 100);
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isPlaying, previewSceneIndex, scenes, isExporting]);

  // Scene Switching Effect
  useEffect(() => {
    if (isPlaying && progress >= 100) {
      const nextIndex = (previewSceneIndex + 1) % scenes.length;
      setPreviewSceneIndex(nextIndex);
      setProgress(0);
    }
  }, [isPlaying, progress, previewSceneIndex, scenes.length]);

  const updateScene = (field, value) => {
    const updatedScenes = [...scenes];
    updatedScenes[activeSceneIndex] = { ...updatedScenes[activeSceneIndex], [field]: value };
    setScenes(updatedScenes);
  };

  const addScene = () => {
    const newScene = {
      id: Date.now(),
      title: "New Scene",
      description: "Enter your description here.",
      bgColor: "#ffffff",
      textColor: "#000000",
      bgImage: null,
      logo: null,
      duration: 3,
      titleSize: 40,
      descSize: 18,
      fontFamily: 'ui-sans-serif, system-ui, sans-serif',
      transition: 'fade'
    };
    setScenes([...scenes, newScene]);
    setActiveSceneIndex(scenes.length);
    setIsPlaying(false);
  };

  const deleteScene = (index) => {
    if (scenes.length <= 1) return;
    const newScenes = scenes.filter((_, i) => i !== index);
    setScenes(newScenes);
    setActiveSceneIndex(Math.max(0, index - 1));
    setIsPlaying(false);
  };

  const handleExport = async () => {
    if (isExporting) return;
    
    try {
      // Reset state before export and ensure it's captured by isExporting logic
      setIsPlaying(false);
      setPreviewSceneIndex(0);
      setProgress(0);
      setIsExporting(true);
      setExportProgress(0);
      setExportMessage('Preparing scenes...');
      
      // Wait for engine to start AND for any initial transitions to settle
      const ffmpeg = ffmpegRef.current;
      const fps = 25; 
      let frameCount = 0;
      
      // Longer wait to ensure first scene is rendered cleanly without previous state
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Iterate through scenes
      for (let sIdx = 0; sIdx < scenes.length; sIdx++) {
        setPreviewSceneIndex(sIdx);
        // Small delay to let AnimatePresence start the entry transition
        await new Promise(resolve => setTimeout(resolve, 100));
        
        const sceneDuration = scenes[sIdx].duration || 3;
        const totalFramesInScene = sceneDuration * fps;
        
        for (let f = 0; f < totalFramesInScene; f++) {
          const frameProgress = (f / totalFramesInScene) * 100;
          setProgress(frameProgress);
          setExportProgress(Math.round(((frameCount) / (scenes.reduce((acc, s) => acc + (s.duration || 3), 0) * fps)) * 100));
          setExportMessage(`Capturing Scene ${sIdx + 1}: Frame ${f + 1}/${totalFramesInScene}`);
          
          // Wait for a tick to ensure the DOM is rendered with new progress
          await new Promise(resolve => setTimeout(resolve, 30));
          
          if (previewRef.current) {
            const dataUrl = await toPng(previewRef.current, { cacheBust: true, pixelRatio: 1.5 });
            const data = await fetchFile(dataUrl);
            await ffmpeg.writeFile(`frame_${String(frameCount).padStart(5, '0')}.png`, data);
            frameCount++;
          }
        }
      }
      
      setExportMessage('Stitching video frames... (this may take a moment)');
      setExportProgress(95);
      
      // FFmpeg command to combine PNGs into MP4 with broader compatibility
      await ffmpeg.exec([
        '-framerate', String(fps),
        '-i', 'frame_%05d.png',
        '-c:v', 'libx264',
        '-preset', 'ultrafast',
        '-crf', '22',
        '-pix_fmt', 'yuv420p',
        '-movflags', '+faststart',
        'output.mp4'
      ]);
      
      const fileData = await ffmpeg.readFile('output.mp4');
      const data = new Uint8Array(fileData);
      const blob = new Blob([data], { type: 'video/mp4' });
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `adsmotion_video_${Date.now()}.mp4`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      setExportMessage('Export complete!');
      setTimeout(() => {
        setIsExporting(false);
        setExportProgress(0);
        setExportMessage('');
      }, 2000);
      
    } catch (error) {
      console.error('Export failed:', error);
      setExportMessage('Export failed. Check console for details.');
      setTimeout(() => setIsExporting(false), 3000);
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden">
      {isExporting && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-xl flex flex-col items-center justify-center text-white">
          <div className="w-full max-w-md p-8 bg-slate-900 rounded-[32px] border border-white/10 shadow-2xl text-center">
            <div className="relative w-32 h-32 mx-auto mb-8">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-800" />
                <circle cx="64" cy="64" r="60" stroke="#0066FF" strokeWidth="8" fill="transparent" strokeDasharray={377} strokeDashoffset={377 - (377 * exportProgress) / 100} className="transition-all duration-300" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-black text-2xl">{exportProgress}%</div>
            </div>
            <h3 className="text-xl font-bold mb-2">Video Hazırlanıyor</h3>
            <p className="text-slate-400 text-sm font-medium">{exportMessage}</p>
          </div>
        </div>
      )}

      <Sidebar 
        scenes={scenes}
        activeSceneIndex={activeSceneIndex}
        setActiveSceneIndex={setActiveSceneIndex}
        addScene={addScene}
        deleteScene={deleteScene}
        setIsPlaying={setIsPlaying}
      />

      <main className="flex-1 flex flex-col overflow-hidden">
        <Header 
          format={format}
          setFormat={setFormat}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          activeSceneIndex={activeSceneIndex}
          onExport={handleExport}
        />

        <div className="flex-1 flex overflow-hidden">
          <SceneEditor 
            activeScene={activeScene}
            updateScene={updateScene}
            activeSceneIndex={activeSceneIndex}
            globalLogo={globalLogo}
            setGlobalLogo={setGlobalLogo}
          />

          <VideoPreview 
            ref={previewRef}
            scenes={scenes}
            previewSceneIndex={previewSceneIndex}
            isPlaying={isPlaying}
            progress={progress}
            format={format}
            activeSceneIndex={activeSceneIndex}
            setActiveSceneIndex={setActiveSceneIndex}
            setIsPlaying={setIsPlaying}
            isExporting={isExporting}
            globalLogo={globalLogo}
          />
        </div>
      </main>
    </div>
  );
};

export default App;

import React from 'react';
import { Download, Maximize2 } from 'lucide-react';

interface ResultDisplayProps {
  imageUrl: string | null;
  isLoading: boolean;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ imageUrl, isLoading }) => {
  const handleDownload = () => {
    if (imageUrl) {
      const link = document.createElement('a');
      link.href = imageUrl;
      link.download = `magic-lens-edit-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  if (isLoading) {
    return (
      <div className="h-80 md:h-full min-h-[400px] bg-slate-800/30 rounded-2xl border border-slate-700 flex flex-col items-center justify-center animate-pulse">
        <div className="relative w-20 h-20">
            <div className="absolute inset-0 border-t-4 border-indigo-500 border-solid rounded-full animate-spin"></div>
        </div>
        <p className="text-indigo-300 mt-6 font-medium animate-pulse">Generating magic...</p>
        <p className="text-slate-500 text-sm mt-2">This might take a few seconds</p>
      </div>
    );
  }

  if (!imageUrl) {
    return (
      <div className="h-80 md:h-full min-h-[400px] bg-slate-800/30 rounded-2xl border border-dashed border-slate-700 flex flex-col items-center justify-center text-slate-500">
        <Maximize2 className="w-12 h-12 mb-4 opacity-20" />
        <p>Edited image will appear here</p>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[400px] bg-slate-900 rounded-2xl border border-indigo-500/30 overflow-hidden flex items-center justify-center shadow-2xl shadow-black/50">
       <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
       
       <img 
        src={imageUrl} 
        alt="Edited Result" 
        className="max-h-full max-w-full object-contain relative z-10"
      />
      
      <div className="absolute top-4 left-4 bg-indigo-600/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-white border border-indigo-400/30 z-20">
        Generated Result
      </div>

      <div className="absolute bottom-6 right-6 z-20">
        <button 
          onClick={handleDownload}
          className="bg-white hover:bg-slate-100 text-slate-900 px-6 py-3 rounded-xl font-semibold shadow-xl flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95"
        >
          <Download size={20} />
          Download
        </button>
      </div>
    </div>
  );
};
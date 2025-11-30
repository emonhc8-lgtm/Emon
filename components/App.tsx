import React, { useState } from 'react';
import { Wand2, AlertCircle, Sparkles, Eraser, Palette, Ghost } from 'lucide-react';
import { ImageUpload } from './components/ImageUpload';
import { ResultDisplay } from './components/ResultDisplay';
import { Button } from './components/Button';
import { generateEditedImage } from './services/geminiService';
import { AppStatus, ImageState } from './types';

const SUGGESTIONS = [
  { text: "Remove the background", icon: <Eraser size={14} /> },
  { text: "Add a cyberpunk neon filter", icon: <Palette size={14} /> },
  { text: "Turn it into a pencil sketch", icon: <Wand2 size={14} /> },
  { text: "Make it look like a vintage photo", icon: <Ghost size={14} /> },
  { text: "Remove the object in red", icon: <Eraser size={14} /> },
];

function App() {
  const [imageState, setImageState] = useState<ImageState>({
    file: null,
    previewUrl: null,
    base64Data: null,
    mimeType: null,
  });
  
  const [prompt, setPrompt] = useState('');
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (newState: ImageState) => {
    setImageState(newState);
    setResultImage(null);
    setStatus(AppStatus.IDLE);
    setError(null);
  };

  const handleGenerate = async () => {
    if (!imageState.base64Data || !imageState.mimeType) return;
    if (!prompt.trim()) {
      setError("Please describe how you want to edit the image.");
      return;
    }

    setStatus(AppStatus.PROCESSING);
    setError(null);

    try {
      const result = await generateEditedImage(
        imageState.base64Data,
        imageState.mimeType,
        prompt
      );
      setResultImage(result);
      setStatus(AppStatus.SUCCESS);
    } catch (e: any) {
      console.error(e);
      setStatus(AppStatus.ERROR);
      setError(e.message || "Failed to generate image. Please try again.");
    }
  };

  const handleSuggestionClick = (text: string) => {
    setPrompt(text);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-indigo-500/30">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              Magic Lens
            </h1>
          </div>
          <div className="text-xs font-medium px-3 py-1 bg-slate-800 rounded-full text-slate-400 border border-slate-700">
            Powered by Gemini 2.5
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Main Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[calc(100vh-140px)] min-h-[800px]">
          
          {/* Left Column: Input */}
          <div className="flex flex-col gap-6 h-full">
            
            {/* Image Uploader */}
            <div className="flex-1 min-h-0 bg-slate-900/50 rounded-2xl p-1">
              <ImageUpload 
                onImageSelected={handleImageSelect} 
                currentImage={imageState.previewUrl} 
              />
            </div>

            {/* Controls */}
            <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl">
              <label className="block text-sm font-medium text-slate-300 mb-2">
                How should we change this image?
              </label>
              
              <div className="relative">
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="E.g., 'Remove the text in the red circle', 'Add a sunset background'..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none h-28 transition-all"
                />
                <div className="absolute bottom-3 right-3">
                   <Wand2 className="text-indigo-500 opacity-50" size={18} />
                </div>
              </div>

              {/* Suggestions */}
              <div className="mt-4 flex flex-wrap gap-2">
                {SUGGESTIONS.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => handleSuggestionClick(s.text)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-xs font-medium text-slate-300 transition-colors"
                  >
                    {s.icon}
                    {s.text}
                  </button>
                ))}
              </div>

              {/* Error Message */}
              {error && (
                <div className="mt-4 p-3 bg-red-900/20 border border-red-500/20 rounded-lg flex items-start gap-3 text-red-400 text-sm">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p>{error}</p>
                </div>
              )}

              {/* Action Button */}
              <div className="mt-6">
                <Button 
                  onClick={handleGenerate} 
                  isLoading={status === AppStatus.PROCESSING}
                  disabled={!imageState.file || !prompt}
                  className="w-full"
                >
                  {status === AppStatus.PROCESSING ? 'Processing Image...' : 'Generate Edit'}
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column: Result */}
          <div className="h-full min-h-0">
             <ResultDisplay 
                imageUrl={resultImage} 
                isLoading={status === AppStatus.PROCESSING} 
             />
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;
import React, { useRef } from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';
import { ImageState } from '../types';
import { createFilePreview, fileToBase64 } from '../utils';

interface ImageUploadProps {
  onImageSelected: (state: ImageState) => void;
  currentImage: string | null;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({ onImageSelected, currentImage }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please upload a valid image file');
        return;
      }

      try {
        const base64 = await fileToBase64(file);
        const preview = createFilePreview(file);
        onImageSelected({
          file,
          previewUrl: preview,
          base64Data: base64,
          mimeType: file.type,
        });
      } catch (error) {
        console.error("Error processing file:", error);
      }
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
      
      {!currentImage ? (
        <div 
          onClick={triggerUpload}
          className="border-2 border-dashed border-slate-700 hover:border-indigo-500 rounded-2xl p-12 flex flex-col items-center justify-center cursor-pointer transition-colors bg-slate-800/50 hover:bg-slate-800 group h-80"
        >
          <div className="bg-slate-700 group-hover:bg-indigo-500/20 p-4 rounded-full mb-4 transition-colors">
            <Upload className="w-8 h-8 text-slate-400 group-hover:text-indigo-400" />
          </div>
          <p className="text-slate-200 font-medium text-lg">Click to upload an image</p>
          <p className="text-slate-500 text-sm mt-2">Supports JPG, PNG, WEBP</p>
        </div>
      ) : (
        <div className="relative group rounded-2xl overflow-hidden border border-slate-700 bg-slate-800 h-full max-h-[500px] flex items-center justify-center">
          <img 
            src={currentImage} 
            alt="Original" 
            className="max-h-full max-w-full object-contain"
          />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
             <button 
                onClick={triggerUpload}
                className="bg-white text-slate-900 px-6 py-2 rounded-full font-medium flex items-center gap-2 hover:bg-slate-100 transition-colors"
             >
               <ImageIcon size={18} />
               Change Image
             </button>
          </div>
          <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-white border border-white/10">
            Original
          </div>
        </div>
      )}
    </div>
  );
};
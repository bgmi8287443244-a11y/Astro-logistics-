
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';

const ImageAnalysis: React.FC<{ type: 'palm' | 'face' }> = ({ type }) => {
  const [image, setImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const runAnalysis = async () => {
    if (!image) return;
    setLoading(true);
    try {
      const base64 = image.split(',')[1];
      const result = await geminiService.analyzeImage(base64, type);
      setAnalysis(result || 'Unable to analyze image.');
    } catch (error) {
      setAnalysis('Error during analysis. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-serif font-bold text-yellow-100 mb-4 capitalize">{type} Reading</h2>
        <p className="text-indigo-300">Unlock the secrets hidden in your {type === 'palm' ? 'hand' : 'face'} using advanced cosmic intelligence.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div className="bg-indigo-950/30 p-8 rounded-3xl border border-indigo-800/50 text-center">
          {image ? (
            <div className="relative group">
              <img src={image} alt="Upload" className="w-full aspect-square object-cover rounded-2xl border-2 border-indigo-700" />
              <button 
                onClick={() => setImage(null)}
                className="absolute top-2 right-2 bg-red-500/80 p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
              >
                ✕
              </button>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center aspect-square border-2 border-dashed border-indigo-700/50 rounded-2xl cursor-pointer hover:bg-indigo-900/20 transition-all">
              <span className="text-6xl mb-4">📸</span>
              <span className="text-indigo-200 font-medium">Upload your {type} photo</span>
              <span className="text-indigo-400 text-xs mt-2 px-6">Clear, well-lit photos work best for accurate analysis</span>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          )}

          <button
            onClick={runAnalysis}
            disabled={!image || loading}
            className="w-full mt-6 bg-yellow-500 hover:bg-yellow-400 disabled:bg-indigo-800 text-indigo-950 font-bold py-3 rounded-xl shadow-lg transition-all active:scale-[0.98]"
          >
            {loading ? 'Consulting the Stars...' : `Analyze ${type === 'palm' ? 'Palm' : 'Face'}`}
          </button>
        </div>

        <div className="bg-indigo-950/30 p-8 rounded-3xl border border-indigo-800/50 min-h-[400px] relative">
          <h3 className="text-indigo-200 font-serif font-bold text-xl mb-4 border-b border-indigo-800 pb-2">Destiny Analysis</h3>
          {loading ? (
            <div className="space-y-4">
              <div className="h-4 bg-indigo-900/50 rounded animate-pulse w-3/4"></div>
              <div className="h-4 bg-indigo-900/50 rounded animate-pulse w-full"></div>
              <div className="h-4 bg-indigo-900/50 rounded animate-pulse w-5/6"></div>
              <div className="h-4 bg-indigo-900/50 rounded animate-pulse w-2/3"></div>
            </div>
          ) : analysis ? (
            <div className="prose prose-invert prose-yellow text-indigo-100 whitespace-pre-wrap leading-relaxed">
              {analysis}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-indigo-500 italic opacity-50">
              <span className="text-4xl mb-2">✨</span>
              <p>Your analysis will appear here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageAnalysis;

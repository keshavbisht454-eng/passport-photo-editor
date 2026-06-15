import React, { useState } from 'react';
import { Sparkles, Loader2, ArrowRight, AlertCircle } from 'lucide-react';

const LOADING_STATUSES = [
  'Uploading colorized passport photo...',
  'Analyzing details & resolution...',
  'Running Picsart Ultra Enhance...',
  'Sharpening facial features & eyes...',
  'Reducing image noise & compression...',
  'Finalizing upscaled master copy...'
];

export default function EnhanceStep({ 
  compositeImage, 
  isSimulation,
  backendUrl,
  onEnhanced, 
  onBack 
}) {
  const [loading, setLoading] = useState(false);
  const [loadingTextIndex, setLoadingTextIndex] = useState(0);
  const [error, setError] = useState(null);

  // Convert base64 to Blob helper
  const base64ToBlob = (base64, mimeType = 'image/png') => {
    const byteString = atob(base64.split(',')[1]);
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i);
    }
    return new Blob([ab], { type: mimeType });
  };

  const handleEnhance = async () => {
    setLoading(true);
    setError(null);

    const interval = setInterval(() => {
      setLoadingTextIndex((prev) => (prev + 1) % LOADING_STATUSES.length);
    }, 3500);

    try {
      const blob = base64ToBlob(compositeImage, 'image/png');
      const formData = new FormData();
      formData.append('image', blob, 'composite.png');

      const headers = {};
      if (isSimulation) {
        headers['x-simulation-mode'] = 'true';
      }

      const response = await fetch(`${backendUrl}/api/enhance`, {
        method: 'POST',
        headers,
        body: formData
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || `Server responded with ${response.statusText}`);
      }

      const resultBlob = await response.blob();
      const reader = new FileReader();
      reader.onloadend = () => {
        onEnhanced(reader.result);
      };
      reader.readAsDataURL(resultBlob);

    } catch (err) {
      console.error('[Photo Enhancement Error]:', err);
      setError(err.message || 'Photo enhancement failed. Please check your connection and try again.');
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  };

  const handleSkip = () => {
    // If skipped, we pass the original composite image as the enhanced image
    onEnhanced(compositeImage);
  };

  if (loading) {
    return (
      <div className="w-full max-w-xl mx-auto text-center py-20 step-enter">
        <div className="relative inline-flex items-center justify-center mb-8">
          <div className="w-24 h-24 border-4 border-studio-500/10 rounded-full border-t-studio-500 animate-spin" />
          <Loader2 className="w-10 h-10 text-studio-400 absolute animate-pulse-slow" />
        </div>
        <h3 className="text-xl font-bold text-slate-100 mb-2">Enhancing Photo Quality</h3>
        <p className="text-studio-400 text-sm font-semibold tracking-wide h-6 animate-pulse">
          {LOADING_STATUSES[loadingTextIndex]}
        </p>
        <p className="text-slate-500 text-xs mt-6 max-w-md mx-auto">
          Picsart Ultra Enhance API is upscaling and sharpening the portrait. This improves print detail.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto step-enter grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      {/* Left Column: Image Preview */}
      <div className="flex flex-col items-center justify-center p-6 bg-slate-950 border border-slate-800 rounded-3xl min-h-[400px] shadow-inner studio-grid-pattern">
        <div className="relative border border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-w-[240px] aspect-[7/9]">
          <img 
            src={compositeImage} 
            alt="Colorized composite" 
            className="w-full h-full object-cover select-none"
          />
        </div>
        <span className="text-slate-500 text-[10px] mt-4 uppercase tracking-wider font-semibold">
          Original Cropped Image
        </span>
      </div>

      {/* Right Column: Actions & Description */}
      <div className="glass-card p-8 flex flex-col gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-studio-500/10 border border-studio-500/20 text-studio-400 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Picsart AI Engine
          </div>
          <h2 className="text-2xl font-bold text-slate-100 tracking-tight">AI Photo Enhancement</h2>
          <p className="text-slate-400 text-sm mt-3 leading-relaxed">
            Upscale the cropped passport photo and enhance facial features. Picsart's Ultra Enhance API sharpens the eyes, improves hair definition, balances skin tones, and eliminates pixelation.
          </p>
        </div>

        {error && (
          <div className="flex items-center gap-3 bg-red-950/30 border border-red-900/50 text-red-400 p-4 rounded-xl text-xs">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-col gap-3 mt-4">
          <button
            onClick={handleEnhance}
            className="w-full px-6 py-4 rounded-xl bg-gradient-to-r from-studio-500 to-sky-400 text-white font-bold text-sm shadow-xl shadow-studio-500/25 hover:shadow-studio-500/35 hover:opacity-95 flex items-center justify-center gap-2.5 transition-all hover:scale-[1.02]"
          >
            Enhance Photo Quality <Sparkles className="w-4 h-4 fill-white/20" />
          </button>

          <button
            onClick={handleSkip}
            className="w-full px-6 py-3.5 rounded-xl border border-slate-800 bg-slate-950 hover:bg-slate-900 text-slate-300 hover:text-slate-200 font-semibold text-sm flex items-center justify-center gap-2 transition-all"
          >
            Skip & Keep Original Size <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex justify-between border-t border-slate-800 pt-6">
          <button
            onClick={onBack}
            className="text-xs text-slate-500 hover:text-slate-300 font-semibold transition-colors"
          >
            Change Background Color
          </button>
          <span className="text-[10px] text-slate-600 font-mono">
            {isSimulation ? 'Mode: Simulated API' : 'Mode: Live API'}
          </span>
        </div>
      </div>
    </div>
  );
}

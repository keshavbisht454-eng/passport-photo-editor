import React, { useState, useEffect, useRef } from 'react';
import { Palette, Sparkles, Loader2, RefreshCw, AlertCircle } from 'lucide-react';

const COLORS = [
  { name: 'White', hex: '#FFFFFF', text: 'text-slate-800 border-slate-300' },
  { name: 'Blue', hex: '#0F52BA', text: 'text-white border-transparent' }, // Royal passport blue
  { name: 'Red', hex: '#D22B2B', text: 'text-white border-transparent' },  // Official red
  { name: 'Light Gray', hex: '#E5E7EB', text: 'text-slate-700 border-slate-300' } // Light gray
];

const LOADING_STATUSES = [
  'Uploading cropped portrait...',
  'Analyzing image boundaries...',
  'Running Picsart Background Removal...',
  'Isolating human subject profile...',
  'Applying edge anti-aliasing...',
  'Extracting transparent PNG cutout...'
];

export default function BackgroundStep({ 
  croppedImage, 
  cutoutImage, 
  setCutoutImage, 
  isSimulation,
  backendUrl,
  onNext, 
  onBack 
}) {
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [loading, setLoading] = useState(false);
  const [loadingTextIndex, setLoadingTextIndex] = useState(0);
  const [error, setError] = useState(null);
  const [compositePreview, setCompositePreview] = useState(null);
  
  const canvasRef = useRef(null);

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

  // Trigger background removal on mount
  useEffect(() => {
    if (cutoutImage) return; // Already loaded from a previous click

    const removeBg = async () => {
      setLoading(true);
      setError(null);
      
      const interval = setInterval(() => {
        setLoadingTextIndex((prev) => (prev + 1) % LOADING_STATUSES.length);
      }, 3500);

      try {
        const blob = base64ToBlob(croppedImage, 'image/png');
        const formData = new FormData();
        formData.append('image', blob, 'cropped.png');

        const headers = {};
        if (isSimulation) {
          headers['x-simulation-mode'] = 'true';
        }

        const response = await fetch(`${backendUrl}/api/remove-bg`, {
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
          setCutoutImage(reader.result);
        };
        reader.readAsDataURL(resultBlob);

      } catch (err) {
        console.error('[Background Removal Error]:', err);
        setError(err.message || 'Background removal failed. Please check your connection and backend server.');
      } finally {
        clearInterval(interval);
        setLoading(false);
      }
    };

    removeBg();
  }, [croppedImage, cutoutImage, isSimulation, backendUrl, setCutoutImage]);

  // Recalculate composite canvas preview whenever cutout or color changes
  useEffect(() => {
    if (!cutoutImage) return;

    const img = new Image();
    img.src = cutoutImage;
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = img.width;
      canvas.height = img.height;

      // Draw background solid color
      ctx.fillStyle = selectedColor.hex;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw cutout transparent PNG on top
      ctx.drawImage(img, 0, 0);

      // Save composite preview
      setCompositePreview(canvas.toDataURL('image/png'));
    };
  }, [cutoutImage, selectedColor]);

  const handleNext = () => {
    if (compositePreview) {
      onNext(compositePreview);
    }
  };

  if (loading) {
    return (
      <div className="w-full max-w-xl mx-auto text-center py-20 step-enter">
        <div className="relative inline-flex items-center justify-center mb-8">
          <div className="w-24 h-24 border-4 border-studio-500/10 rounded-full border-t-studio-500 animate-spin" />
          <Loader2 className="w-10 h-10 text-studio-400 absolute animate-pulse-slow" />
        </div>
        <h3 className="text-xl font-bold text-slate-100 mb-2">Processing Background Removal</h3>
        <p className="text-studio-400 text-sm font-semibold tracking-wide h-6 animate-pulse">
          {LOADING_STATUSES[loadingTextIndex]}
        </p>
        <p className="text-slate-500 text-xs mt-6 max-w-md mx-auto">
          Picsart AI is removing the background. Cutout outputs will be processed inside the local Express backend proxy.
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full max-w-lg mx-auto text-center py-16 step-enter glass-card border-red-900/30">
        <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-5" />
        <h3 className="text-xl font-bold text-slate-100 mb-2">Background Removal Failed</h3>
        <p className="text-slate-400 text-sm mb-6 leading-relaxed">
          {error}
        </p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={onBack}
            className="px-5 py-2.5 rounded-xl border border-slate-800 text-slate-400 hover:text-slate-200 text-sm font-semibold transition-colors"
          >
            Go Back
          </button>
          <button
            onClick={() => {
              setCutoutImage(null);
            }}
            className="px-5 py-2.5 rounded-xl bg-studio-500 hover:bg-studio-600 text-white text-sm font-semibold flex items-center gap-2 shadow-lg shadow-studio-500/20 transition-all hover:scale-[1.02]"
          >
            <RefreshCw className="w-4 h-4" /> Retry Processing
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto step-enter grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left panel: Controls */}
      <div className="lg:col-span-4 flex flex-col gap-6 glass-card p-6">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Studio Background Color</h2>
          <p className="text-xs text-slate-400 mt-1">Select the background color standard for your passport photo</p>
        </div>

        {/* Color picker grid */}
        <div className="flex flex-col gap-3">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Available Background Colors
          </label>
          <div className="grid grid-cols-2 gap-3">
            {COLORS.map((color) => {
              const isActive = selectedColor.name === color.name;
              return (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-2xl border text-sm cursor-pointer transition-all duration-200 ${
                    isActive 
                      ? 'border-studio-500 bg-studio-500/5 ring-2 ring-studio-500/30' 
                      : 'border-slate-800 bg-slate-950/20 hover:border-slate-700'
                  }`}
                >
                  <div 
                    className="w-10 h-10 rounded-full border border-slate-700/50 shadow-inner flex items-center justify-center transition-transform hover:scale-105" 
                    style={{ backgroundColor: color.hex }}
                  />
                  <span className={`text-xs font-semibold ${isActive ? 'text-studio-400' : 'text-slate-400'}`}>
                    {color.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 mt-2 flex flex-col gap-3">
          <button
            onClick={handleNext}
            disabled={!compositePreview}
            className="w-full px-5 py-3.5 rounded-xl bg-gradient-to-r from-studio-500 to-sky-400 text-white font-semibold text-sm shadow-lg shadow-studio-500/20 hover:opacity-95 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] disabled:opacity-50 disabled:pointer-events-none"
          >
            Apply Background <Palette className="w-4 h-4" />
          </button>
          
          <button
            onClick={onBack}
            className="w-full px-5 py-2.5 rounded-xl border border-slate-800 bg-slate-950 text-slate-400 hover:text-slate-200 text-xs font-semibold transition-colors"
          >
            Go back to crop
          </button>
        </div>
      </div>

      {/* Right panel: Live composite canvas preview */}
      <div className="lg:col-span-8 flex flex-col items-center justify-center bg-slate-950 border border-slate-800 rounded-3xl p-6 min-h-[500px] relative overflow-hidden studio-grid-pattern shadow-inner">
        {/* Hidden composite canvas */}
        <canvas ref={canvasRef} className="hidden" />

        {compositePreview ? (
          <div className="relative border border-slate-800/80 rounded-2xl shadow-2xl overflow-hidden max-w-[280px] max-h-[360px] aspect-[7/9]">
            <img 
              src={compositePreview} 
              alt="Composite preview" 
              className="w-full h-full object-cover select-none"
            />
            
            {/* Glossy lighting details for visual interest */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 pointer-events-none" />
          </div>
        ) : (
          <div className="flex flex-col items-center text-slate-600">
            <Loader2 className="w-8 h-8 animate-spin text-slate-700 mb-2" />
            <span className="text-xs">Preparing preview image...</span>
          </div>
        )}

        <div className="mt-6 flex items-center gap-2 text-[10px] text-slate-500">
          <Sparkles className="w-3.5 h-3.5 text-studio-400" />
          <span>Real-time compositing. Cutout drawn over {selectedColor.name} background.</span>
        </div>
      </div>
    </div>
  );
}

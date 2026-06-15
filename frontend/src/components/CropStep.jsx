import React, { useState, useRef, useEffect } from 'react';
import ReactCrop, { centerCrop, makeAspectCrop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';
import { Sparkles, Maximize, RotateCcw, AlertTriangle } from 'lucide-react';

// Help helper for center crop initialization
function centerAspectCrop(mediaWidth, mediaHeight, aspect) {
  return centerCrop(
    makeAspectCrop(
      {
        unit: '%',
        width: 85,
      },
      aspect,
      mediaWidth,
      mediaHeight
    ),
    mediaWidth,
    mediaHeight
  );
}

const PRESETS = [
  { label: '35x45 mm (Standard Passport 7:9)', aspect: 7 / 9, value: 'standard' },
  { label: '2x2 inches (US Visa / India 1:1)', aspect: 1, value: 'us' },
  { label: 'Free Aspect Ratio', aspect: null, value: 'free' }
];

export default function CropStep({ imageSrc, onCropped, onBack }) {
  const [preset, setPreset] = useState('standard');
  const [aspect, setAspect] = useState(7 / 9);
  const [crop, setCrop] = useState();
  const [completedCrop, setCompletedCrop] = useState(null);
  const [rotation, setRotation] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [showGuidelines, setShowGuidelines] = useState(true);
  
  const imgRef = useRef(null);

  useEffect(() => {
    // If preset changes, recalculate aspect and update crop
    const selectedPreset = PRESETS.find(p => p.value === preset);
    const newAspect = selectedPreset ? selectedPreset.aspect : null;
    setAspect(newAspect);

    if (imgRef.current) {
      const { width, height } = imgRef.current;
      if (newAspect) {
        setCrop(centerAspectCrop(width, height, newAspect));
      } else {
        setCrop({
          unit: '%',
          x: 10,
          y: 10,
          width: 80,
          height: 80
        });
      }
    }
  }, [preset]);

  const onImageLoad = (e) => {
    const { width, height } = e.currentTarget;
    if (aspect) {
      setCrop(centerAspectCrop(width, height, aspect));
    } else {
      setCrop({
        unit: '%',
        x: 10,
        y: 10,
        width: 80,
        height: 80
      });
    }
  };

  const handlePresetChange = (e) => {
    setPreset(e.target.value);
  };

  const handleCropComplete = (c) => {
    setCompletedCrop(c);
  };

  const executeCrop = () => {
    if (!imgRef.current || !completedCrop) return;

    const image = imgRef.current;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      alert('Could not initialize canvas context.');
      return;
    }

    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;
    
    // Set crop dimensions based on original image dimensions
    const cropWidth = completedCrop.width * scaleX;
    const cropHeight = completedCrop.height * scaleY;
    
    canvas.width = cropWidth;
    canvas.height = cropHeight;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Apply rotation on canvas if any
    if (rotation !== 0) {
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.translate(-canvas.width / 2, -canvas.height / 2);
    }

    ctx.drawImage(
      image,
      completedCrop.x * scaleX,
      completedCrop.y * scaleY,
      completedCrop.width * scaleX,
      completedCrop.height * scaleY,
      0,
      0,
      cropWidth,
      cropHeight
    );

    const croppedDataUrl = canvas.toDataURL('image/png');
    onCropped(croppedDataUrl);
  };

  return (
    <div className="w-full max-w-5xl mx-auto step-enter grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left panel: Controls */}
      <div className="lg:col-span-4 flex flex-col gap-6 glass-card p-6">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Crop to Passport Size</h2>
          <p className="text-xs text-slate-400 mt-1">Adjust and center the face inside the crop area</p>
        </div>

        {/* Aspect Ratio Presets */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
            Passport Size presets
          </label>
          <div className="flex flex-col gap-2.5">
            {PRESETS.map((p) => (
              <label 
                key={p.value} 
                className={`flex items-center gap-3 p-3.5 rounded-xl border text-sm cursor-pointer transition-all duration-200 ${
                  preset === p.value 
                    ? 'border-studio-500 bg-studio-500/5 text-studio-200 font-semibold' 
                    : 'border-slate-800 hover:border-slate-700 bg-slate-950/20 text-slate-400'
                }`}
              >
                <input
                  type="radio"
                  name="preset"
                  value={p.value}
                  checked={preset === p.value}
                  onChange={handlePresetChange}
                  className="accent-studio-500 w-4 h-4"
                />
                <span>{p.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Rotation Slider */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-xs font-semibold text-slate-300">
            <span className="uppercase tracking-wider">Rotate Photo</span>
            <span className="text-slate-400">{rotation}°</span>
          </div>
          <input
            type="range"
            min="-180"
            max="180"
            value={rotation}
            onChange={(e) => setRotation(parseInt(e.target.value))}
            className="w-full accent-studio-500 bg-slate-800 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-0.5">
            <span>-180°</span>
            <button 
              onClick={() => setRotation(0)} 
              className="hover:text-studio-400 flex items-center gap-0.5"
            >
              <RotateCcw className="w-2.5 h-2.5" /> Reset
            </button>
            <span>180°</span>
          </div>
        </div>

        {/* Guideline Toggle */}
        <label className="flex items-center justify-between p-3.5 rounded-xl border border-slate-800 bg-slate-950/20 cursor-pointer hover:border-slate-700 transition-colors">
          <span className="text-sm text-slate-300">Show Face Guidelines</span>
          <input
            type="checkbox"
            checked={showGuidelines}
            onChange={(e) => setShowGuidelines(e.target.checked)}
            className="w-4 h-4 accent-studio-500 rounded border-slate-700"
          />
        </label>

        {/* Tip Section */}
        <div className="flex gap-2.5 p-3.5 rounded-xl bg-amber-950/10 border border-amber-900/30 text-xs text-amber-300">
          <AlertTriangle className="w-4 h-4 shrink-0 text-amber-500" />
          <p>
            Align the face in the center. Ideally, the eyes should sit on the upper horizontal line, and the chin should end near the lower curve.
          </p>
        </div>

        {/* Navigation Actions */}
        <div className="flex items-center gap-3 mt-4">
          <button
            onClick={onBack}
            className="flex-1 px-5 py-3 rounded-xl border border-slate-800 bg-slate-950 text-slate-400 hover:text-slate-200 hover:border-slate-700 font-semibold text-sm transition-all"
          >
            Start Over
          </button>
          <button
            onClick={executeCrop}
            className="flex-1 px-5 py-3 rounded-xl bg-gradient-to-r from-studio-500 to-sky-400 text-white font-semibold text-sm shadow-lg shadow-studio-500/20 hover:opacity-95 flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
          >
            Crop Photo <Sparkles className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Right panel: Live Editor Canvas */}
      <div className="lg:col-span-8 flex flex-col items-center justify-center bg-slate-950 border border-slate-800 rounded-3xl p-6 min-h-[500px] relative overflow-hidden studio-grid-pattern shadow-inner">
        <div className="relative max-w-full">
          <ReactCrop
            crop={crop}
            onChange={(c) => setCrop(c)}
            onComplete={handleCropComplete}
            aspect={aspect}
          >
            <img
              ref={imgRef}
              src={imageSrc}
              alt="Source portrait"
              onLoad={onImageLoad}
              style={{ 
                transform: `rotate(${rotation}deg) scale(${zoom})`,
                transition: 'transform 0.1s ease'
              }}
              className="max-h-[60vh] max-w-full object-contain"
            />
          </ReactCrop>

          {/* Positioning Guide Overlays */}
          {showGuidelines && aspect && (
            <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
              {/* Face Guide SVG overlay */}
              <svg className="w-full h-full absolute top-0 left-0" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Horizontal Guide Lines */}
                <line x1="0" y1="35" x2="100" y2="35" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="0.5" strokeDasharray="2 2" />
                <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(56, 189, 248, 0.2)" strokeWidth="0.5" strokeDasharray="2 2" />
                <line x1="0" y1="70" x2="100" y2="70" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="0.5" strokeDasharray="2 2" />
                
                {/* Vertical Center Line */}
                <line x1="50" y1="0" x2="50" y2="100" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="0.5" strokeDasharray="2 2" />

                {/* Head Oval */}
                <ellipse cx="50" cy="45" rx="20" ry="25" fill="none" stroke="rgba(56, 189, 248, 0.5)" strokeWidth="0.75" strokeDasharray="3 3" />
                {/* Shoulder Curve */}
                <path d="M 25 90 Q 50 70 75 90" fill="none" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="0.75" strokeDasharray="3 3" />
              </svg>
            </div>
          )}
        </div>
        
        {showGuidelines && (
          <div className="text-slate-500 text-[10px] mt-4 flex items-center gap-1.5">
            <Maximize className="w-3 h-3 text-studio-400" />
            <span>Guides overlay active. Align head within oval for passport standard.</span>
          </div>
        )}
      </div>
    </div>
  );
}

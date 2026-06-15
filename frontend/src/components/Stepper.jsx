import React from 'react';
import { Check, Upload, Crop, Palette, Sparkles, Download } from 'lucide-react';

const STEPS = [
  { label: 'Upload', icon: Upload },
  { label: 'Crop', icon: Crop },
  { label: 'Background', icon: Palette },
  { label: 'Enhance', icon: Sparkles },
  { label: 'Download', icon: Download },
];

export default function Stepper({ currentStep }) {
  return (
    <div className="w-full max-w-4xl mx-auto mb-10 px-4">
      <div className="flex items-center justify-between relative">
        {/* Connector Line */}
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-800 -translate-y-1/2 z-0 rounded" />
        
        {/* Completed Progress Line */}
        <div 
          className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-studio-500 to-sky-400 -translate-y-1/2 z-0 rounded transition-all duration-500 ease-in-out" 
          style={{ width: `${(currentStep / (STEPS.length - 1)) * 100}%` }}
        />

        {/* Steps */}
        {STEPS.map((step, idx) => {
          const Icon = step.icon;
          const isCompleted = currentStep > idx;
          const isActive = currentStep === idx;
          
          return (
            <div key={step.label} className="flex flex-col items-center z-10 relative">
              {/* Step Circle */}
              <div 
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isCompleted 
                    ? 'bg-gradient-to-br from-studio-500 to-sky-400 text-white shadow-lg shadow-studio-500/20' 
                    : isActive 
                      ? 'bg-slate-900 border-2 border-studio-400 text-studio-400 shadow-xl shadow-studio-500/10 ring-4 ring-studio-500/20 scale-110' 
                      : 'bg-slate-950 border-2 border-slate-800 text-slate-500'
                }`}
              >
                {isCompleted ? (
                  <Check className="w-5 h-5 stroke-[2.5]" />
                ) : (
                  <Icon className={`w-5 h-5 ${isActive ? 'animate-pulse' : ''}`} />
                )}
              </div>

              {/* Step Label */}
              <span 
                className={`mt-2.5 text-xs font-semibold tracking-wide transition-all duration-300 ${
                  isActive 
                    ? 'text-studio-400 font-bold' 
                    : isCompleted 
                      ? 'text-slate-300' 
                      : 'text-slate-500'
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

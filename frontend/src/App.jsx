import React, { useState, useEffect } from 'react';
import { Camera, AlertCircle, Info, Settings, ShieldCheck, ToggleLeft, ToggleRight } from 'lucide-react';
import Stepper from './components/Stepper';
import UploadStep from './components/UploadStep';
import CropStep from './components/CropStep';
import BackgroundStep from './components/BackgroundStep';
import EnhanceStep from './components/EnhanceStep';
import PreviewDownloadStep from './components/PreviewDownloadStep';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5001';

export default function App() {
  const [step, setStep] = useState(0);
  const [image, setImage] = useState(null);
  const [croppedImage, setCroppedImage] = useState(null);
  const [cutoutImage, setCutoutImage] = useState(null);
  const [compositeImage, setCompositeImage] = useState(null);
  const [enhancedImage, setEnhancedImage] = useState(null);

  // Simulation and configuration states
  const [isSimulation, setIsSimulation] = useState(true);
  const [backendStatus, setBackendStatus] = useState({ loading: true, mode: 'simulation' });

  // Connect to Express backend status endpoint on mount
  useEffect(() => {
    const checkStatus = async () => {
      try {
        const response = await fetch(`${BACKEND_URL}/api/status`);
        if (!response.ok) throw new Error('Backend offline');
        const data = await response.json();
        setBackendStatus({ loading: false, mode: data.mode });
        // Auto-configure to simulation mode if Picsart credentials aren't set
        setIsSimulation(data.mode === 'simulation');
      } catch (err) {
        console.warn('Backend is offline. Enabling client-side simulation default.');
        setBackendStatus({ loading: false, mode: 'simulation', offline: true });
        setIsSimulation(true);
      }
    };
    checkStatus();
  }, []);

  const handleImageUploaded = (imgDataUrl) => {
    setImage(imgDataUrl);
    setStep(1);
  };

  const handleCropped = (croppedDataUrl) => {
    setCroppedImage(croppedDataUrl);
    // Clear cutout image to force reprocessing if the crop changed
    setCutoutImage(null);
    setStep(2);
  };

  const handleBackgroundApplied = (compositeDataUrl) => {
    setCompositeImage(compositeDataUrl);
    setStep(3);
  };

  const handleEnhanced = (enhancedDataUrl) => {
    setEnhancedImage(enhancedDataUrl);
    setStep(4);
  };

  const handleReset = () => {
    setImage(null);
    setCroppedImage(null);
    setCutoutImage(null);
    setCompositeImage(null);
    setEnhancedImage(null);
    setStep(0);
  };

  const handleBackToCrop = () => {
    setStep(1);
  };

  const handleBackToBackground = () => {
    setStep(2);
  };

  const handleBackToEnhance = () => {
    setStep(3);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Header Bar */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-studio-500 to-sky-400 flex items-center justify-center shadow-lg shadow-studio-500/10">
              <Camera className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-100 leading-tight tracking-tight flex items-center gap-2">
                Keshav Bisht
              </h1>
              <p className="text-[10px] text-slate-500 font-semibold tracking-wider uppercase">
                Passport Photo Studio
              </p>
            </div>
          </div>

          {/* API Mode Selector & Controller */}
          <div className="flex items-center gap-3">
            {backendStatus.offline ? (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-950/30 border border-red-900/40 text-red-400 text-xs font-semibold">
                <AlertCircle className="w-3.5 h-3.5" /> Backend Server Offline
              </div>
            ) : (
              <div className="flex items-center gap-4 bg-slate-900/60 border border-slate-800 rounded-full px-4 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isSimulation ? 'bg-amber-400' : 'bg-green-400'}`}></span>
                    <span className={`relative inline-flex rounded-full h-2 w-2 ${isSimulation ? 'bg-amber-500' : 'bg-green-500'}`}></span>
                  </span>
                  <span className="text-xs font-semibold text-slate-300 select-none">
                    {isSimulation ? 'Simulation Mode' : 'Live Picsart API'}
                  </span>
                </div>

                {backendStatus.mode !== 'simulation' && (
                  <button
                    onClick={() => setIsSimulation(!isSimulation)}
                    className="text-slate-500 hover:text-studio-400 transition-colors flex items-center"
                    title={isSimulation ? 'Switch to Live API Mode' : 'Switch to Simulation Mode'}
                  >
                    {isSimulation ? (
                      <ToggleRight className="w-6 h-6 text-amber-500" />
                    ) : (
                      <ToggleLeft className="w-6 h-6 text-slate-400" />
                    )}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Info Warning Alert Banner for Simulation Mode */}
      {isSimulation && !backendStatus.offline && (
        <div className="bg-amber-950/20 border-b border-amber-900/30 py-2.5 px-6 animate-fade-in">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 text-xs text-amber-300">
            <span className="flex items-center gap-2">
              <Info className="w-4 h-4 text-amber-500 shrink-0" />
              <span>
                <strong>Running in Simulation Mode.</strong> Image operations are processed client-side/mocked instantly. Add a Picsart API Key to `.env` for real AI processing.
              </span>
            </span>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-10 flex flex-col justify-center">
        {/* Stepper Wizard Indicator */}
        <Stepper currentStep={step} />

        {/* Dynamic Wizard Steps */}
        <div className="w-full mt-2">
          {step === 0 && (
            <UploadStep onImageUploaded={handleImageUploaded} />
          )}

          {step === 1 && (
            <CropStep
              imageSrc={image}
              onCropped={handleCropped}
              onBack={handleReset}
            />
          )}

          {step === 2 && (
            <BackgroundStep
              croppedImage={croppedImage}
              cutoutImage={cutoutImage}
              setCutoutImage={setCutoutImage}
              isSimulation={isSimulation}
              backendUrl={BACKEND_URL}
              onNext={handleBackgroundApplied}
              onBack={handleBackToCrop}
            />
          )}

          {step === 3 && (
            <EnhanceStep
              compositeImage={compositeImage}
              isSimulation={isSimulation}
              backendUrl={BACKEND_URL}
              onEnhanced={handleEnhanced}
              onBack={handleBackToBackground}
            />
          )}

          {step === 4 && (
            <PreviewDownloadStep
              croppedImage={compositeImage}
              enhancedImage={enhancedImage}
              onReset={handleReset}
            />
          )}
        </div>
      </main>

      {/* Footer Details */}
      <footer className="border-t border-slate-900 py-6 bg-slate-950/60 text-center text-xs text-slate-500 mt-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1 text-slate-600">
            <ShieldCheck className="w-4 h-4" />
            <span>Secure local processing. Portrait files are kept in memory and never stored.</span>
          </div>
          <span>&copy; 2026 Made by Keshav Bisht</span>
        </div>
      </footer>
    </div>
  );
}

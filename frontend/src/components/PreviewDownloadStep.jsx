import React, { useState, useRef, useEffect } from 'react';
import { Download, RotateCcw, Image as ImageIcon, Check, Sparkles, Printer, Grid } from 'lucide-react';

export default function PreviewDownloadStep({ 
  croppedImage, 
  enhancedImage, 
  onReset 
}) {
  const [downloadFormat, setDownloadFormat] = useState('jpg'); // Default to JPG for printing
  const [activeTab, setActiveTab] = useState('single'); // 'single' (comparison) or 'sheet' (tiling)
  const [sheetCopies, setSheetCopies] = useState(5); // Default to 5 passport copies
  const [isCustom, setIsCustom] = useState(false);
  const [customValue, setCustomValue] = useState(8);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [generatingSheet, setGeneratingSheet] = useState(false);
  
  const containerRef = useRef(null);

  // Handle dragging mechanics for side-by-side comparison
  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    
    if (isDragging) {
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchend', handleMouseUp);
    }
    
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  // Handle final single image download
  const handleDownload = () => {
    setDownloading(true);

    const img = new Image();
    img.src = enhancedImage;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      canvas.width = img.width;
      canvas.height = img.height;

      // Draw the image
      ctx.drawImage(img, 0, 0);

      // Generate file export URL
      const mimeType = downloadFormat === 'png' ? 'image/png' : 'image/jpeg';
      const fileExt = downloadFormat === 'png' ? 'png' : 'jpg';
      const dataUrl = canvas.toDataURL(mimeType, 0.95);

      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `passport_photo_${Date.now()}.${fileExt}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      setDownloading(false);
    };
  };

  // Handle A4 sheet rendering and downloading
  const downloadTiledSheet = () => {
    setGeneratingSheet(true);

    const img = new Image();
    img.src = enhancedImage;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      // Standard A4 dimensions at 150 DPI: 1240 x 1754
      const a4Width = 1240;
      const a4Height = 1754;
      canvas.width = a4Width;
      canvas.height = a4Height;

      // Fill canvas background with white
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, a4Width, a4Height);

      // Passport photo size on sheet: fit 5 columns beautifully.
      const photoWidth = 210;
      const photoHeight = 270; // Maintain 7:9 aspect ratio
      const marginX = 20;
      const marginY = 20;

      // Always arrange in rows of exactly 5 photos per line
      const cols = 5;
      const rows = Math.ceil(sheetCopies / cols);

      // Center the grid horizontally, but align it to start 80px from the top (saving paper!)
      const totalGridWidth = cols * photoWidth + (cols - 1) * marginX;
      
      const startX = (a4Width - totalGridWidth) / 2;
      const startY = 80; // Fixed top margin of 80px

      for (let i = 0; i < sheetCopies; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const x = startX + col * (photoWidth + marginX);
        const y = startY + row * (photoHeight + marginY);

        ctx.drawImage(img, x, y, photoWidth, photoHeight);

        // Thin cutting border around photo
        ctx.strokeStyle = '#CBD5E1'; // slate-300
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, photoWidth, photoHeight);
      }

      // Generate file export URL
      const mimeType = downloadFormat === 'png' ? 'image/png' : 'image/jpeg';
      const fileExt = downloadFormat === 'png' ? 'png' : 'jpg';
      const dataUrl = canvas.toDataURL(mimeType, 0.95);

      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `passport_sheet_${sheetCopies}_copies_${Date.now()}.${fileExt}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      setGeneratingSheet(false);
    };
  };

  // Trigger browser A4 page printing
  const handlePrint = () => {
    const printArea = document.getElementById('print-area');
    if (!printArea) return;

    // Clear previous print contents
    printArea.innerHTML = '';

    const pageContainer = document.createElement('div');
    pageContainer.className = 'print-page-layout';
    
    // Always arrange in rows of exactly 5 photos per line
    const cols = 5;

    pageContainer.style.display = 'grid';
    pageContainer.style.gridTemplateColumns = 'repeat(5, 35mm)';
    pageContainer.style.gap = '5mm';
    pageContainer.style.justifyContent = 'center';
    pageContainer.style.alignContent = 'start';
    pageContainer.style.paddingTop = '10mm'; // Start from top of A4 page

    for (let i = 0; i < sheetCopies; i++) {
      const imgElement = document.createElement('img');
      imgElement.src = enhancedImage;
      imgElement.style.width = '35mm';
      imgElement.style.height = '45mm';
      imgElement.style.border = '0.1mm solid #94a3b8'; // thin slate border for cutting reference
      imgElement.style.objectFit = 'cover';
      pageContainer.appendChild(imgElement);
    }

    printArea.appendChild(pageContainer);
    window.print();
  };

  const wasEnhanced = croppedImage !== enhancedImage;

  return (
    <div className="w-full max-w-5xl mx-auto step-enter grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Panel: Final controls & download options */}
      <div className="lg:col-span-4 flex flex-col gap-6 glass-card p-6">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Export Passport Photo</h2>
          <p className="text-xs text-slate-400 mt-1">Select your print format and download the final picture</p>
        </div>

        {/* Tab Selector */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800/80">
          <button
            onClick={() => setActiveTab('single')}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'single'
                ? 'bg-studio-500 text-white shadow shadow-studio-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Single Photo
          </button>
          <button
            onClick={() => setActiveTab('sheet')}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'sheet'
                ? 'bg-studio-500 text-white shadow shadow-studio-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Print Sheet
          </button>
        </div>

        {activeTab === 'single' ? (
          /* SINGLE PHOTO MODE CONTROLS */
          <div className="flex flex-col gap-5 animate-fade-in">
            {/* Format Selector */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                File Format
              </label>
              <div className="grid grid-cols-2 gap-3">
                {['jpg', 'png'].map((format) => {
                  const isActive = downloadFormat === format;
                  return (
                    <button
                      key={format}
                      onClick={() => setDownloadFormat(format)}
                      className={`flex items-center justify-between p-3.5 rounded-xl border text-sm font-semibold cursor-pointer transition-all duration-200 ${
                        isActive 
                          ? 'border-studio-500 bg-studio-500/5 text-studio-200' 
                          : 'border-slate-800 bg-slate-950/20 hover:border-slate-700 text-slate-400'
                      }`}
                    >
                      <span className="uppercase">{format}</span>
                      {isActive ? (
                        <Check className="w-4 h-4 text-studio-400" />
                      ) : (
                        <ImageIcon className="w-4 h-4 text-slate-600" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Specifications list */}
            <div className="bg-slate-950/40 border border-slate-900 rounded-xl p-4 flex flex-col gap-2 text-xs text-slate-400">
              <span className="font-semibold text-slate-300 mb-1">Passport Standard Compliance</span>
              <div className="flex justify-between">
                <span>Aspect Ratio:</span>
                <span className="font-mono text-slate-300">Preset Applied</span>
              </div>
              <div className="flex justify-between">
                <span>Color Profile:</span>
                <span className="font-mono text-slate-300">sRGB</span>
              </div>
              <div className="flex justify-between">
                <span>Resolution:</span>
                <span className="font-mono text-slate-300">{wasEnhanced ? 'Upscaled (HD)' : 'Standard'}</span>
              </div>
            </div>

            {/* Download Button */}
            <div className="flex flex-col gap-3 mt-2">
              <button
                onClick={handleDownload}
                disabled={downloading}
                className="w-full px-5 py-4 rounded-xl bg-gradient-to-r from-studio-500 to-sky-400 text-white font-bold text-sm shadow-xl shadow-studio-500/20 hover:opacity-95 flex items-center justify-center gap-2.5 transition-all hover:scale-[1.02] disabled:opacity-50"
              >
                <Download className="w-5 h-5" />
                {downloading ? 'Downloading...' : `Download Passport Photo`}
              </button>
            </div>
          </div>
        ) : (
          /* PRINT SHEET LAYOUT CONTROLS */
          <div className="flex flex-col gap-5 animate-fade-in">
            {/* Copies preset selection */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Copies count (प्रतियां संख्या)
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[5, 10, 15].map((num) => (
                  <button
                    key={num}
                    onClick={() => {
                      setSheetCopies(num);
                      setIsCustom(false);
                    }}
                    className={`py-2.5 rounded-xl border text-xs font-bold transition-all ${
                      sheetCopies === num && !isCustom
                        ? 'border-studio-500 bg-studio-500/10 text-studio-300 ring-1 ring-studio-500/30'
                        : 'border-slate-800 bg-slate-950/20 hover:border-slate-700 text-slate-400'
                    }`}
                  >
                    {num} Pcs
                  </button>
                ))}
                <button
                  onClick={() => {
                    setIsCustom(true);
                    setSheetCopies(customValue);
                  }}
                  className={`py-2.5 rounded-xl border text-xs font-bold transition-all ${
                    isCustom
                      ? 'border-studio-500 bg-studio-500/10 text-studio-300 ring-1 ring-studio-500/30'
                      : 'border-slate-800 bg-slate-950/20 hover:border-slate-700 text-slate-400'
                  }`}
                >
                  Custom
                </button>
              </div>
            </div>

            {/* Custom Copies Input */}
            {isCustom && (
              <div className="flex flex-col gap-2.5 p-3.5 bg-slate-950/40 border border-slate-900 rounded-xl animate-fade-in">
                <div className="flex justify-between items-center">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Number of Photos (1-50)
                  </label>
                  <span className="text-xs font-bold text-studio-400 font-mono">
                    {sheetCopies} Pcs
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={sheetCopies}
                    onChange={(e) => {
                      let val = parseInt(e.target.value, 10);
                      if (!isNaN(val)) {
                        val = Math.min(50, Math.max(1, val));
                        setSheetCopies(val);
                        setCustomValue(val);
                      } else {
                        setSheetCopies('');
                      }
                    }}
                    onBlur={() => {
                      if (!sheetCopies || sheetCopies < 1) {
                        setSheetCopies(1);
                        setCustomValue(1);
                      }
                    }}
                    className="w-16 bg-slate-950 border border-slate-800 text-white font-mono text-xs px-2 py-1.5 rounded-lg focus:outline-none focus:border-studio-500 text-center"
                  />
                  <input
                    type="range"
                    min="1"
                    max="50"
                    value={sheetCopies || 1}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      setSheetCopies(val);
                      setCustomValue(val);
                    }}
                    className="flex-1 accent-studio-500 cursor-pointer h-1 bg-slate-800 rounded-lg appearance-none"
                  />
                </div>
              </div>
            )}

            {/* Format Selector */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                File Format
              </label>
              <div className="grid grid-cols-2 gap-3">
                {['jpg', 'png'].map((format) => {
                  const isActive = downloadFormat === format;
                  return (
                    <button
                      key={format}
                      onClick={() => setDownloadFormat(format)}
                      className={`flex items-center justify-between p-3.5 rounded-xl border text-sm font-semibold cursor-pointer transition-all duration-200 ${
                        isActive 
                          ? 'border-studio-500 bg-studio-500/5 text-studio-200' 
                          : 'border-slate-800 bg-slate-950/20 hover:border-slate-700 text-slate-400'
                      }`}
                    >
                      <span className="uppercase">{format}</span>
                      {isActive ? (
                        <Check className="w-4 h-4 text-studio-400" />
                      ) : (
                        <ImageIcon className="w-4 h-4 text-slate-600" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Print & Download Sheet actions */}
            <div className="flex flex-col gap-3 mt-2">
              <button
                onClick={handlePrint}
                className="w-full px-5 py-4 rounded-xl bg-gradient-to-r from-studio-500 to-sky-400 text-white font-bold text-sm shadow-xl shadow-studio-500/20 hover:opacity-95 flex items-center justify-center gap-2.5 transition-all hover:scale-[1.02]"
              >
                <Printer className="w-5 h-5" /> Print Sheet (प्रिंट करें)
              </button>
              
              <button
                onClick={downloadTiledSheet}
                disabled={generatingSheet}
                className="w-full px-5 py-3.5 rounded-xl border border-slate-800 bg-slate-950 hover:bg-slate-900 text-slate-300 hover:text-slate-200 font-semibold text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                {generatingSheet ? 'Generating Sheet...' : 'Download Sheet (शीट डाउनलोड)'}
              </button>
            </div>
          </div>
        )}

        <div className="border-t border-slate-800 pt-5 flex flex-col gap-3">
          <button
            onClick={onReset}
            className="w-full px-5 py-3 rounded-xl border border-slate-800 bg-slate-950 hover:bg-slate-900 text-slate-400 hover:text-slate-200 font-semibold text-xs flex items-center justify-center gap-2 transition-all animate-fade-in"
          >
            <RotateCcw className="w-4 h-4" /> Start New Photo
          </button>
        </div>
      </div>

      {/* Right Panel: Interactive slider comparison OR Print sheet mockup */}
      <div className="lg:col-span-8 flex flex-col items-center justify-center bg-slate-950 border border-slate-800 rounded-3xl p-6 min-h-[500px] relative overflow-hidden studio-grid-pattern shadow-inner">
        {activeTab === 'single' ? (
          /* COMPARISON SLIDER MODE */
          wasEnhanced ? (
            <div 
              ref={containerRef}
              className="relative border border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-w-[280px] aspect-[7/9] cursor-ew-resize select-none"
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              onMouseDown={() => setIsDragging(true)}
              onTouchStart={() => setIsDragging(true)}
            >
              {/* Before (Original cropped + colored image) - Background Layer */}
              <img 
                src={croppedImage} 
                alt="Before enhancement" 
                className="w-[280px] h-[360px] object-cover pointer-events-none"
              />

              {/* After (Enhanced image) - Slid Overlay Layer */}
              <div 
                className="absolute top-0 left-0 bottom-0 right-0 overflow-hidden pointer-events-none"
                style={{ width: `${sliderPosition}%` }}
              >
                <img 
                  src={enhancedImage} 
                  alt="After enhancement" 
                  className="w-[280px] h-[360px] max-w-none object-cover pointer-events-none"
                />
              </div>

              {/* Divider Handle Bar */}
              <div 
                className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg pointer-events-none z-20"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border border-slate-300 shadow-xl flex items-center justify-center text-slate-700 text-xs font-bold font-mono">
                  ↔
                </div>
              </div>

              {/* Visual Tags */}
              <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-slate-950/70 border border-slate-800 text-[10px] text-slate-300 pointer-events-none uppercase font-semibold">
                Original
              </span>
              <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-studio-500/70 border border-studio-400/20 text-[10px] text-white pointer-events-none uppercase font-semibold flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5 fill-white/10" /> Enhanced
              </span>
            </div>
          ) : (
            /* Fallback view if they skipped enhancement */
            <div className="relative border border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-w-[280px] aspect-[7/9]">
              <img 
                src={enhancedImage} 
                alt="Final crop" 
                className="w-[280px] h-[360px] object-cover select-none"
              />
            </div>
          )
        ) : (
          /* PRINT SHEET MOCK PREVIEW */
          <div className="flex flex-col items-center justify-center w-full animate-fade-in">
            {/* The mini A4 page container */}
            <div className="w-[290px] h-[410px] bg-white border border-slate-300 shadow-2xl p-4 flex flex-col justify-start rounded relative select-none">
              
              {/* Tiled Grid Mock */}
              <div 
                className="grid gap-1.5 w-full" 
                style={{ 
                  gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
                  alignContent: 'start'
                }}
              >
                {Array.from({ length: sheetCopies }).map((_, idx) => (
                  <div 
                    key={idx} 
                    className="border border-slate-200 shadow-sm aspect-[7/9] overflow-hidden"
                  >
                    <img 
                      src={enhancedImage} 
                      alt="Tiled copy" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>

            </div>
          </div>
        )}

        <div className="mt-6 flex flex-col items-center gap-1.5">
          {activeTab === 'single' ? (
            <span className="text-[10px] text-slate-500">
              Drag the center slider handles to compare sharpness and details.
            </span>
          ) : (
            <span className="text-[10px] text-slate-500">
              Precise print preview sheet. Output size complies with standard dimensions.
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

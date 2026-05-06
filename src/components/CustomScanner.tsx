import React, { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { Camera, RefreshCw, AlertCircle } from 'lucide-react';
import { cn } from '@/utils/cn';

interface CustomScannerProps {
  onSuccess: (text: string) => void;
  placeholder?: string;
  isActive: boolean;
}

const CustomScanner: React.FC<CustomScannerProps> = ({ onSuccess, placeholder, isActive }) => {
  const [error, setError] = useState<string | null>(null);
  const [isStarted, setIsStarted] = useState(false);
  const [debug, setDebug] = useState<string>("Initializing...");
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const regionId = useRef(`scanner-${Math.random().toString(36).substr(2, 9)}`);

  const startCamera = async () => {
    try {
      if (!scannerRef.current) {
        scannerRef.current = new Html5Qrcode(regionId.current);
      }

      if (isStarted) return;

      setDebug("Accessing Camera...");
      await scannerRef.current.start(
        { facingMode: "environment" },
        { fps: 15, qrbox: { width: 250, height: 250 } },
        (decodedText) => {
          setDebug("Scan Successful: " + decodedText);
          if (navigator.vibrate) navigator.vibrate(100);
          onSuccess(decodedText);
        },
        (errorMessage) => {
          // Normal scanning noise, ignore
        }
      );
      setIsStarted(true);
      setError(null);
      setDebug("Camera Active - Align QR");
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Camera failed to start");
      setDebug("Error: " + err.message);
    }
  };

  const stopCamera = async () => {
    if (scannerRef.current && isStarted) {
      try {
        await scannerRef.current.stop();
        setIsStarted(false);
        setDebug("Camera Stopped");
      } catch (e) {
        console.error("Stop failed", e);
      }
    }
  };

  useEffect(() => {
    if (isActive) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => { stopCamera().catch(() => {}); };
  }, [isActive]);

  return (
    <div className="relative w-full">
      <div 
        id={regionId.current} 
        className={cn(
          "w-full aspect-square rounded-2xl overflow-hidden bg-black border border-slate-800 shadow-inner",
          !isActive && "opacity-30 grayscale"
        )}
      ></div>
      
      {!isStarted && isActive && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/80 backdrop-blur-sm rounded-2xl p-6 text-center">
           <Camera size={32} className="text-slate-500 mb-2" />
           <p className="text-[10px] text-slate-400 font-mono uppercase tracking-widest">{error || "Preparing Optical Sensor..."}</p>
           <button 
            onClick={startCamera}
            className="mt-4 px-4 py-2 bg-[#00d1ff] text-black rounded-lg text-xs font-bold uppercase"
           >
            Manual Start
           </button>
        </div>
      )}

      {/* Debug Bar */}
      <div className="mt-2 flex items-center justify-between px-2">
        <p className="text-[8px] text-slate-600 font-mono uppercase tracking-tighter">
          {debug}
        </p>
        <button onClick={() => { stopCamera().then(startCamera) }} className="text-slate-600">
          <RefreshCw size={12} />
        </button>
      </div>

      {error && (
        <div className="mt-2 p-2 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center gap-2">
          <AlertCircle size={12} className="text-red-500" />
          <p className="text-[9px] text-red-500 font-bold uppercase">{error}</p>
        </div>
      )}
    </div>
  );
};

export default CustomScanner;

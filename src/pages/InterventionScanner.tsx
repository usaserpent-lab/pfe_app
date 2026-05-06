import { useState } from "react";
import { HardDrive, User, CheckCircle2, AlertCircle, Loader2, ArrowRight, RefreshCw } from "lucide-react";
import { cn } from "@/utils/cn";
import { Button } from "@/components/ui/button";
import CustomScanner from "@/components/CustomScanner";

const InterventionScanner = () => {
  const [machineId, setMachineId] = useState<string | null>(null);
  const [techId, setTechId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleScan = (text: string) => {
    const val = text.trim().toUpperCase();
    
    // Step 1: Looking for Machine
    if (!machineId) {
      if (val.startsWith("M")) {
        setMachineId(val);
        setError(null);
        if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
      } else {
        setError("Invalid QR: Expected Machine ID (Mxxx)");
      }
      return;
    }

    // Step 2: Looking for Technician
    if (machineId && !techId) {
      const isHex = /^[0-9A-F]{8}$/i.test(val);
      if (isHex) {
        setTechId(val);
        setError(null);
        if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
        submitData(machineId, val);
      } else {
        setError("Invalid UID: Expected Technician HEX code");
      }
    }
  };

  const submitData = async (m: string, t: string) => {
    setLoading(true);
    const nodeRedUrl = localStorage.getItem('nodeRedUrl') || 'http://127.0.0.1:1880';
    try {
      const res = await fetch(`${nodeRedUrl}/intervention`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          machine: m, 
          technician: t,
          command: "maintenance", // Added for Node-RED compatibility
          timestamp: Date.now() 
        })
      });
      
      if (res.ok) {
        setSuccess(true);
        setTimeout(reset, 5000);
      } else {
        setError("Node-RED rejected assignment");
        setTechId(null);
      }
    } catch (e) {
      setError("Network Error: Node-RED unreachable");
      setTechId(null);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setMachineId(null);
    setTechId(null);
    setSuccess(false);
    setError(null);
  };

  if (success) {
    return (
      <main className="min-h-screen grid-bg flex items-center justify-center p-6">
        <div className="scada-panel p-8 w-full max-w-md text-center space-y-6 border-green-500/50 animate-fade-in">
          <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4 ring-4 ring-green-500/10">
            <CheckCircle2 size={48} className="text-green-500" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-black text-white italic uppercase tracking-tight">Intervention Started</h2>
            <p className="text-[10px] text-green-500 font-mono tracking-[0.3em] uppercase">Status: Maintenance Mode</p>
          </div>
          <div className="p-4 bg-black/40 rounded-xl space-y-2 text-[10px] font-mono uppercase text-left border border-slate-800">
             <div className="flex justify-between"><span>Machine</span><span className="text-white font-bold">{machineId}</span></div>
             <div className="flex justify-between"><span>Technician</span><span className="text-white font-bold">{techId}</span></div>
          </div>
          <Button onClick={reset} className="w-full bg-slate-800 border-slate-700 text-slate-400">Auto-reset in 5s...</Button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen grid-bg p-4 pb-24 flex flex-col items-center">
      <div className="w-full max-w-md py-6 text-center">
        <h1 className="text-xl font-bold text-glow italic uppercase tracking-tighter">Automatic Assignment</h1>
        <div className="flex justify-center gap-2 mt-4">
           <div className={cn("px-3 py-1 rounded-md text-[8px] font-bold border transition-all", !machineId ? "bg-[#00d1ff] text-black border-[#00d1ff]" : "bg-slate-900 text-slate-500 border-slate-800")}>1. MACHINE</div>
           <ArrowRight size={10} className="text-slate-700 mt-1" />
           <div className={cn("px-3 py-1 rounded-md text-[8px] font-bold border transition-all", machineId && !techId ? "bg-[#00d1ff] text-black border-[#00d1ff]" : "bg-slate-900 text-slate-500 border-slate-800")}>2. TECHNICIAN</div>
        </div>
      </div>

      <div className="w-full max-w-md space-y-6">
        <div className="scada-panel p-4 space-y-4 border-[#00d1ff]/20">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              {machineId ? <User size={14} className="text-[#00d1ff]" /> : <HardDrive size={14} className="text-[#00d1ff]" />}
              {machineId ? "Scan technician badge" : "Scan machine QR code"}
            </h3>
            {machineId && (
              <button onClick={() => setMachineId(null)} className="text-[8px] text-red-500 font-mono flex items-center gap-1">
                <RefreshCw size={10} /> CHANGE MACHINE
              </button>
            )}
          </div>

          <div className="relative">
            <CustomScanner 
              isActive={!loading && !success} 
              onSuccess={handleScan} 
            />
            
            {machineId && (
              <div className="absolute top-2 left-2 right-2 flex gap-2">
                 <div className="px-3 py-1.5 bg-green-500 text-black text-[9px] font-black rounded-lg shadow-lg flex items-center gap-2 animate-fade-in">
                    <CheckCircle2 size={12} /> {machineId} DETECTED
                 </div>
              </div>
            )}
          </div>
        </div>

        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center gap-3 animate-fade-in backdrop-blur-md">
             <AlertCircle className="text-red-500" size={18} />
             <p className="text-[10px] text-red-500 font-bold uppercase tracking-tighter">{error}</p>
          </div>
        )}
      </div>

      {loading && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex flex-col items-center justify-center gap-4 animate-fade-in">
           <Loader2 className="text-[#00d1ff] animate-spin" size={48} />
           <p className="text-[#00d1ff] font-mono text-xs uppercase tracking-[0.4em] animate-pulse">Assigning Maintenance...</p>
        </div>
      )}
    </main>
  );
};

export default InterventionScanner;

import { useState } from "react";
import { nodeRedApi } from "@/lib/nodeRed";
import { QrCode, User, Award, History, TrendingUp, AlertTriangle } from "lucide-react";
import { cn } from "@/utils/cn";
import CustomScanner from "@/components/CustomScanner";

interface TechProfileData {
  id: string;
  name: string;
  quality: number;
  rank?: number;
  status: string;
  history?: {
    machineId: string;
    result: "Success" | "Failure" | "Escalation";
    date: string;
  }[];
}

const TechProfile = () => {
  const [profile, setProfile] = useState<TechProfileData | null>(null);
  const [isScanning, setIsScanning] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleScanSuccess = (decodedText: string) => {
    setIsScanning(false);
    fetchProfile(decodedText);
  };

  const fetchProfile = async (uid: string) => {
    setLoading(true);
    setError("");
    
    // Normalize UID: Remove spaces and force uppercase to match Arduino/DB
    const cleanUid = uid.trim().toUpperCase();
    
    try {
      const data = await nodeRedApi.getTechProfile(cleanUid);
      
      if (!data || data.error || (Array.isArray(data) && data.length === 0)) {
        throw new Error("UID " + cleanUid + " NOT FOUND IN SQL");
      }
      
      const profileData = Array.isArray(data) ? data[0] : data;
      setProfile(profileData);
    } catch (err: any) {
      if (err.message === "Network Error") {
        setError("NETWORK ERROR: Browser blocked the connection. Check HTTPS settings.");
      } else {
        setError(err.message || "Identification Failed");
      }
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setProfile(null);
    setIsScanning(true);
  };

  if (isScanning) {
    return (
      <main className="min-h-screen grid-bg flex flex-col items-center p-4 pb-24">
        <div className="w-full max-w-md py-12 text-center">
          <QrCode className="mx-auto text-[#00d1ff] mb-4 animate-pulse" size={48} />
          <h1 className="text-2xl font-bold text-white tracking-tight">Access Control</h1>
          <p className="text-xs text-mono text-slate-500 uppercase tracking-widest mt-2">Scan Technician QR Badge</p>
        </div>
        <div className="w-full max-w-md scada-panel p-4 overflow-hidden">
          <CustomScanner isActive={isScanning} onSuccess={handleScanSuccess} />
        </div>
      </main>
    );
  }

  if (loading) {
    return <div className="min-h-screen grid-bg flex items-center justify-center text-[#00d1ff] font-mono animate-pulse uppercase tracking-[0.4em]">decrypting.token...</div>;
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen grid-bg flex flex-col items-center justify-center p-4 text-center">
        <AlertTriangle className="text-red-500 mb-4" size={48} />
        <h2 className="text-white font-bold text-xl uppercase tracking-tighter italic">{error || "No Data"}</h2>
        <button onClick={reset} className="mt-8 bg-[#00d1ff] text-black px-8 py-3 rounded-xl font-bold uppercase tracking-widest text-xs">RETRY SCAN</button>
      </div>
    );
  }

  return (
    <main className="min-h-screen grid-bg flex flex-col items-center p-4 pb-24 animate-fade-in">
      <div className="w-full max-w-md scada-panel p-6 mb-4 relative overflow-hidden">
        <div className={cn(
          "absolute top-0 right-0 w-32 h-32 blur-[80px] opacity-20 -z-10",
          profile.status === "Good" ? "bg-green-500" : profile.status === "Warning" ? "bg-yellow-500" : "bg-red-500"
        )}></div>
        
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center shadow-2xl">
            <User size={40} className="text-slate-400" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white tracking-tighter uppercase italic">{profile.name}</h1>
            <div className="flex items-center gap-2 mt-1">
              <div className={cn("w-2 h-2 rounded-full", 
                profile.status === "Good" ? "bg-green-500" : profile.status === "Warning" ? "bg-yellow-500" : "bg-red-500"
              )}></div>
              <span className="text-[10px] text-mono text-slate-400 uppercase tracking-widest">
                KPI STATUS: {profile.status}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-md grid grid-cols-2 gap-4 mb-4">
        <div className="scada-panel p-5 space-y-2">
          <TrendingUp size={16} className="text-[#00d1ff]" />
          <p className="text-3xl font-black text-white tracking-tighter italic">{profile.quality}%</p>
          <p className="text-[9px] text-slate-500 text-mono uppercase tracking-widest">Repair Quality</p>
        </div>
        <div className="scada-panel p-5 space-y-2">
          <Award size={16} className="text-amber-500" />
          <p className="text-3xl font-black text-white tracking-tighter italic">#{profile.rank || "N/A"}</p>
          <p className="text-[9px] text-slate-500 text-mono uppercase tracking-widest">Global Ranking</p>
        </div>
      </div>

      <div className="w-full max-w-md scada-panel p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2 uppercase tracking-widest">
            <History size={14} /> Intervention History
          </h3>
          <span className="text-[9px] text-slate-600 font-mono italic uppercase tracking-tighter underline">History Log</span>
        </div>

        <div className="space-y-4">
          {profile.history?.map((h, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-black/30 border border-slate-900">
              <div className="flex items-center gap-3">
                <div className="text-[10px] text-mono text-slate-500 bg-slate-900 px-2 py-1 rounded-md">{h.machineId}</div>
                <div className="text-[11px] font-bold text-slate-200">{h.date}</div>
              </div>
              <div className={cn(
                "text-[10px] font-black uppercase italic px-2 py-0.5 rounded",
                h.result === "Success" ? "text-green-500 bg-green-500/10" : h.result === "Failure" ? "text-red-500 bg-red-500/10" : "text-amber-500 bg-amber-500/10"
              )}>
                {h.result}
              </div>
            </div>
          ))}
          {(!profile.history || profile.history.length === 0) && (
            <p className="text-center text-[10px] text-slate-600 font-mono italic">No recent intervention data available.</p>
          )}
        </div>
      </div>

      <button onClick={reset} className="mt-8 text-[10px] text-slate-500 font-mono hover:text-[#00d1ff] transition-colors uppercase tracking-widest underline underline-offset-4">
        Sign Out / Scan New Badge
      </button>
    </main>
  );
};

export default TechProfile;

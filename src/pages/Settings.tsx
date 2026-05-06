import { Laptop, Smartphone, Wifi, Globe, Share2, Settings as SettingsIcon } from "lucide-react";

const Settings = () => {
  return (
    <main className="min-h-screen grid-bg flex flex-col items-center p-4 pb-24">
      {/* Header */}
      <div className="w-full max-w-md py-6 text-center">
        <h1 className="text-xl font-bold text-glow">System Settings</h1>
        <p className="text-[10px] text-mono text-slate-500 tracking-widest mt-1">NETWORK & CONFIGURATION</p>
      </div>

      <div className="w-full max-w-md scada-panel p-6 animate-fade-in space-y-6">
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#00d1ff]/5 border border-[#00d1ff]/20">
            <Smartphone className="text-[#00d1ff]" size={20} />
            <div>
              <h3 className="text-sm font-bold text-white">Smartphone Access</h3>
              <p className="text-[10px] text-slate-400 uppercase tracking-tighter font-mono">Mobile Link established</p>
            </div>
          </div>

          {/* Node-RED Configuration */}
          <div className="bg-black/40 rounded-2xl p-4 border border-[#00d1ff]/30 space-y-3">
             <h4 className="text-[10px] font-bold text-[#00d1ff] uppercase tracking-widest flex items-center gap-2">
               <SettingsIcon size={12} /> Node-RED Server Config
             </h4>
             <div className="space-y-2">
               <label className="text-[9px] text-slate-500 font-mono">TARGET URL (IP:PORT)</label>
               <div className="flex gap-2">
                 <input 
                   type="text" 
                   id="nr-url"
                   defaultValue={localStorage.getItem('nodeRedUrl') || 'http://192.168.0.140:1880'}
                   className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white font-mono outline-none focus:border-[#00d1ff]"
                 />
                 <button 
                   onClick={() => {
                     const val = (document.getElementById('nr-url') as HTMLInputElement).value;
                     localStorage.setItem('nodeRedUrl', val);
                     window.location.reload(); // Reload to apply to API
                   }}
                   className="bg-[#00d1ff] text-black text-[10px] font-bold px-3 py-2 rounded-lg"
                 >
                   SAVE
                 </button>
               </div>
               <p className="text-[8px] text-slate-500 italic">Example: http://192.168.0.140:1880</p>
             </div>
             
             <button 
               onClick={async () => {
                 const url = localStorage.getItem('nodeRedUrl') || 'http://127.0.0.1:1880';
                 try {
                   const res = await fetch(`${url}/state`);
                   const data = await res.json();
                   alert("SUCCESS! Data received: " + JSON.stringify(data));
                 } catch(e: any) {
                   alert("ERROR: Cannot reach Node-RED. \n\n1. Ensure IP is " + url + "\n2. On Phone: Allow 'Insecure Content' in Site Settings. \n3. Check CORS in Node-RED.");
                 }
               }}
               className="w-full mt-2 border border-[#00d1ff]/30 text-[#00d1ff] text-[10px] font-mono py-2 rounded-lg hover:bg-[#00d1ff]/10"
             >
               TEST LIVE DATA SYNC
             </button>
          </div>

          <div className="space-y-4 pt-2">
            <h4 className="text-xs font-bold text-slate-400 flex items-center gap-2 px-1 uppercase tracking-widest">
              <Wifi size={14} /> How to connect from phone
            </h4>
            
            <div className="bg-black/40 rounded-2xl p-4 border border-slate-800 space-y-4">
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-6 h-6 rounded-full bg-slate-800 text-[#00d1ff] text-[10px] font-bold flex items-center justify-center border border-slate-700">1</div>
                  <div className="w-px h-full bg-slate-800 my-1"></div>
                </div>
                <div>
                  <p className="text-xs text-slate-300 font-medium">Same Network</p>
                  <p className="text-[10px] text-slate-500 mt-1">Connect your smartphone to the same WiFi as your PC.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-6 h-6 rounded-full bg-slate-800 text-[#00d1ff] text-[10px] font-bold flex items-center justify-center border border-slate-700">2</div>
                  <div className="w-px h-full bg-slate-800 my-1"></div>
                </div>
                <div>
                  <p className="text-xs text-slate-300 font-medium">Get Local IP</p>
                  <p className="text-[10px] text-slate-500 mt-1">On PC, open CMD and type <code className="text-[#00d1ff] bg-slate-900 px-1 rounded">ipconfig</code>. Look for <span className="text-slate-300">IPv4 Address</span> (e.g., 192.168.1.15).</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-6 h-6 rounded-full bg-slate-800 text-[#00d1ff] text-[10px] font-bold flex items-center justify-center border border-slate-700">3</div>
                </div>
                <div>
                  <p className="text-xs text-slate-300 font-medium">Open Browser (HTTPS)</p>
                  <p className="text-[10px] text-slate-500 mt-1">On your phone, enter: <br/>
                    <span className="text-[#00d1ff] font-mono break-all text-[11px]">https://[YOUR-IP]:5173</span>
                  </p>
                  <p className="text-[9px] text-amber-500/70 mt-2 italic leading-tight">Note: Your browser may show a "Security Warning" because of the self-signed certificate. Click "Advanced" and "Proceed" to continue.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 space-y-3">
          <div className="flex items-center justify-between p-4 bg-slate-900/40 rounded-xl border border-slate-800">
            <div className="flex items-center gap-3">
               <Globe size={18} className="text-slate-500" />
               <span className="text-xs text-slate-300 font-medium">Remote Camera</span>
            </div>
            <div className="w-8 h-4 bg-[#00d1ff] rounded-full relative">
              <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full"></div>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-900/40 rounded-xl border border-slate-800">
            <div className="flex items-center gap-3">
               <Share2 size={18} className="text-slate-500" />
               <span className="text-xs text-slate-300 font-medium">Network Sharing</span>
            </div>
            <div className="w-8 h-4 bg-[#00d1ff] rounded-full relative">
              <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Device Info */}
      <div className="mt-8 flex items-center gap-4 text-[10px] text-slate-600 font-mono uppercase tracking-widest">
        <div className="flex items-center gap-1">
          <Laptop size={12} /> Workstation-01
        </div>
        <div className="w-1 h-1 rounded-full bg-slate-800"></div>
        <div className="flex items-center gap-1">
          <Smartphone size={12} /> Mobile-Link Active
        </div>
      </div>
    </main>
  );
};

export default Settings;

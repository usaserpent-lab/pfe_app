import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Factory, ShieldAlert } from "lucide-react";

export default function Login() {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!login(username, password)) {
      setError("Invalid credentials.");
    }
  };

  return (
    <main className="min-h-screen grid-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md scada-panel p-8 animate-fade-in shadow-2xl">
        <div className="flex flex-col items-center gap-3 mb-8">
          <div className="w-14 h-14 rounded-xl bg-[#00d1ff]/10 ring-1 ring-[#00d1ff]/30 flex items-center justify-center shadow-[0_0_20px_rgba(0,209,255,0.2)]">
            <Factory className="w-7 h-7 text-[#00d1ff]" />
          </div>
          <div className="text-center">
            <h1 className="text-2xl font-bold tracking-tight text-glow">Smart Factory</h1>
            <p className="text-[10px] text-mono text-slate-400 tracking-[0.2em] mt-2 uppercase">MAINTENANCE CONTROL</p>
          </div>
        </div>

        <form onSubmit={submit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="u" className="text-xs text-mono tracking-wider text-slate-400 uppercase">USERNAME</Label>
            <Input 
              id="u" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              placeholder="PFE26" 
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck="false"
              className="bg-[#020817] border-slate-800 text-white placeholder:text-slate-600 h-12"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="p" className="text-xs text-mono tracking-wider text-slate-400 uppercase">PASSWORD</Label>
            <Input 
              id="p" 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="••••••••" 
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              className="bg-[#020817] border-slate-800 text-white placeholder:text-slate-600 h-12"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 text-sm p-3 rounded-md bg-red-500/10 ring-1 ring-red-500/40 text-red-500">
              <ShieldAlert className="w-4 h-4" /> {error}
            </div>
          )}

          <Button type="submit" className="w-full bg-[#00d1ff] hover:bg-[#00d1ff]/90 text-black font-bold h-12 rounded-xl transition-all shadow-[0_0_15px_rgba(0,209,255,0.3)]">
            Authenticate
          </Button>
        </form>
      </div>
    </main>
  );
}

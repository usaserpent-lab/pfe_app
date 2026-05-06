import { useEffect, useState } from "react";
import { nodeRedApi } from "@/lib/nodeRed";
import { Trophy, Medal, Star, TrendingUp } from "lucide-react";
import { cn } from "@/utils/cn";

interface RankItem {
  rank: number;
  name: string;
  quality: number;
}

const Ranking = () => {
  const [ranking, setRanking] = useState<RankItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRanking = async () => {
      const data = await nodeRedApi.getRanking();
      setRanking(data);
      setLoading(false);
    };
    fetchRanking();
  }, []);

  const getMedalIcon = (r: number) => {
    switch (r) {
      case 1: return <Trophy className="text-amber-400" size={24} />;
      case 2: return <Medal className="text-slate-300" size={24} />;
      case 3: return <Medal className="text-amber-700" size={24} />;
      default: return <span className="text-slate-500 font-bold text-sm">#{r}</span>;
    }
  };

  return (
    <main className="min-h-screen grid-bg flex flex-col items-center p-4 pb-24">
      <div className="w-full max-w-md py-8 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-amber-500/10 mb-4 ring-1 ring-amber-500/30">
           <Trophy className="text-amber-500" size={24} />
        </div>
        <h1 className="text-2xl font-black text-white italic tracking-tight uppercase">Leaderboard</h1>
        <p className="text-[10px] text-mono text-slate-500 tracking-[0.2em] mt-2 uppercase">Technician Quality Index</p>
      </div>

      <div className="w-full max-w-md space-y-3">
        {loading ? (
          <div className="flex justify-center p-12 text-[#00d1ff] font-mono animate-pulse">FETCHING DATA...</div>
        ) : ranking.map((item) => (
          <div key={item.rank} className={cn(
            "scada-panel p-4 flex items-center justify-between border-slate-800 transition-all hover:border-[#00d1ff]/30",
            item.rank === 1 && "border-amber-500/40 bg-amber-500/5 shadow-[0_0_20px_rgba(245,158,11,0.05)]"
          )}>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 flex items-center justify-center">
                {getMedalIcon(item.rank)}
              </div>
              <div>
                <h3 className="text-sm font-bold text-white uppercase italic">{item.name}</h3>
                <div className="flex items-center gap-1 mt-0.5">
                   <TrendingUp size={10} className="text-[#00d1ff]" />
                   <span className="text-[9px] text-slate-500 font-mono">KPI SCORE</span>
                </div>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-xl font-black text-white italic tracking-tighter">
                {item.quality}%
              </div>
              <div className={cn(
                "w-full h-0.5 mt-1 rounded-full",
                item.quality > 80 ? "bg-green-500" : item.quality > 60 ? "bg-amber-500" : "bg-red-500"
              )}></div>
            </div>
          </div>
        ))}
        
        {!loading && ranking.length === 0 && (
          <div className="text-center p-12 text-slate-600 font-mono text-xs uppercase tracking-widest">
            NO RANKING DATA AVAILABLE
          </div>
        )}
      </div>
    </main>
  );
};

export default Ranking;

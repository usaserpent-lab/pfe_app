import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { QrCode, HardDrive, LogIn, LayoutDashboard } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-8 max-w-2xl"
      >
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 italic uppercase tracking-tighter">
            PFE Project 🚀
          </h1>
          <p className="text-slate-600 text-lg mb-8">
            Industrial Machine Monitoring & QR Scanning System
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            <Link to="/login" className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900 text-white hover:bg-slate-800 transition-all">
              <div className="bg-slate-800 p-2 rounded-lg"><LogIn size={20} /></div>
              <div>
                <div className="font-bold">Login</div>
                <div className="text-xs text-slate-400">Access your dashboard</div>
              </div>
            </Link>
            
            <Link to="/scan" className="flex items-center gap-4 p-4 rounded-2xl bg-indigo-600 text-white hover:bg-indigo-700 transition-all">
              <div className="bg-indigo-500 p-2 rounded-lg"><QrCode size={20} /></div>
              <div>
                <div className="font-bold">Scan QR</div>
                <div className="text-xs text-indigo-200">Identify machine</div>
              </div>
            </Link>

            <Link to="/machines" className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200 text-slate-900 hover:bg-slate-50 transition-all">
              <div className="bg-slate-100 p-2 rounded-lg"><HardDrive size={20} /></div>
              <div>
                <div className="font-bold">Machines</div>
                <div className="text-xs text-slate-500">View all inventory</div>
              </div>
            </Link>

            <Link to="/dashboard" className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200 text-slate-900 hover:bg-slate-50 transition-all">
              <div className="bg-slate-100 p-2 rounded-lg"><LayoutDashboard size={20} /></div>
              <div>
                <div className="font-bold">Overview</div>
                <div className="text-xs text-slate-500">System statistics</div>
              </div>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Index;

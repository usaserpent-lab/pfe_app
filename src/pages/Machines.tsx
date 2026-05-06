import { Settings, PenTool, Activity } from "lucide-react";

const Machines = () => {
  const machines = [
    { id: "M001", name: "CNC Lathe A1", status: "Operational", health: 95 },
    { id: "M002", name: "Milling Machine B2", status: "Maintenance", health: 62 },
    { id: "M003", name: "3D Printer Pro", status: "Operational", health: 88 },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 mb-8">Machine Inventory</h2>
        <div className="grid gap-4">
          {machines.map((m) => (
            <div key={m.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${m.status === 'Operational' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'}`}>
                  <Settings size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{m.name}</h3>
                  <p className="text-sm text-slate-500">ID: {m.id}</p>
                </div>
              </div>
              <div className="flex items-center gap-8">
                <div className="text-right">
                  <div className="flex items-center gap-1 text-sm font-medium text-slate-700">
                    <Activity size={14} /> Health: {m.health}%
                  </div>
                  <div className={`text-xs ${m.status === 'Operational' ? 'text-green-500' : 'text-amber-500'}`}>{m.status}</div>
                </div>
                <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-400">
                  <PenTool size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Machines;

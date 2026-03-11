import React from 'react';
import { motion } from 'framer-motion';
import { 
  Rocket, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingUp, 
  MapPin, 
  Activity, 
  Zap,
  ShieldCheck,
  Search,
  FileText,
  Smartphone
} from 'lucide-react';
import { cn } from '../lib/utils';

const PilotValidation = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Pilot Validation Phase</h2>
          <p className="text-slate-500 text-sm">Testing the execution model in Sialkot district (Target: 500 units).</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-bold rounded-xl hover:bg-slate-50 transition-all">
            <FileText size={16} />
            Pilot Report
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-rose-600 text-white text-sm font-bold rounded-xl hover:bg-rose-700 transition-all shadow-lg shadow-rose-600/20">
            <Rocket size={16} />
            Full Rollout
          </button>
        </div>
      </div>

      {/* Pilot KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Pilot Progress', value: '84%', status: '420/500 Units', color: 'text-indigo-600', bg: 'bg-indigo-50', icon: Activity },
          { label: 'Data Accuracy', value: '99.2%', status: 'Target: 98%', color: 'text-emerald-600', bg: 'bg-emerald-50', icon: ShieldCheck },
          { label: 'Avg. Time/Unit', value: '14m', status: 'Target: 15m', color: 'text-blue-600', bg: 'bg-blue-50', icon: Zap },
          { label: 'GPS Success', value: '100%', status: 'Zero Failures', color: 'text-teal-600', bg: 'bg-teal-50', icon: MapPin },
        ].map((kpi, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-2.5 rounded-xl", kpi.bg)}>
                <kpi.icon size={20} className={kpi.color} />
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{kpi.status}</span>
            </div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{kpi.label}</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{kpi.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Pilot Learnings */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-8">Pilot Learnings & SOP Refinements</h3>
          <div className="space-y-6">
            {[
              { 
                issue: 'Connectivity in Industrial Estates', 
                impact: 'High', 
                fix: 'Implemented robust offline sync mode with 48h buffer.',
                status: 'Resolved'
              },
              { 
                issue: 'Unit Identification Ambiguity', 
                impact: 'Medium', 
                fix: 'Added mandatory "Signboard Photo" requirement to verification form.',
                status: 'Resolved'
              },
              { 
                issue: 'GPS Drift in Dense Clusters', 
                impact: 'Medium', 
                fix: 'Increased GPS accuracy threshold to 5m; added manual pin adjust.',
                status: 'Testing'
              },
              { 
                issue: 'Contact Person Unavailability', 
                impact: 'Low', 
                fix: 'Updated SOP to allow secondary contact verification via neighbor units.',
                status: 'Resolved'
              },
            ].map((item, i) => (
              <div key={i} className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-2 h-2 rounded-full",
                      item.impact === 'High' ? "bg-rose-500" : "bg-amber-500"
                    )} />
                    <h4 className="text-sm font-bold text-slate-800">{item.issue}</h4>
                  </div>
                  <span className={cn(
                    "px-2 py-0.5 text-[8px] font-bold rounded uppercase",
                    item.status === 'Resolved' ? "bg-emerald-100 text-emerald-700" : "bg-blue-100 text-blue-700"
                  )}>{item.status}</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Impact</p>
                    <p className="text-xs text-slate-600">{item.impact} risk to data integrity</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Refinement</p>
                    <p className="text-xs text-slate-600">{item.fix}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pilot Map Preview */}
        <div className="bg-[#0F172A] p-8 rounded-[2.5rem] text-white flex flex-col">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <MapPin size={20} className="text-rose-400" />
            Sialkot Pilot Zone
          </h3>
          <div className="flex-1 bg-slate-800 rounded-2xl relative overflow-hidden mb-6 border border-white/10">
            <img 
              src="https://picsum.photos/seed/sialkot/600/800?blur=2" 
              alt="Sialkot Map" 
              className="w-full h-full object-cover opacity-40 grayscale"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 p-6 flex flex-col justify-between">
              <div className="flex justify-end">
                <div className="bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-[10px] font-bold text-emerald-400">
                  84% Verified
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                  <span className="text-[8px] font-bold text-slate-400 uppercase">Verified Units</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-rose-500 rounded-full shadow-[0_0_8px_rgba(244,63,94,0.5)]" />
                  <span className="text-[8px] font-bold text-slate-400 uppercase">Pending Units</span>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">Target Coverage</span>
              <span className="text-xs font-bold">500 Units</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">Current Progress</span>
              <span className="text-xs font-bold text-emerald-400">420 Units</span>
            </div>
            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500" style={{ width: '84%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PilotValidation;

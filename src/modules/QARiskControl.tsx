import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Search, 
  MapPin, 
  Smartphone, 
  AlertCircle,
  Activity,
  ShieldAlert,
  FileSearch,
  RefreshCcw,
  Zap,
  Users
} from 'lucide-react';
import { cn } from '../lib/utils';
import { QA_RISK_FACTORS, RECOMMENDED_STAFFING, TEAMS_MATH_MIN } from '../operationalModel';

const QARiskControl = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Quality Assurance & Risk Control</h2>
          <p className="text-slate-500 text-sm">Ensuring 100% census coverage with no more than 2% deviation in coverage and accuracy (per TOR KPIs).</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-bold rounded-xl hover:bg-slate-50 transition-all">
            <FileSearch size={16} />
            Run Back-check
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-rose-600 text-white text-sm font-bold rounded-xl hover:bg-rose-700 transition-all shadow-lg shadow-rose-600/20">
            <ShieldAlert size={16} />
            Audit High Risk
          </button>
        </div>
      </div>

      {/* QA KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Data Accuracy', value: '98.5%', status: 'Target: 98%', color: 'text-emerald-600', bg: 'bg-emerald-50', icon: CheckCircle2 },
          { label: 'Coverage Rate', value: '100%', status: 'Census Target', color: 'text-teal-600', bg: 'bg-teal-50', icon: ShieldCheck },
          { label: 'Back-check Rate', value: '5.2%', status: 'Target: 5%', color: 'text-blue-600', bg: 'bg-blue-50', icon: Search },
          { label: 'Risk Flags', value: '124', status: 'Active Alerts', color: 'text-rose-600', bg: 'bg-rose-50', icon: AlertTriangle },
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

      {/* Risk Heatmap & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-900">Risk Heatmap by District</h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-emerald-500 rounded-full" />
                <span className="text-[10px] font-bold text-slate-400 uppercase">Low</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-amber-500 rounded-full" />
                <span className="text-[10px] font-bold text-slate-400 uppercase">Medium</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-rose-500 rounded-full" />
                <span className="text-[10px] font-bold text-slate-400 uppercase">High</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'Lahore', risk: 'Low', score: 12 },
              { name: 'Faisalabad', risk: 'Medium', score: 45 },
              { name: 'Sialkot', risk: 'Low', score: 8 },
              { name: 'Gujranwala', risk: 'High', score: 78 },
              { name: 'Multan', risk: 'Medium', score: 32 },
              { name: 'Rawalpindi', risk: 'Low', score: 15 },
              { name: 'Sargodha', risk: 'Medium', score: 28 },
              { name: 'Sahiwal', risk: 'Low', score: 10 },
            ].map((d, i) => (
              <div key={i} className={cn(
                "p-4 rounded-2xl border flex flex-col items-center text-center transition-all hover:scale-105 cursor-pointer",
                d.risk === 'High' ? "bg-rose-50 border-rose-100" : 
                d.risk === 'Medium' ? "bg-amber-50 border-amber-100" : "bg-emerald-50 border-emerald-100"
              )}>
                <span className="text-xs font-bold text-slate-800 mb-1">{d.name}</span>
                <span className={cn(
                  "text-[10px] font-bold uppercase",
                  d.risk === 'High' ? "text-rose-600" : 
                  d.risk === 'Medium' ? "text-amber-600" : "text-emerald-600"
                )}>{d.risk} Risk</span>
                <div className="mt-3 w-full h-1 bg-white/50 rounded-full overflow-hidden">
                  <div className={cn(
                    "h-full",
                    d.risk === 'High' ? "bg-rose-500" : 
                    d.risk === 'Medium' ? "bg-amber-500" : "bg-emerald-500"
                  )} style={{ width: `${d.score}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Zap size={20} className="text-amber-500" />
            Active Risk Alerts
          </h3>
          <div className="space-y-4">
            {[
              { type: 'GPS Mismatch', unit: 'Textile Unit #204', desc: 'Submission location 5km from baseline.', severity: 'High' },
              { type: 'Productivity Spike', unit: 'Team North-12', desc: '25 units verified in 1 hour. Suspicious.', severity: 'High' },
              { type: 'Missing Photo', unit: 'Surgical Works #12', desc: 'Mandatory unit photo not captured.', severity: 'Medium' },
              { type: 'Duplicate ID', unit: 'Leather Co. #45', desc: 'ID match found in baseline directory.', severity: 'Low' },
            ].map((alert, i) => (
              <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{alert.type}</span>
                  <span className={cn(
                    "px-2 py-0.5 text-[8px] font-bold rounded uppercase",
                    alert.severity === 'High' ? "bg-rose-100 text-rose-700" : 
                    alert.severity === 'Medium' ? "bg-amber-100 text-amber-700" : "bg-blue-100 text-blue-700"
                  )}>{alert.severity}</span>
                </div>
                <p className="text-sm font-bold text-slate-800 mb-1">{alert.unit}</p>
                <p className="text-[10px] text-slate-500 leading-relaxed">{alert.desc}</p>
                <div className="mt-3 flex gap-2">
                  <button className="flex-1 py-1 bg-white border border-slate-200 text-[10px] font-bold text-slate-600 rounded-lg hover:bg-slate-50 transition-all">Dismiss</button>
                  <button className="flex-1 py-1 bg-rose-600 text-white text-[10px] font-bold rounded-lg hover:bg-rose-700 transition-all">Investigate</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Risk factors & why buffer teams are necessary */}
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Users size={20} className="text-teal-600" />
          <h3 className="text-lg font-bold text-slate-900">Why buffer teams are necessary</h3>
        </div>
        <p className="text-slate-600 text-sm mb-6 max-w-3xl">
          Mathematical minimum is {TEAMS_MATH_MIN} teams. Recommended deployment is <strong>{RECOMMENDED_STAFFING.teams} teams</strong> ({RECOMMENDED_STAFFING.totalProject} total staff) to absorb nonresponse, locked units, revisits, travel loss, difficult geographies, and QA back-checks without jeopardizing the 70,000 target.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Risk factor</th>
                <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Effect on productivity</th>
                <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Mitigation</th>
              </tr>
            </thead>
            <tbody>
              {QA_RISK_FACTORS.map((row, i) => (
                <tr key={i} className="border-b border-slate-100 hover:bg-slate-50/50">
                  <td className="p-4 text-sm font-medium text-slate-800">{row.factor}</td>
                  <td className="p-4 text-xs text-slate-600">{row.effect}</td>
                  <td className="p-4 text-xs text-slate-600">{row.mitigation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* QA Loop Visualization */}
      <div className="bg-[#0F172A] p-10 rounded-[3rem] text-white overflow-hidden relative">
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { name: 'Prevent', icon: ShieldCheck, desc: 'Strict mobile validation rules' },
            { name: 'Detect', icon: Search, desc: 'Real-time anomaly detection' },
            { name: 'Correct', icon: RefreshCcw, desc: 'Back-checks & field revisits' },
            { name: 'Learn', icon: Activity, desc: 'Continuous SOP refinement' },
          ].map((step, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-4 border border-white/10">
                <step.icon size={28} className="text-teal-400" />
              </div>
              <h4 className="text-lg font-bold mb-2">{step.name}</h4>
              <p className="text-xs text-slate-400 leading-relaxed px-4">{step.desc}</p>
            </div>
          ))}
        </div>
        
        {/* Decorative Background */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-teal-500 to-blue-600 blur-[100px]" />
        </div>
      </div>
    </div>
  );
};

export default QARiskControl;

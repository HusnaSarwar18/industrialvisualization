import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Calculator, 
  Users, 
  Clock, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle2, 
  Activity,
  Calendar,
  Zap,
  Layers,
  BarChart3,
  Info,
  Settings
} from 'lucide-react';
import { cn } from '../lib/utils';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';

const ScaleSimulator = () => {
  const [totalUnits, setTotalUnits] = useState(70000);
  const [unitsPerDay, setUnitsPerDay] = useState(10);
  const [enumerators, setEnumerators] = useState(350);
  const [revisitRate, setRevisitRate] = useState(15);

  const results = useMemo(() => {
    const dailyThroughput = enumerators * unitsPerDay;
    const totalWithRevisits = totalUnits * (1 + revisitRate / 100);
    const estimatedDays = Math.ceil(totalWithRevisits / dailyThroughput);
    const enumeratorDays = enumerators * estimatedDays;
    
    return {
      dailyThroughput,
      estimatedDays,
      enumeratorDays,
      months: (estimatedDays / 22).toFixed(1),
      confidence: 95 - (revisitRate / 2)
    };
  }, [totalUnits, unitsPerDay, enumerators, revisitRate]);

  const chartData = useMemo(() => {
    return Array.from({ length: 6 }).map((_, i) => {
      const month = i + 1;
      const progress = Math.min(100, (month * 22 * results.dailyThroughput / totalUnits) * 100);
      return { month: `Month ${month}`, progress: Math.round(progress) };
    });
  }, [results.dailyThroughput, totalUnits]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Scale, Time, & Workforce Simulator</h2>
          <p className="text-slate-500 text-sm">Interactive modeling for census execution planning and resource optimization.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-bold rounded-xl hover:bg-slate-50 transition-all">
            <Zap size={16} />
            Auto-Optimize
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white text-sm font-bold rounded-xl hover:bg-teal-700 transition-all shadow-lg shadow-teal-600/20">
            <BarChart3 size={16} />
            Generate Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-8">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Settings size={20} className="text-teal-600" />
              Simulation Inputs
            </h3>

            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Total Industrial Units</label>
                  <span className="text-sm font-bold text-teal-600">{totalUnits.toLocaleString()}</span>
                </div>
                <input 
                  type="range" min="20000" max="100000" step="5000"
                  value={totalUnits} onChange={(e) => setTotalUnits(Number(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-teal-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                  <span>20K</span>
                  <span>70K (Est.)</span>
                  <span>100K</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Units / Enumerator / Day</label>
                  <span className="text-sm font-bold text-teal-600">{unitsPerDay}</span>
                </div>
                <input 
                  type="range" min="5" max="25" step="1"
                  value={unitsPerDay} onChange={(e) => setUnitsPerDay(Number(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-teal-600"
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Total Enumerators</label>
                  <span className="text-sm font-bold text-teal-600">{enumerators}</span>
                </div>
                <input 
                  type="range" min="50" max="1000" step="50"
                  value={enumerators} onChange={(e) => setEnumerators(Number(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-teal-600"
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Revisit Rate (%)</label>
                  <span className="text-sm font-bold text-teal-600">{revisitRate}%</span>
                </div>
                <input 
                  type="range" min="0" max="40" step="5"
                  value={revisitRate} onChange={(e) => setRevisitRate(Number(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-teal-600"
                />
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-2 mb-2">
                <Info size={16} className="text-slate-400" />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Assumptions</span>
              </div>
              <p className="text-[10px] text-slate-400 leading-relaxed">
                Calculations assume 22 working days per month and 1 supervisor per 10 enumerators.
              </p>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-8 space-y-8">
          {/* KPI Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-teal-50 text-teal-600 rounded-xl">
                  <Calendar size={20} />
                </div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Timeline</span>
              </div>
              <h3 className="text-3xl font-bold text-slate-900">{results.months} <span className="text-lg font-medium text-slate-400">Months</span></h3>
              <p className="text-[10px] text-slate-400 mt-1">{results.estimatedDays} total field days</p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                  <Activity size={20} />
                </div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Throughput</span>
              </div>
              <h3 className="text-3xl font-bold text-slate-900">{results.dailyThroughput.toLocaleString()}</h3>
              <p className="text-[10px] text-slate-400 mt-1">Units verified per day</p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                  <Users size={20} />
                </div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Staffing</span>
              </div>
              <h3 className="text-3xl font-bold text-slate-900">{Math.ceil(enumerators / 10)}</h3>
              <p className="text-[10px] text-slate-400 mt-1">Supervisors required</p>
            </div>
          </div>

          {/* Progress Projection */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-8">Projected Census Completion</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} domain={[0, 100]} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line type="monotone" dataKey="progress" stroke="#0D9488" strokeWidth={4} dot={{ r: 6, fill: '#0D9488' }} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* District Workload Distribution */}
          <div className="bg-[#0F172A] p-8 rounded-[2.5rem] text-white">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-lg font-bold">Recommended District Allocation</h3>
                <p className="text-xs text-slate-400">Optimized staffing based on industrial density</p>
              </div>
              <div className="px-4 py-2 bg-teal-500/20 border border-teal-500/30 rounded-xl text-teal-400 text-xs font-bold">
                Confidence: {results.confidence}%
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { name: 'Lahore', staff: '22%' },
                { name: 'Faisalabad', staff: '18%' },
                { name: 'Sialkot', staff: '12%' },
                { name: 'Others', staff: '48%' },
              ].map((d, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    <span>{d.name}</span>
                    <span>{d.staff}</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-teal-500" style={{ width: d.staff }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScaleSimulator;

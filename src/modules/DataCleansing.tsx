import React from 'react';
import { motion } from 'framer-motion';
import { 
  Database, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  RefreshCcw, 
  FileSearch,
  ArrowRight,
  Filter,
  BarChart3
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';
import { cn } from '../lib/utils';

const qualityData = [
  { name: 'Standardized', value: 65, color: '#0D9488' },
  { name: 'Incomplete', value: 20, color: '#F59E0B' },
  { name: 'Duplicates', value: 10, color: '#EF4444' },
  { name: 'Invalid', value: 5, color: '#64748B' },
];

const districtCompleteness = [
  { district: 'Lahore', score: 92 },
  { district: 'Faisalabad', score: 88 },
  { district: 'Sialkot', score: 95 },
  { district: 'Gujranwala', score: 82 },
  { district: 'Multan', score: 78 },
  { district: 'Rawalpindi', score: 85 },
];

const DataCleansing = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Data Intake & Cleansing Control Room</h2>
          <p className="text-slate-500 text-sm">Transforming raw administrative directory data into operational census inventory.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-bold rounded-xl hover:bg-slate-50 transition-all">
            <RefreshCcw size={16} />
            Run De-duplication
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white text-sm font-bold rounded-xl hover:bg-teal-700 transition-all shadow-lg shadow-teal-600/20">
            <ShieldCheck size={16} />
            Standardize All
          </button>
        </div>
      </div>

      {/* Quality Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-900">Data Quality Scorecard</h3>
            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold">
              <CheckCircle2 size={14} />
              Overall Score: 84.5%
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {[
              { label: 'Raw Records', value: '70,000', icon: Database, color: 'text-blue-600' },
              { label: 'Standardized', value: '62,450', icon: CheckCircle2, color: 'text-teal-600' },
              { label: 'Suspected Duplicates', value: '1,240', icon: AlertTriangle, color: 'text-amber-600' },
              { label: 'Invalid Entries', value: '450', icon: FileSearch, color: 'text-rose-600' },
            ].map((stat, i) => (
              <div key={i} className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <stat.icon size={20} className={cn("mb-2", stat.color)} />
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                <p className="text-xl font-bold text-slate-900">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={districtCompleteness} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#F1F5F9" />
                <XAxis type="number" hide />
                <YAxis dataKey="district" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} width={100} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="score" fill="#0D9488" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Inventory Composition</h3>
          <div className="h-[250px] mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={qualityData}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {qualityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3">
            {qualityData.map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs font-medium text-slate-600">{item.name}</span>
                </div>
                <span className="text-xs font-bold text-slate-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cleanup Visualization */}
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-lg font-bold text-slate-900">Cleansing Workflow Visualization</h3>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-slate-200 rounded-full" />
              <span className="text-[10px] font-bold text-slate-400 uppercase">Raw</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-teal-500 rounded-full" />
              <span className="text-[10px] font-bold text-slate-400 uppercase">Cleaned</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {[
            { field: 'Unit Names', raw: 'TEXTILE IND. LHR', clean: 'Textile Industries Lahore', progress: 85 },
            { field: 'Addresses', raw: '123, IE, PH-1, FSD', clean: 'Plot 123, Industrial Estate, Phase 1, Faisalabad', progress: 92 },
            { field: 'Sectors', raw: 'TXTL', clean: 'Textiles', progress: 100 },
            { field: 'Districts', raw: 'LHR', clean: 'Lahore', progress: 100 },
          ].map((item, i) => (
            <div key={i} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-2">
                <span className="text-xs font-bold text-slate-500">{item.field}</span>
              </div>
              <div className="md:col-span-4 bg-slate-50 p-3 rounded-xl border border-slate-100 font-mono text-[10px] text-slate-400">
                {item.raw}
              </div>
              <div className="md:col-span-1 flex justify-center">
                <ArrowRight size={16} className="text-slate-300" />
              </div>
              <div className="md:col-span-4 bg-teal-50 p-3 rounded-xl border border-teal-100 font-medium text-xs text-teal-700">
                {item.clean}
              </div>
              <div className="md:col-span-1 text-right">
                <span className="text-[10px] font-bold text-teal-600">{item.progress}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Duplicate Detection Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900">Duplicate Detection Panel</h3>
            <button className="text-xs font-bold text-teal-600 hover:underline">View All Clusters</button>
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold text-amber-700 uppercase tracking-widest">Cluster ID: DUP-00{i+1}</span>
                  <span className="px-2 py-0.5 bg-amber-200 text-amber-800 text-[10px] font-bold rounded">98% Match</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600">Unit A: Sialkot Sports Co.</span>
                    <span className="text-slate-400 font-mono">ID: 10234</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600">Unit B: Sialkot Sports Company</span>
                    <span className="text-slate-400 font-mono">ID: 45921</span>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <button className="flex-1 py-1.5 bg-white border border-amber-200 text-amber-700 text-[10px] font-bold rounded-lg hover:bg-amber-100 transition-all">Merge Records</button>
                  <button className="flex-1 py-1.5 bg-amber-600 text-white text-[10px] font-bold rounded-lg hover:bg-amber-700 transition-all">Mark Unique</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Cleansing Status Log</h3>
          <div className="space-y-4">
            {[
              { action: 'Standardization', target: 'Lahore District (12k records)', status: 'Completed', time: '2 mins ago' },
              { action: 'De-duplication', target: 'Textile Sector', status: 'In Progress', time: 'Active' },
              { action: 'Validation', target: 'Contact Numbers', status: 'Pending', time: 'Scheduled' },
              { action: 'GIS Geocoding', target: 'Baseline Directory', status: 'Completed', time: '1 hour ago' },
            ].map((log, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center",
                    log.status === 'Completed' ? "bg-emerald-100 text-emerald-600" : 
                    log.status === 'In Progress' ? "bg-blue-100 text-blue-600" : "bg-slate-200 text-slate-500"
                  )}>
                    <BarChart3 size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">{log.action}</p>
                    <p className="text-[10px] text-slate-500">{log.target}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={cn(
                    "text-[10px] font-bold uppercase tracking-wider",
                    log.status === 'Completed' ? "text-emerald-600" : 
                    log.status === 'In Progress' ? "text-blue-600" : "text-slate-400"
                  )}>{log.status}</p>
                  <p className="text-[10px] text-slate-400 mt-1">{log.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataCleansing;

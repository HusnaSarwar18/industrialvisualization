import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  Activity, 
  Users, 
  MapPin, 
  AlertCircle, 
  CheckCircle2, 
  TrendingUp, 
  Clock,
  Filter,
  Download,
  LayoutDashboard,
  Settings,
  PieChart as PieIcon
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { cn } from '../lib/utils';

const districtProgress = [
  { name: 'Lahore', progress: 85, target: 100 },
  { name: 'Faisalabad', progress: 72, target: 100 },
  { name: 'Sialkot', progress: 91, target: 100 },
  { name: 'Gujranwala', progress: 64, target: 100 },
  { name: 'Multan', progress: 48, target: 100 },
  { name: 'Rawalpindi', progress: 55, target: 100 },
];

const productivityData = [
  { time: '08:00', submissions: 120 },
  { time: '10:00', submissions: 450 },
  { time: '12:00', submissions: 820 },
  { time: '14:00', submissions: 1100 },
  { time: '16:00', submissions: 950 },
  { time: '18:00', submissions: 300 },
];

const sectorMix = [
  { name: 'Textiles', value: 45 },
  { name: 'Leather', value: 15 },
  { name: 'Surgical', value: 10 },
  { name: 'Sports', value: 12 },
  { name: 'Others', value: 18 },
];

const COLORS = ['#0D9488', '#0284C7', '#4F46E5', '#7C3AED', '#64748B'];

const MonitoringDashboard = () => {
  const [activeTab, setActiveTab] = useState<'management' | 'operations' | 'policy'>('management');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Real-Time Monitoring Dashboards</h2>
          <p className="text-slate-500 text-sm">Live visibility into census progress, field operations, and emerging industrial insights.</p>
        </div>
        <div className="flex bg-white border border-slate-200 rounded-2xl p-1 shadow-sm">
          {[
            { id: 'management', name: 'Management', icon: LayoutDashboard },
            { id: 'operations', name: 'Operations', icon: Activity },
            { id: 'policy', name: 'Policy View', icon: PieIcon },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all",
                activeTab === tab.id 
                  ? "bg-teal-600 text-white shadow-lg shadow-teal-600/20" 
                  : "text-slate-500 hover:bg-slate-50"
              )}
            >
              <tab.icon size={16} />
              {tab.name}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'management' && (
          <motion.div 
            key="management"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            {/* Management KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Overall Progress', value: '64.2%', trend: '+4.5%', icon: TrendingUp, color: 'text-teal-600', bg: 'bg-teal-50' },
                { label: 'Total Verified', value: '44,940', trend: '+1,240', icon: CheckCircle2, color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: 'Pending Units', value: '25,060', trend: '-2.1%', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
                { label: 'Lagging Districts', value: '04', trend: 'Critical', icon: AlertCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
              ].map((kpi, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div className={cn("p-2.5 rounded-xl", kpi.bg)}>
                      <kpi.icon size={20} className={kpi.color} />
                    </div>
                    <span className={cn("text-[10px] font-bold px-2 py-1 rounded-md", kpi.bg, kpi.color)}>
                      {kpi.trend}
                    </span>
                  </div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{kpi.label}</p>
                  <h3 className="text-2xl font-bold text-slate-900 mt-1">{kpi.value}</h3>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-6">District-wise Progress Tracking</h3>
                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={districtProgress}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      />
                      <Bar dataKey="progress" fill="#0D9488" radius={[6, 6, 0, 0]} barSize={40} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Regional Performance</h3>
                <div className="space-y-8">
                  {[
                    { region: 'Central Punjab', progress: 78, color: 'bg-teal-500' },
                    { region: 'North Punjab', progress: 52, color: 'bg-blue-500' },
                    { region: 'South Punjab', progress: 34, color: 'bg-amber-500' },
                  ].map((r, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-700">{r.region}</span>
                        <span className="text-slate-500">{r.progress}%</span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${r.progress}%` }}
                          className={cn("h-full rounded-full", r.color)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-12 p-4 bg-slate-900 rounded-2xl text-white">
                  <p className="text-[10px] font-bold text-teal-400 uppercase tracking-widest mb-2">Executive Summary</p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Overall census is on track for June completion. Central Region is outperforming targets, while South requires additional resources.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'operations' && (
          <motion.div 
            key="operations"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-lg font-bold text-slate-900">Live Submission Velocity</h3>
                  <div className="flex items-center gap-2 text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full">
                    <Activity size={14} />
                    Current: 840 / hr
                  </div>
                </div>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={productivityData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                      <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      />
                      <Line type="monotone" dataKey="submissions" stroke="#0284C7" strokeWidth={3} dot={{ r: 4, fill: '#0284C7' }} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Field Bottlenecks</h3>
                <div className="space-y-4">
                  {[
                    { issue: 'Sync Failures', count: 42, severity: 'Medium' },
                    { issue: 'GPS Mismatch', count: 18, severity: 'High' },
                    { issue: 'Validation Errors', count: 156, severity: 'Low' },
                    { issue: 'Revisit Queue', count: 89, severity: 'Medium' },
                  ].map((b, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <div>
                        <p className="text-sm font-bold text-slate-800">{b.issue}</p>
                        <p className="text-[10px] text-slate-500">{b.count} active cases</p>
                      </div>
                      <span className={cn(
                        "px-2 py-0.5 text-[8px] font-bold rounded uppercase",
                        b.severity === 'High' ? "bg-rose-100 text-rose-700" : 
                        b.severity === 'Medium' ? "bg-amber-100 text-amber-700" : "bg-blue-100 text-blue-700"
                      )}>
                        {b.severity}
                      </span>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-6 py-3 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition-all">
                  Open Operations Control Room
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'policy' && (
          <motion.div 
            key="policy"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Industrial Sector Composition</h3>
                <div className="h-[300px] flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={sectorMix}
                        innerRadius={80}
                        outerRadius={110}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {sectorMix.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  {sectorMix.map((s, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                      <span className="text-xs text-slate-600">{s.name} ({s.value}%)</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Policy Insights Preview</h3>
                <div className="space-y-6">
                  <div className="p-5 bg-teal-50 rounded-2xl border border-teal-100">
                    <h4 className="text-sm font-bold text-teal-900 mb-2">Textile Cluster Opportunity</h4>
                    <p className="text-xs text-teal-700 leading-relaxed">
                      Faisalabad and Lahore show a 15% overlap in supply chain components, suggesting a potential for a combined Special Economic Zone.
                    </p>
                  </div>
                  <div className="p-5 bg-blue-50 rounded-2xl border border-blue-100">
                    <h4 className="text-sm font-bold text-blue-900 mb-2">Workforce Distribution</h4>
                    <p className="text-xs text-blue-700 leading-relaxed">
                      Sialkot has the highest concentration of skilled workforce in the surgical sector, requiring specialized vocational training centers.
                    </p>
                  </div>
                  <div className="p-5 bg-indigo-50 rounded-2xl border border-indigo-100">
                    <h4 className="text-sm font-bold text-indigo-900 mb-2">Export Potential</h4>
                    <p className="text-xs text-indigo-700 leading-relaxed">
                      Sports goods sector in Sialkot is operating at 75% capacity, indicating a need for export-oriented infrastructure support.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

import { AnimatePresence } from 'framer-motion';

export default MonitoringDashboard;

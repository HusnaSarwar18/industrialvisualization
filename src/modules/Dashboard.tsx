import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Users, 
  MapPin, 
  Layers, 
  ArrowRight, 
  Database, 
  Smartphone, 
  CheckCircle2, 
  Globe,
  Activity,
  ShieldCheck,
  Network,
  BarChart3
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { cn } from '../lib/utils';
import { REQUIRED_DAILY, RECOMMENDED_STAFFING, TOTAL_UNITS, TOTAL_DISTRICTS, TEAMS_MATH_MIN, TOTAL_FIELD_DAYS, ASSIGNMENT_DURATION_MONTHS, FIELD_MONTHS } from '../operationalModel';

const data = [
  { name: 'Raw', value: 70000 },
  { name: 'Cleansed', value: 62000 },
  { name: 'Assigned', value: 45000 },
  { name: 'Verified', value: 28000 },
];

const timelineData = [
  { month: 'Jan', progress: 10 },
  { month: 'Feb', progress: 25 },
  { month: 'Mar', progress: 45 },
  { month: 'Apr', progress: 60 },
  { month: 'May', progress: 85 },
  { month: 'Jun', progress: 100 },
];

const StatCard = ({ title, value, subtitle, icon: Icon, color }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4"
  >
    <div className="flex items-center justify-between">
      <div className={cn("p-3 rounded-xl", color)}>
        <Icon size={24} className="text-white" />
      </div>
      <div className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md text-[10px] font-bold">
        <TrendingUp size={12} />
        <span>+12.5%</span>
      </div>
    </div>
    <div>
      <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">{title}</p>
      <h3 className="text-3xl font-bold text-slate-900 mt-1">{value}</h3>
      <p className="text-slate-400 text-[10px] mt-1">{subtitle}</p>
    </div>
  </motion.div>
);

const Dashboard = () => {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0F172A] rounded-3xl p-10 text-white shadow-2xl">
        <div className="relative z-10 max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/20 border border-teal-500/30 rounded-full text-teal-400 text-[10px] font-bold uppercase tracking-widest mb-6"
          >
            <Activity size={12} />
            Industrial Intelligence Platform
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl font-bold leading-tight mb-4"
          >
            Mapping of Manufacturing Industries in Punjab
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg mb-8 leading-relaxed"
          >
            From directory records to a GIS-enabled industrial census execution platform. 
            Empowering evidence-based policy formulation through 100% field verification.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <button className="px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-teal-500/20">
              Explore Directory Baseline
              <ArrowRight size={18} />
            </button>
            <button className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-all border border-white/10 backdrop-blur-sm">
              View Field Workflow
            </button>
          </motion.div>
        </div>
        
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
          <div className="absolute top-10 right-10 w-64 h-64 bg-teal-500 rounded-full blur-[100px]" />
          <div className="absolute bottom-10 right-40 w-80 h-80 bg-blue-600 rounded-full blur-[120px]" />
        </div>
      </section>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Industrial Universe" 
          value={TOTAL_UNITS.toLocaleString()} 
          subtitle="Units across Punjab (census target)" 
          icon={Layers} 
          color="bg-blue-600"
        />
        <StatCard 
          title="Required daily output" 
          value={REQUIRED_DAILY.toLocaleString()} 
          subtitle={`Surveys/day province-wide (${TOTAL_FIELD_DAYS} field days)`} 
          icon={BarChart3} 
          color="bg-teal-500"
        />
        <StatCard 
          title="Recommended teams" 
          value={String(RECOMMENDED_STAFFING.teams)} 
          subtitle={`${RECOMMENDED_STAFFING.totalProject} total project staff`} 
          icon={Users} 
          color="bg-indigo-600"
        />
        <StatCard 
          title="Districts" 
          value={String(TOTAL_DISTRICTS)} 
          subtitle="3 regions, pooled deployment" 
          icon={MapPin} 
          color="bg-slate-800"
        />
      </div>

      {/* Field strategy at a glance */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 text-white border border-slate-700 shadow-xl">
        <div className="flex items-center gap-2 mb-4">
          <ShieldCheck size={20} className="text-teal-400" />
          <h3 className="text-lg font-bold">Verified field strategy</h3>
        </div>
        <p className="text-slate-300 text-sm mb-4 max-w-3xl">
          Teams = 70,000 ÷ ({TOTAL_FIELD_DAYS} × 6 × 4) = {TEAMS_MATH_MIN} teams (math minimum). Recommendation: <strong className="text-teal-400">{RECOMMENDED_STAFFING.teams} teams</strong> ({RECOMMENDED_STAFFING.enumerators} enumerators, {RECOMMENDED_STAFFING.supervisors} supervisors, {RECOMMENDED_STAFFING.qa} QA, {RECOMMENDED_STAFFING.itMis} IT/MIS, 3 regional managers, 3 PMU) for buffer against nonresponse, revisits, and difficult districts. Per TOR: {FIELD_MONTHS}-month full-scale survey; {ASSIGNMENT_DURATION_MONTHS} months total consultancy.
        </p>
        <div className="flex flex-wrap gap-6 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          <span>{REQUIRED_DAILY} surveys/day required</span>
          <span>{RECOMMENDED_STAFFING.dailyOutput} surveys/day with 18 teams</span>
          <span>{FIELD_MONTHS} months full-scale survey · {ASSIGNMENT_DURATION_MONTHS} months total assignment</span>
        </div>
      </section>

      {/* Visual Execution Pipeline */}
      <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h3 className="text-xl font-bold text-slate-900">Execution Pipeline</h3>
            <p className="text-slate-500 text-sm">The journey from raw data to strategic policy insights</p>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-teal-600 bg-teal-50 px-3 py-1.5 rounded-full">
            <Activity size={14} />
            Live Process Flow
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 relative">
          {[
            { name: 'Directory Data', icon: Database, desc: 'Ingestion of administrative records' },
            { name: 'Cleansing', icon: ShieldCheck, desc: 'Standardization & de-duplication' },
            { name: 'Field Verification', icon: Smartphone, desc: 'Mobile-based census collection' },
            { name: 'Central DB', icon: Network, desc: 'Single source of truth' },
            { name: 'GIS Intelligence', icon: Globe, desc: 'Spatial mapping & clustering' },
            { name: 'Policy Insights', icon: BarChart3, desc: 'Evidence-based decisions' },
          ].map((step, i) => (
            <div key={i} className="flex flex-col items-center text-center group relative">
              <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-4 transition-all group-hover:bg-teal-500 group-hover:text-white group-hover:shadow-lg group-hover:shadow-teal-500/20">
                <step.icon size={28} className="text-slate-400 group-hover:text-white" />
              </div>
              <h4 className="text-sm font-bold text-slate-800 mb-1">{step.name}</h4>
              <p className="text-[10px] text-slate-400 leading-tight px-2">{step.desc}</p>
              
              {i < 5 && (
                <div className="hidden lg:block absolute top-8 left-[calc(50%+32px)] w-[calc(100%-64px)] h-[2px] bg-slate-100" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Data Maturation Funnel</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  cursor={{ fill: '#F8FAFC' }}
                />
                <Bar dataKey="value" fill="#0D9488" radius={[8, 8, 0, 0]} barSize={60} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Project Rollout Velocity</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineData}>
                <defs>
                  <linearGradient id="colorProgress" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0D9488" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0D9488" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="progress" stroke="#0D9488" strokeWidth={3} fillOpacity={1} fill="url(#colorProgress)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

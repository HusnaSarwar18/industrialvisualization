import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Map as MapIcon, 
  Users, 
  Clock, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  BarChart3, 
  Calculator, 
  Calendar, 
  ChevronRight, 
  Info, 
  ArrowRight, 
  Truck, 
  Navigation, 
  LayoutGrid, 
  Briefcase, 
  UserPlus, 
  AlertCircle,
  CheckCircle2,
  Search,
  Settings,
  Maximize2,
  Filter,
  Monitor,
  Smartphone
} from 'lucide-react';
import { cn } from '../lib/utils';
import {
  TOTAL_UNITS,
  TOTAL_DISTRICTS,
  TOTAL_FIELD_DAYS,
  FIELD_MONTHS,
  REQUIRED_DAILY,
  SURVEYS_PER_ENUMERATOR_DAY_PLANNING,
  ENUMERATORS_PER_TEAM,
  SURVEYS_PER_TEAM_DAY_PLANNING,
  TEAMS_MATH_MIN,
  REGION_NAMES,
  PRODUCTIVITY_SCENARIOS,
  STAFFING_MODELS,
  RECOMMENDED_STAFFING,
  DISTRICT_LOADS,
  TIMELINE_PHASES,
  calcStaffingFromTarget,
  teamsRequired,
} from '../operationalModel';
import type { DistrictLoad } from '../operationalModel';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
} from 'recharts';

const CoverageCommandCenter = () => {
  const [activeTab, setActiveTab] = useState('strategy');
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictLoad>(DISTRICT_LOADS[0]);
  const [selectedModel, setSelectedModel] = useState(STAFFING_MODELS[2]); // 18-team recommended
  
  // Simulator State (throughput model)
  const [travelTime, setTravelTime] = useState(45);
  const [interSiteTime, setInterSiteTime] = useState(20);
  const [interviewTime, setInterviewTime] = useState(25);
  const [workingHours, setWorkingHours] = useState(8);

  // Calculator State (verified formula: 26 working days/month)
  const [calcUnits, setCalcUnits] = useState(TOTAL_UNITS);
  const [calcMonths, setCalcMonths] = useState(FIELD_MONTHS); // TOR Phase 3: 7 months full-scale survey
  
  const productivity = useMemo(() => {
    const totalMins = workingHours * 60;
    const availableMins = totalMins - travelTime - 30;
    const timePerUnit = interSiteTime + interviewTime;
    const unitsPerDay = Math.floor(availableMins / timePerUnit);
    return Math.max(0, unitsPerDay);
  }, [travelTime, interSiteTime, interviewTime, workingHours]);

  const calcResults = useMemo(() => {
    const { teams, enumerators, supervisors } = calcStaffingFromTarget(
      calcUnits,
      calcMonths,
      productivity > 0 ? productivity : SURVEYS_PER_ENUMERATOR_DAY_PLANNING
    );
    return { teams, enumerators, supervisors };
  }, [calcUnits, calcMonths, productivity]);

  return (
    <div className="space-y-8 pb-20">
      {/* Module Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">District Coverage & Team Composition Command Center</h2>
          <p className="text-slate-500 text-sm mt-1">Strategic execution modeling for 100% province-wide industrial census coverage.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
            {['strategy', 'teams', 'productivity', 'roadmap'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all",
                  activeTab === tab ? "bg-white text-teal-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'strategy' && (
          <motion.div 
            key="strategy"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            {/* 1. Coverage Strategy Overview */}
            <div className="bg-[#0F172A] rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl">
              <div className="relative z-10 max-w-4xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/20 border border-teal-500/30 rounded-full text-teal-400 text-[10px] font-bold uppercase tracking-widest mb-6">
                  <ShieldCheck size={12} />
                  Execution Strategy
                </div>
                <h1 className="text-4xl font-bold mb-6 leading-tight">41-District Coverage Execution Model</h1>
                <p className="text-slate-400 text-lg leading-relaxed mb-6">
                  Coverage is driven by concurrent deployment, not sequential rollout. Team composition is sized using district-wise load, spatial spread, revisit risk, and quality-control requirements.
                </p>
                <p className="text-slate-500 text-xs italic mb-10">
                  * This operational scenario is presented for implementation planning visualization. Formal TOR references may reflect a broader total consultancy duration including inception, pilot, full-scale survey, analysis, reporting, and close-out.
                </p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                  {[
                    { label: 'Districts', value: String(TOTAL_DISTRICTS), sub: 'Province-wide' },
                    { label: 'Regions', value: '03', sub: REGION_NAMES.join(', ') },
                    { label: 'Universe', value: `${(TOTAL_UNITS / 1000).toFixed(0)}K`, sub: 'Industrial Units' },
                    { label: 'Full-scale survey', value: `${FIELD_MONTHS} mo`, sub: `${TOTAL_FIELD_DAYS} field days` },
                  ].map((stat, i) => (
                    <div key={i} className="space-y-1">
                      <p className="text-3xl font-bold text-white">{stat.value}</p>
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{stat.label}</p>
                      <p className="text-[10px] text-slate-400">{stat.sub}</p>
                    </div>
                  ))}
                </div>

                {/* Mathematical verification */}
                <div className="p-6 mb-8 bg-white/5 rounded-2xl border border-teal-500/20">
                  <p className="text-[10px] font-bold text-teal-400 uppercase tracking-widest mb-3">Verified formula</p>
                  <p className="text-slate-300 text-sm font-mono mb-1">Required daily = 70,000 ÷ {TOTAL_FIELD_DAYS} = <span className="text-white font-bold">{REQUIRED_DAILY}</span> surveys/day</p>
                  <p className="text-slate-300 text-sm font-mono mb-1">Teams = 70,000 ÷ ({TOTAL_FIELD_DAYS} × 6 × 4) = <span className="text-white font-bold">{TEAMS_MATH_MIN}</span> teams (math minimum)</p>
                  <p className="text-slate-400 text-xs mt-2">Recommendation: 18 teams with buffer for revisits, QA, and nonresponse.</p>
                </div>

                {/* Execution Logic Ribbon */}
                <div className="flex flex-wrap items-center gap-4 p-6 bg-white/5 rounded-3xl border border-white/10">
                  {[
                    'District Inventory',
                    'Workload Estimate',
                    'Team Allocation',
                    'Daily Coverage',
                    'Dashboard Monitoring',
                    'Lag Alerts',
                    'Redeployment',
                    'Completion'
                  ].map((step, i) => (
                    <React.Fragment key={i}>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-teal-500/20 flex items-center justify-center text-teal-400 text-[10px] font-bold border border-teal-500/30">
                          {i + 1}
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">{step}</span>
                      </div>
                      {i < 7 && <ChevronRight size={14} className="text-slate-600" />}
                    </React.Fragment>
                  ))}
                </div>
              </div>
              
              {/* Decorative Background */}
              <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-teal-500 to-blue-600 blur-[120px]" />
              </div>
            </div>

            {/* 2. Punjab District Coverage Map */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 bg-white rounded-[3rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Punjab Spatial Workload Map</h3>
                    <p className="text-xs text-slate-500 mt-1">District color intensity represents estimated industrial unit load.</p>
                    <p className="text-[10px] text-slate-400 italic mt-1">Illustrative planning assumptions for operational simulation</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-slate-100 rounded-full" />
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Low</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-teal-600 rounded-full" />
                      <span className="text-[10px] font-bold text-slate-400 uppercase">High</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 bg-slate-50 relative p-8 flex items-center justify-center min-h-[500px]">
                  {/* Simplified SVG Map Representation — 41 districts by load */}
                  <div className="relative w-full max-w-md aspect-[3/4] bg-white/50 rounded-[2rem] border border-slate-200 shadow-inner overflow-hidden">
                    <div className="absolute inset-0 grid grid-cols-5 grid-rows-8 gap-1 p-4">
                      {DISTRICT_LOADS.slice(0, 40).map((district) => {
                        const intensity = district.loadCategory === 'high' ? 'bg-teal-700' : 
                                         district.loadCategory === 'medium' ? 'bg-teal-500' : 'bg-teal-100';
                        return (
                          <motion.div
                            key={district.id}
                            whileHover={{ scale: 1.05, zIndex: 10 }}
                            onClick={() => setSelectedDistrict(district)}
                            className={cn(
                              "rounded-lg cursor-pointer transition-all border border-white/50 shadow-sm flex items-center justify-center text-[8px] font-bold text-white/0 hover:text-white",
                              intensity,
                              selectedDistrict.id === district.id && "ring-4 ring-teal-600/20 border-teal-600"
                            )}
                          >
                            {district.name[0]}
                          </motion.div>
                        );
                      })}
                    </div>
                    
                    {/* Region Labels */}
                    <div className="absolute top-10 left-10 text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] rotate-[-45deg]">North</div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Central</div>
                    <div className="absolute bottom-10 right-10 text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] rotate-[-45deg]">South</div>
                  </div>

                  {/* Selected district card */}
                  <div className="absolute bottom-10 right-10 w-64 bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-lg font-bold text-slate-900">{selectedDistrict.name}</h4>
                      <span className="px-2 py-0.5 bg-slate-100 text-[10px] font-bold text-slate-500 rounded uppercase">{selectedDistrict.region}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Est. Units</p>
                        <p className="text-sm font-bold text-slate-900">{selectedDistrict.units.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Load</p>
                        <p className={cn(
                          "text-sm font-bold capitalize",
                          selectedDistrict.loadCategory === 'high' ? "text-rose-600" : selectedDistrict.loadCategory === 'medium' ? "text-amber-600" : "text-emerald-600"
                        )}>{selectedDistrict.loadCategory}</p>
                      </div>
                    </div>
                    <div className="pt-4 border-t border-slate-100">
                      <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase mb-2">
                        <span>Est. days (pooled)</span>
                        <span className="text-teal-600">{selectedDistrict.estDays}</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-teal-500" style={{ width: `${Math.min(100, (selectedDistrict.estDays / 95) * 100)}%` }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* District Execution Panel */}
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-8">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">District Execution Profile</h3>
                  <p className="text-[10px] text-slate-400 italic mb-6">Illustrative planning assumptions for operational simulation</p>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-teal-600">
                        <MapIcon size={24} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Selected District</p>
                        <p className="text-lg font-bold text-slate-900">{selectedDistrict.name}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 border border-slate-100 rounded-2xl">
                        <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Load category</p>
                        <p className="text-sm font-bold text-slate-800 capitalize">{selectedDistrict.loadCategory}</p>
                      </div>
                      <div className="p-4 border border-slate-100 rounded-2xl">
                        <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Pooled teams</p>
                        <p className="text-sm font-bold text-teal-600">{selectedDistrict.teamsAllocated} team(s)</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-500">Est. days (pooled)</span>
                        <span className="text-sm font-bold text-slate-900">{selectedDistrict.estDays} days</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-500">Province daily target</span>
                        <span className="text-sm font-bold text-teal-600">{REQUIRED_DAILY} surveys/day</span>
                      </div>
                    </div>

                    {selectedDistrict.loadCategory === 'high' && (
                      <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl">
                        <div className="flex items-center gap-2 text-rose-600 mb-2">
                          <AlertCircle size={16} />
                          <span className="text-[10px] font-bold uppercase tracking-widest">Priority district</span>
                        </div>
                        <p className="text-[10px] text-rose-700 leading-relaxed">
                          High-load district: deploy multiple teams early; redeploy to medium/low when near closure.
                        </p>
                      </div>
                    )}

                    <button className="w-full py-4 bg-slate-900 text-white text-xs font-bold rounded-2xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                      View Detailed Micro-Plan
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>

                <div className="bg-teal-600 rounded-[2.5rem] p-8 text-white shadow-lg shadow-teal-600/20">
                  <h4 className="text-sm font-bold uppercase tracking-widest mb-4">Regional Summary</h4>
                  <div className="space-y-4">
                    <div className="flex justify-between items-end">
                      <p className="text-xs text-teal-100">Central Punjab</p>
                      <p className="text-xl font-bold">32,400 Units</p>
                    </div>
                    <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden">
                      <div className="h-full bg-white" style={{ width: '65%' }} />
                    </div>
                    <div className="flex justify-between items-center text-[10px] font-bold text-teal-100">
                      <span>45% of Province</span>
                      <span>12 Districts</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'teams' && (
          <motion.div 
            key="teams"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            {/* 3. Team Composition Visualizer */}
            <div className="bg-white rounded-[3rem] border border-slate-200 shadow-sm p-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">Team Composition Visualizer</h3>
                  <p className="text-slate-500 text-sm mt-1">Hierarchical structure for core management and field execution teams.</p>
                  <p className="text-[10px] text-slate-400 italic mt-1">Illustrative planning assumptions for operational simulation</p>
                </div>
                <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                  {STAFFING_MODELS.map((model) => (
                    <button
                      key={model.id}
                      onClick={() => setSelectedModel(model)}
                      className={cn(
                        "px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all",
                        selectedModel.id === model.id ? "bg-white text-teal-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
                      )}
                    >
                      {model.teams} teams
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Org Chart Visual */}
                <div className="lg:col-span-8 bg-slate-50 rounded-[2.5rem] p-10 relative overflow-hidden flex flex-col items-center">
                  {/* Management Layer */}
                  <div className="relative z-10 flex flex-col items-center space-y-8 w-full">
                    <div className="p-4 bg-slate-900 text-white rounded-2xl shadow-xl border border-white/10 w-48 text-center">
                      <p className="text-[8px] font-bold text-slate-500 uppercase mb-1">Project Director</p>
                      <p className="text-xs font-bold">PMU Lead</p>
                    </div>
                    
                    <div className="w-[1px] h-8 bg-slate-300" />
                    
                    <div className="flex justify-center gap-8 w-full">
                      {[1, 2, 3].map((_, i) => (
                        <div key={i} className="flex flex-col items-center">
                          <div className="p-3 bg-white border border-slate-200 rounded-xl shadow-sm w-36 text-center">
                            <p className="text-[8px] font-bold text-slate-400 uppercase mb-1">Regional Manager</p>
                            <p className="text-[10px] font-bold text-slate-800">{['North', 'Central', 'South'][i]}</p>
                          </div>
                          <div className="w-[1px] h-6 bg-slate-200" />
                          <div className="flex gap-2">
                            <div className="p-2 bg-slate-100 border border-slate-200 rounded-lg w-24 text-center">
                              <p className="text-[8px] font-bold text-slate-400 uppercase">Supervisor</p>
                              <p className="text-[8px] text-slate-500 italic">1 per 4 Enum</p>
                            </div>
                            <div className="p-2 bg-teal-50 border border-teal-100 rounded-lg w-24 text-center">
                              <p className="text-[8px] font-bold text-teal-600 uppercase">QA / Support</p>
                              <p className="text-[8px] text-teal-500 italic">Back-check & validation</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="w-full h-[1px] bg-slate-200 mt-4" />

                    {/* Field Layer */}
                    <div className="grid grid-cols-4 gap-4 w-full pt-8">
                      {[
                        { label: 'Enumerators', count: selectedModel.enumerators, icon: Users, color: 'text-teal-600', bg: 'bg-teal-50' },
                        { label: 'Supervisors', count: selectedModel.supervisors, icon: Briefcase, color: 'text-blue-600', bg: 'bg-blue-50' },
                        { label: 'QA', count: selectedModel.qa, icon: ShieldCheck, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                        { label: 'IT/MIS', count: selectedModel.itMis, icon: Monitor, color: 'text-slate-600', bg: 'bg-slate-100' },
                      ].map((group, i) => (
                        <div key={i} className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm flex flex-col items-center text-center">
                          <div className={cn("p-2 rounded-lg mb-2", group.bg)}>
                            <group.icon size={16} className={group.color} />
                          </div>
                          <p className="text-[10px] font-bold text-slate-900">{group.count}</p>
                          <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">{group.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Connecting Lines (Simplified) */}
                  <div className="absolute inset-0 pointer-events-none opacity-10">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] border-2 border-dashed border-slate-400 rounded-full" />
                  </div>
                </div>

                {/* Model Stats */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="p-8 bg-slate-900 rounded-[2.5rem] text-white space-y-8">
                    <div>
                      <h4 className="text-lg font-bold">{selectedModel.teams}-team model</h4>
                      <p className="text-xs text-slate-400 mt-1">Verified operational capacity and resource requirements.</p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-400">Total project staff</span>
                        <span className="text-lg font-bold">{selectedModel.totalProject}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-400">Daily output (24/team)</span>
                        <span className="text-lg font-bold text-teal-400">{selectedModel.dailyOutput.toLocaleString()} surveys</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-400">Est. duration</span>
                        <span className="text-lg font-bold">7 months</span>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-white/10">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Risk level</span>
                        <span className={cn(
                          "text-[10px] font-bold uppercase",
                          selectedModel.riskLevel === 'Low' ? "text-emerald-400" : 
                          selectedModel.riskLevel === 'Moderate' ? "text-blue-400" : "text-rose-400"
                        )}>{selectedModel.riskLevel}</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                        <div className={cn(
                          "h-full",
                          selectedModel.riskLevel === 'Low' ? "bg-emerald-500" : 
                          selectedModel.riskLevel === 'Moderate' ? "bg-blue-500" : "bg-rose-500"
                        )} style={{ width: selectedModel.riskLevel === 'Low' ? '95%' : selectedModel.riskLevel === 'Moderate' ? '75%' : '45%' }} />
                      </div>
                    </div>

                    <button className="w-full py-4 bg-teal-600 text-white text-xs font-bold rounded-2xl hover:bg-teal-700 transition-all shadow-lg shadow-teal-600/20">
                      Export Staffing Plan
                    </button>
                  </div>

                  <div className="p-8 bg-white rounded-[2.5rem] border border-slate-200 shadow-sm space-y-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-teal-50 text-teal-600 rounded-lg">
                        <Calculator size={18} />
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Requirement Calculator</h4>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Target Universe Size</label>
                        <div className="relative">
                          <input 
                            type="number" 
                            value={calcUnits} 
                            onChange={(e) => setCalcUnits(Number(e.target.value))}
                            className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                          />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">UNITS</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Target Duration (Months)</label>
                        <div className="relative">
                          <input 
                            type="number" 
                            value={calcMonths} 
                            onChange={(e) => setCalcMonths(Number(e.target.value))}
                            className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                          />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">MONTHS</span>
                        </div>
                      </div>

                      <p className="text-[10px] text-slate-500 italic">Formula: Teams = Units ÷ (Months × 26 × surveys/enum/day × 4).</p>
                      <div className="pt-4 grid grid-cols-3 gap-2">
                        <div className="p-3 bg-teal-50 rounded-2xl border border-teal-100">
                          <p className="text-[8px] font-bold text-teal-600 uppercase mb-1">Teams</p>
                          <p className="text-lg font-bold text-teal-900">{calcResults.teams}</p>
                        </div>
                        <div className="p-3 bg-teal-50 rounded-2xl border border-teal-100">
                          <p className="text-[8px] font-bold text-teal-600 uppercase mb-1">Enumerators</p>
                          <p className="text-lg font-bold text-teal-900">{calcResults.enumerators}</p>
                        </div>
                        <div className="p-3 bg-blue-50 rounded-2xl border border-blue-100">
                          <p className="text-[8px] font-bold text-blue-600 uppercase mb-1">Supervisors</p>
                          <p className="text-lg font-bold text-blue-900">{calcResults.supervisors}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 11. Comparison Views */}
              <div className="mt-12 bg-white rounded-[3rem] border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-slate-100">
                  <h3 className="text-xl font-bold text-slate-900">Coverage Model Comparison</h3>
                  <p className="text-slate-500 text-sm mt-1">Side-by-side analysis of different execution scenarios.</p>
                  <p className="text-[10px] text-slate-400 italic mt-1">Illustrative planning assumptions for operational simulation</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50">
                        <th className="p-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-100">Model Name</th>
                        <th className="p-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-100">Staffing</th>
                        <th className="p-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-100">Daily Capacity</th>
                        <th className="p-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-100">Duration</th>
                        <th className="p-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-100">Risk Profile</th>
                        <th className="p-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-100">Cost Model</th>
                      </tr>
                    </thead>
                    <tbody>
                      {STAFFING_MODELS.map((model) => (
                        <tr key={model.id} className={cn(
                          "transition-colors",
                          selectedModel.id === model.id ? "bg-teal-50/30" : "hover:bg-slate-50"
                        )}>
                          <td className="p-6">
                            <div className="flex items-center gap-3">
                              <div className={cn(
                                "w-2 h-2 rounded-full",
                                model.teams === 15 ? "bg-amber-500" : model.teams === 16 ? "bg-blue-500" : "bg-teal-500"
                              )} />
                              <span className="text-sm font-bold text-slate-900">{model.teams} teams (recommended: 18)</span>
                            </div>
                          </td>
                          <td className="p-6 text-sm text-slate-600">{model.enumerators} enum, {model.supervisors} sup</td>
                          <td className="p-6 text-sm font-bold text-slate-900">{model.dailyOutput.toLocaleString()} / day</td>
                          <td className="p-6 text-sm font-bold text-slate-900">7 months</td>
                          <td className="p-6">
                            <span className={cn(
                              "px-2 py-1 rounded text-[10px] font-bold uppercase",
                              model.riskLevel === 'High' ? "bg-rose-100 text-rose-700" : 
                              model.riskLevel === 'Moderate' ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
                            )}>{model.riskLevel}</span>
                          </td>
                          <td className="p-6 text-sm font-bold text-slate-600">{model.teams === 15 ? 'Optimized' : model.teams === 16 ? 'Standard' : 'Premium'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'productivity' && (
          <motion.div 
            key="productivity"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            {/* Productivity scenarios (verified) */}
            <div className="bg-white rounded-[3rem] border border-slate-200 shadow-sm p-8">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Productivity scenarios</h3>
              <p className="text-slate-500 text-sm mb-6">Effective surveys per enumerator per day after nonresponse, travel, and revisits. Target: {REQUIRED_DAILY} surveys/day province-wide.</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {PRODUCTIVITY_SCENARIOS.map((s) => (
                  <div
                    key={s.id}
                    className={cn(
                      "p-6 rounded-2xl border-2 transition-all",
                      s.id === 'practical'
                        ? "border-teal-500 bg-teal-50/50"
                        : "border-slate-100 bg-white hover:border-slate-200"
                    )}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-bold text-slate-800">{s.name}</span>
                      {s.id === 'practical' && (
                        <span className="px-2 py-0.5 bg-teal-600 text-white text-[10px] font-bold rounded uppercase">Recommended</span>
                      )}
                    </div>
                    <p className="text-2xl font-bold text-slate-900">{s.surveysPerEnumPerDay} <span className="text-sm font-medium text-slate-500">surveys/enum/day</span></p>
                    <p className="text-xs text-slate-500 mt-1">{s.surveysPerTeamPerDay} per team (4 enum)</p>
                    <p className="text-xs text-slate-600 mt-3">{s.totalOutput208Days.toLocaleString()} total with 18 teams over {TOTAL_FIELD_DAYS} days</p>
                    <div className="mt-3 flex items-center gap-2">
                      {s.targetAchievable ? (
                        <CheckCircle2 size={16} className="text-emerald-500" />
                      ) : (
                        <AlertCircle size={16} className="text-rose-500" />
                      )}
                      <span className={cn("text-[10px] font-bold", s.targetAchievable ? "text-emerald-600" : "text-rose-600")}>
                        {s.targetAchievable ? '70K achievable' : 'Short of 70K'}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-2 italic">{s.riskSummary}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Daily Productivity & Survey Throughput Engine */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Simulator Controls */}
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-8 space-y-8">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Throughput Simulator</h3>
                    <p className="text-xs text-slate-500 mt-1">Adjust assumptions to see impact on daily surveys.</p>
                    <p className="text-[10px] text-slate-400 italic mt-1">Illustrative planning assumptions for operational simulation</p>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Travel to First Unit (min)</label>
                        <span className="text-xs font-bold text-teal-600">{travelTime}m</span>
                      </div>
                      <input 
                        type="range" min="15" max="120" step="5"
                        value={travelTime} onChange={(e) => setTravelTime(Number(e.target.value))}
                        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-teal-600"
                      />
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Travel Between Units (min)</label>
                        <span className="text-xs font-bold text-teal-600">{interSiteTime}m</span>
                      </div>
                      <input 
                        type="range" min="5" max="60" step="5"
                        value={interSiteTime} onChange={(e) => setInterSiteTime(Number(e.target.value))}
                        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-teal-600"
                      />
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Interview Duration (min)</label>
                        <span className="text-xs font-bold text-teal-600">{interviewTime}m</span>
                      </div>
                      <input 
                        type="range" min="10" max="60" step="5"
                        value={interviewTime} onChange={(e) => setInterviewTime(Number(e.target.value))}
                        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-teal-600"
                      />
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Daily Working Hours</label>
                        <span className="text-xs font-bold text-teal-600">{workingHours}h</span>
                      </div>
                      <input 
                        type="range" min="6" max="12" step="1"
                        value={workingHours} onChange={(e) => setWorkingHours(Number(e.target.value))}
                        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-teal-600"
                      />
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-[10px] text-slate-400 italic">
                      * Illustrative planning assumptions for operational simulation.
                    </p>
                  </div>
                </div>
              </div>

              {/* Results & Visuals */}
              <div className="lg:col-span-8 space-y-8">
                {/* Result Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Calculated Throughput</p>
                      <h3 className="text-4xl font-bold">{productivity} <span className="text-lg font-medium text-slate-400">Units/Day</span></h3>
                      <p className="text-xs text-slate-400 mt-2">Per individual enumerator</p>
                    </div>
                    <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-bold text-slate-500 uppercase">Per team (4 enum)</p>
                        <p className="text-lg font-bold text-teal-400">{productivity * 4} surveys/day</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-bold text-slate-500 uppercase">Province need</p>
                        <p className="text-lg font-bold text-white">{REQUIRED_DAILY} / day</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-8">
                    <h4 className="text-sm font-bold text-slate-900 mb-2">Terrain/Coverage Scenarios</h4>
                    <p className="text-[10px] text-slate-400 italic mb-6">Illustrative planning assumptions for operational simulation</p>
                    <div className="space-y-4">
                      {[
                        { name: 'Dense Industrial Cluster', units: 15, travel: 'Low', color: 'bg-emerald-500', icon: LayoutGrid },
                        { name: 'Mixed District Reality', units: 10, travel: 'Moderate', color: 'bg-blue-500', icon: TrendingUp },
                        { name: 'Dispersed / Difficult', units: 6, travel: 'High', color: 'bg-rose-500', icon: Navigation },
                      ].map((scenario, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                          <div className="flex items-center gap-3">
                            <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center text-white", scenario.color)}>
                              <scenario.icon size={16} />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-slate-700">{scenario.name}</p>
                              <p className="text-[8px] text-slate-400 uppercase tracking-widest">{scenario.travel} Travel Burden</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-bold text-slate-900">{scenario.units} Units/Day</p>
                            <p className="text-[8px] text-slate-500">Per Enumerator</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 5. Time & Distance Impact Modeling */}
                <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-8">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Travel Time vs. Productive Survey Hours</h3>
                  <p className="text-[10px] text-slate-400 italic mb-8">Illustrative planning assumptions for operational simulation</p>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={[
                        { name: 'Dense', travel: 1.5, survey: 6, admin: 0.5 },
                        { name: 'Mixed', travel: 3, survey: 4.5, admin: 0.5 },
                        { name: 'Dispersed', travel: 5, survey: 2.5, admin: 0.5 },
                      ]} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F1F5F9" />
                        <XAxis type="number" hide />
                        <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 'bold' }} />
                        <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                        <Bar dataKey="travel" stackId="a" fill="#F43F5E" radius={[0, 0, 0, 0]} name="Travel Time" />
                        <Bar dataKey="survey" stackId="a" fill="#0D9488" radius={[0, 0, 0, 0]} name="Survey Time" />
                        <Bar dataKey="admin" stackId="a" fill="#64748B" radius={[0, 12, 12, 0]} name="Admin/Sync" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-4 flex items-center justify-center gap-8">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-rose-500 rounded-full" />
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Travel Burden</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-teal-600 rounded-full" />
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Productive Hours</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 9. "One Team, One Day" Storyboard */}
            <div className="bg-slate-900 rounded-[3rem] p-10 text-white">
              <div className="flex items-center justify-between mb-12">
                <div>
                  <h3 className="text-2xl font-bold">"One Team, One Day" Storyboard</h3>
                  <p className="text-slate-400 text-sm mt-1">Realistic daily route and field execution timeline.</p>
                  <p className="text-[10px] text-slate-500 italic mt-1">Illustrative planning assumptions for operational simulation</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-teal-400">12</p>
                    <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">Forms Attempted</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">09</p>
                    <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">Forms Completed</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-rose-400">03</p>
                    <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">Revisits/Closed</p>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/10 -translate-y-1/2 hidden md:block" />
                <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
                  {[
                    { time: '08:00', event: 'Depart Base', icon: Truck, desc: 'Team briefing & equipment check' },
                    { time: '09:30', event: 'First Unit', icon: Navigation, desc: 'Locate site & verify details' },
                    { time: '11:00', event: 'Data Capture', icon: Smartphone, desc: 'GPS, Photo, & Form completion' },
                    { time: '15:30', event: 'Exceptions', icon: AlertCircle, desc: 'Handle closed gates/revisits' },
                    { time: '17:30', event: 'Review & Sync', icon: CheckCircle2, desc: 'Supervisor review & data sync' },
                  ].map((step, i) => (
                    <div key={i} className="flex flex-col items-center text-center group">
                      <div className="w-12 h-12 bg-slate-800 rounded-2xl border border-white/10 flex items-center justify-center mb-4 group-hover:bg-teal-600 group-hover:border-teal-500 transition-all">
                        <step.icon size={20} className="text-teal-400 group-hover:text-white" />
                      </div>
                      <p className="text-[10px] font-bold text-teal-500 mb-1">{step.time}</p>
                      <h4 className="text-sm font-bold mb-2">{step.event}</h4>
                      <p className="text-[10px] text-slate-500 leading-relaxed">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 pt-10 border-t border-white/10">
                {[
                  { label: 'Total Distance', value: '85 km', sub: 'Regional average' },
                  { label: 'Travel Hours', value: '3.5 hrs', sub: 'Including inter-site' },
                  { label: 'Productive Hours', value: '4.5 hrs', sub: 'Active surveying' },
                  { label: 'Sync Status', value: '100%', sub: 'Real-time upload' },
                ].map((metric, i) => (
                  <div key={i}>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{metric.label}</p>
                    <p className="text-xl font-bold">{metric.value}</p>
                    <p className="text-[10px] text-slate-400">{metric.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'roadmap' && (
          <motion.div 
            key="roadmap"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            {/* 6. 8-Month Execution Planning View */}
            <div className="bg-white rounded-[3rem] border border-slate-200 shadow-sm p-10">
              <div className="flex items-center justify-between mb-12">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">8-Month Operational Rollout Scenario</h3>
                  <p className="text-slate-500 text-sm mt-1">TOR-aligned execution: 7 months full-scale survey; 10 months total assignment.</p>
                </div>
                <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl max-w-xs">
                  <p className="text-[10px] text-amber-700 leading-relaxed">
                    <span className="font-bold">Note:</span> This operational scenario is presented for execution planning visualization. Formal TOR references may show broader total consultancy duration.
                  </p>
                </div>
              </div>

              <div className="space-y-12">
                {[
                  { month: 'Month 1', title: 'Phase 1 – Preparatory', desc: TIMELINE_PHASES[0].activities, status: 'Preparation', color: 'bg-blue-500' },
                  { month: 'Month 2', title: 'Phase 2 – Pilot', desc: TIMELINE_PHASES[1].activities, status: 'Pilot', color: 'bg-amber-500' },
                  { month: 'Months 2–8', title: 'Phase 3 – Full-scale survey', desc: TIMELINE_PHASES[2].activities, status: 'Execution', color: 'bg-teal-500' },
                  { month: 'Month 9', title: 'Phase 4 – Analysis & final report', desc: TIMELINE_PHASES[3].activities, status: 'Finalization', color: 'bg-indigo-500' },
                  { month: 'Month 10', title: 'Closing', desc: TIMELINE_PHASES[4].activities, status: 'Closing', color: 'bg-emerald-500' },
                ].map((phase, i) => (
                  <div key={i} className="relative pl-12 group">
                    <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-slate-200 group-last:bg-transparent" />
                    <div className={cn("absolute left-[-6px] top-0 w-3 h-3 rounded-full border-2 border-white shadow-sm", phase.color)} />
                    
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                      <div className="md:col-span-2">
                        <p className="text-lg font-bold text-slate-900">{phase.month}</p>
                        <span className={cn(
                          "text-[8px] font-bold uppercase px-2 py-0.5 rounded",
                          phase.status === 'Preparation' ? "bg-blue-100 text-blue-700" : 
                          phase.status === 'Pilot' ? "bg-amber-100 text-amber-700" :
                          phase.status === 'Execution' ? "bg-teal-100 text-teal-700" : 
                          phase.status === 'Closing' ? "bg-emerald-100 text-emerald-700" : "bg-indigo-100 text-indigo-700"
                        )}>{phase.status}</span>
                      </div>
                      <div className="md:col-span-10 bg-slate-50 p-6 rounded-3xl border border-slate-100 group-hover:bg-white group-hover:shadow-xl group-hover:border-slate-200 transition-all">
                        <h4 className="text-lg font-bold text-slate-900 mb-2">{phase.title}</h4>
                        <p className="text-sm text-slate-500 leading-relaxed">{phase.desc}</p>
                        
                        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                          {[1, 2, 3, 4].map((_, j) => (
                            <div key={j} className="h-1 bg-slate-200 rounded-full overflow-hidden">
                              <div className={cn("h-full", phase.color)} style={{ width: i === 0 ? '100%' : i === 1 ? '75%' : '0%' }} />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 7. District-by-District Workload Matrix */}
            <div className="bg-white rounded-[3rem] border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">District-by-District Workload Matrix</h3>
                  <p className="text-[10px] text-slate-400 italic mt-1">Illustrative planning assumptions for operational simulation</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-500"><Filter size={18} /></button>
                  <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-500"><Search size={18} /></button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50">
                      <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-100">District</th>
                      <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-100">Region</th>
                      <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-100">Unit load</th>
                      <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-100">Load category</th>
                      <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-100">Pooled teams</th>
                      <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-100">Est. days</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DISTRICT_LOADS.map((d) => (
                      <tr key={d.id} className="hover:bg-slate-50 transition-colors group">
                        <td className="p-4 text-sm font-bold text-slate-800">{d.name}</td>
                        <td className="p-4 text-xs text-slate-500">{d.region}</td>
                        <td className="p-4 text-sm font-bold text-slate-900">{d.units.toLocaleString()}</td>
                        <td className="p-4">
                          <span className={cn(
                            "px-2 py-0.5 text-[8px] font-bold rounded uppercase capitalize",
                            d.loadCategory === 'high' ? "bg-rose-100 text-rose-700" : d.loadCategory === 'medium' ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-600"
                          )}>{d.loadCategory}</span>
                        </td>
                        <td className="p-4 text-sm font-bold text-slate-800">{d.teamsAllocated || 'Shared'}</td>
                        <td className="p-4 text-sm font-bold text-slate-800">{d.estDays}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 10. Coverage Confidence Dashboard (Footer Stats) */}
      <div className="space-y-4">
        <p className="text-[10px] text-slate-400 italic text-center">Illustrative planning assumptions for operational simulation</p>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'Staffing Readiness', value: '92%', icon: Users, color: 'text-blue-600' },
            { label: 'Completion Probability', value: '88%', icon: TrendingUp, color: 'text-teal-600' },
            { label: 'Travel Burden Index', value: 'Medium', icon: Navigation, color: 'text-amber-600' },
            { label: 'QA Risk Level', value: 'Low', icon: ShieldCheck, color: 'text-emerald-600' },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
              <div className={cn("p-3 rounded-2xl bg-slate-50", stat.color)}>
                <stat.icon size={20} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                <p className="text-lg font-bold text-slate-900">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CoverageCommandCenter;

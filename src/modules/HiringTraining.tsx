import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  GraduationCap, 
  UserPlus, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  FileText,
  Smartphone,
  MapPin,
  Briefcase,
  Search
} from 'lucide-react';
import { cn } from '../lib/utils';

const HiringTraining = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Hiring, Training, & Mobilization</h2>
          <p className="text-slate-500 text-sm">Managing the deployment of 400+ field staff across 41 districts.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-bold rounded-xl hover:bg-slate-50 transition-all">
            <UserPlus size={16} />
            Post Vacancy
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20">
            <GraduationCap size={16} />
            Launch Training
          </button>
        </div>
      </div>

      {/* Recruitment Funnel */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {[
          { label: 'Applications', value: '2,450', sub: '+124 today', icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Shortlisted', value: '840', sub: '34% rate', icon: Search, color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'Trained', value: '412', sub: '98% pass rate', icon: GraduationCap, color: 'text-teal-600', bg: 'bg-teal-50' },
          { label: 'Deployed', value: '385', sub: 'Active in field', icon: MapPin, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className={cn("p-2 rounded-xl", stat.bg)}>
                <stat.icon size={20} className={stat.color} />
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
            <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">{stat.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Training Progress */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-900">Training Modules Status</h3>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full" />
              <span className="text-[10px] font-bold text-slate-400 uppercase">Completed</span>
            </div>
          </div>

          <div className="space-y-6">
            {[
              { title: 'Census Methodology & SOPs', progress: 100, staff: 412 },
              { title: 'Mobile App Operations', progress: 95, staff: 392 },
              { title: 'Data Quality & Anti-Fraud', progress: 88, staff: 362 },
              { title: 'GIS & GPS Capture', progress: 75, staff: 310 },
              { title: 'Field Safety & Ethics', progress: 60, staff: 248 },
            ].map((module, i) => (
              <div key={i} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold",
                      module.progress === 100 ? "bg-emerald-50 text-emerald-600" : "bg-slate-50 text-slate-600"
                    )}>
                      {module.progress === 100 ? <CheckCircle2 size={16} /> : i + 1}
                    </div>
                    <span className="text-sm font-bold text-slate-800">{module.title}</span>
                  </div>
                  <span className="text-xs font-bold text-slate-500">{module.staff} Staff Certified</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${module.progress}%` }}
                    className={cn(
                      "h-full transition-all duration-1000",
                      module.progress === 100 ? "bg-emerald-500" : "bg-indigo-500"
                    )}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobilization Timeline */}
        <div className="bg-[#0F172A] p-8 rounded-[2.5rem] text-white">
          <h3 className="text-lg font-bold mb-8 flex items-center gap-2">
            <Clock size={20} className="text-indigo-400" />
            Mobilization Roadmap
          </h3>
          <div className="space-y-8 relative">
            <div className="absolute left-4 top-2 bottom-2 w-[1px] bg-white/10" />
            {[
              { date: 'Week 1', event: 'Recruitment & Screening', status: 'Completed' },
              { date: 'Week 2', event: 'Core Training (LHR/FSD)', status: 'In Progress' },
              { date: 'Week 3', event: 'Pilot Deployment (Sialkot)', status: 'Upcoming' },
              { date: 'Week 4', event: 'Province-wide Rollout', status: 'Upcoming' },
            ].map((milestone, i) => (
              <div key={i} className="relative pl-10">
                <div className={cn(
                  "absolute left-2.5 top-1.5 w-3 h-3 rounded-full border-2 border-[#0F172A] z-10",
                  milestone.status === 'Completed' ? "bg-emerald-500" : 
                  milestone.status === 'In Progress' ? "bg-indigo-500 animate-pulse" : "bg-slate-700"
                )} />
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{milestone.date}</p>
                <h4 className="text-sm font-bold mb-1">{milestone.event}</h4>
                <span className={cn(
                  "text-[8px] font-bold uppercase",
                  milestone.status === 'Completed' ? "text-emerald-400" : 
                  milestone.status === 'In Progress' ? "text-indigo-400" : "text-slate-500"
                )}>{milestone.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Staff Profiles Preview */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 mb-8">Field Staff Readiness</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: 'Ahmed Khan', role: 'Supervisor', district: 'Lahore', score: 98, status: 'Ready' },
            { name: 'Sara Ali', role: 'Enumerator', district: 'Faisalabad', score: 95, status: 'Ready' },
            { name: 'Usman Pirzada', role: 'Enumerator', district: 'Sialkot', score: 92, status: 'Training' },
            { name: 'Zainab Bibi', role: 'Supervisor', district: 'Multan', score: 99, status: 'Ready' },
          ].map((staff, i) => (
            <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-4">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold">
                {staff.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-800">{staff.name}</h4>
                <p className="text-[10px] text-slate-500">{staff.role} • {staff.district}</p>
                <div className="mt-2 flex items-center gap-2">
                  <div className="px-1.5 py-0.5 bg-emerald-100 text-emerald-700 text-[8px] font-bold rounded uppercase">Score: {staff.score}</div>
                  <div className={cn(
                    "px-1.5 py-0.5 text-[8px] font-bold rounded uppercase",
                    staff.status === 'Ready' ? "bg-blue-100 text-blue-700" : "bg-amber-100 text-amber-700"
                  )}>{staff.status}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HiringTraining;

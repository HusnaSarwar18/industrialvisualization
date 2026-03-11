import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Key, 
  BookOpen, 
  Database, 
  Globe, 
  FileText, 
  Users, 
  CheckCircle2,
  Download,
  ExternalLink,
  Lock,
  Server
} from 'lucide-react';
import { cn } from '../lib/utils';

const Handover = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Client Ownership & Handover</h2>
          <p className="text-slate-500 text-sm">Ensuring a seamless transition of the platform and data to the Government of Punjab.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-bold rounded-xl hover:bg-slate-50 transition-all">
            <Download size={16} />
            Handover Package
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white text-sm font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20">
            <CheckCircle2 size={16} />
            Final Sign-off
          </button>
        </div>
      </div>

      {/* Handover Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { 
            title: 'Data & Infrastructure', 
            icon: Database, 
            color: 'text-blue-600', 
            bg: 'bg-blue-50',
            items: ['Centralized SQL Database', 'GIS Shapefiles & GeoJSON', 'Cloud Infrastructure Access', 'Automated Backup SOPs']
          },
          { 
            title: 'Software & IP', 
            icon: Key, 
            color: 'text-indigo-600', 
            bg: 'bg-indigo-50',
            items: ['Mobile App Source Code', 'Dashboard Source Code', 'API Documentation', 'Intellectual Property Transfer']
          },
          { 
            title: 'Knowledge Transfer', 
            icon: BookOpen, 
            color: 'text-teal-600', 
            bg: 'bg-teal-50',
            items: ['Operational SOP Manuals', 'Admin Training Sessions', 'Technical Support Guide', 'Policy Insight Framework']
          },
        ].map((pillar, i) => (
          <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm flex flex-col">
            <div className="flex items-center gap-4 mb-8">
              <div className={cn("p-3 rounded-2xl", pillar.bg)}>
                <pillar.icon size={24} className={pillar.color} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">{pillar.title}</h3>
            </div>
            <ul className="space-y-4 flex-1">
              {pillar.items.map((item, j) => (
                <li key={j} className="flex items-start gap-3 group">
                  <div className="mt-1 w-4 h-4 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500">
                    <CheckCircle2 size={12} />
                  </div>
                  <span className="text-sm text-slate-600 group-hover:text-slate-900 transition-colors">{item}</span>
                </li>
              ))}
            </ul>
            <button className="mt-8 w-full py-3 bg-slate-50 border border-slate-100 text-slate-600 text-xs font-bold rounded-2xl hover:bg-slate-100 transition-all flex items-center justify-center gap-2">
              <FileText size={14} />
              View Documentation
            </button>
          </div>
        ))}
      </div>

      {/* Security & Access Control */}
      <div className="bg-[#0F172A] p-10 rounded-[3rem] text-white relative overflow-hidden">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/20 border border-indigo-500/30 rounded-full text-indigo-400 text-[10px] font-bold uppercase tracking-widest mb-6">
              <Lock size={12} />
              Security First
            </div>
            <h3 className="text-3xl font-bold mb-6 leading-tight">Enterprise-Grade Security & Client Sovereignty</h3>
            <p className="text-slate-400 leading-relaxed mb-8">
              The entire platform is built on a "Government-First" architecture. All data resides on client-owned servers with multi-factor authentication, encrypted data-at-rest, and comprehensive audit logs for every transaction.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
                  <Server size={20} className="text-teal-400" />
                </div>
                <div>
                  <p className="text-xs font-bold">Local Hosting</p>
                  <p className="text-[10px] text-slate-500 uppercase">PITB Data Center</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
                  <ShieldCheck size={20} className="text-blue-400" />
                </div>
                <div>
                  <p className="text-xs font-bold">Data Sovereignty</p>
                  <p className="text-[10px] text-slate-500 uppercase">100% Client Owned</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white/5 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10">
            <h4 className="text-lg font-bold mb-6">Handover Status</h4>
            <div className="space-y-6">
              {[
                { label: 'Database Migration', status: 'Completed', progress: 100 },
                { label: 'Source Code Transfer', status: 'In Progress', progress: 85 },
                { label: 'Admin Training', status: 'Scheduled', progress: 0 },
                { label: 'Final Audit', status: 'Upcoming', progress: 0 },
              ].map((step, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-300">{step.label}</span>
                    <span className={cn(
                      "text-[10px] font-bold uppercase",
                      step.status === 'Completed' ? "text-emerald-400" : 
                      step.status === 'In Progress' ? "text-blue-400" : "text-slate-500"
                    )}>{step.status}</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className={cn(
                      "h-full transition-all duration-1000",
                      step.status === 'Completed' ? "bg-emerald-500" : "bg-blue-500"
                    )} style={{ width: `${step.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-8 w-full py-4 bg-emerald-600 text-white text-sm font-bold rounded-2xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2">
              <ExternalLink size={16} />
              Access Client Portal
            </button>
          </div>
        </div>

        {/* Decorative Background */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 blur-[100px]" />
        </div>
      </div>

      {/* Final Footer Note */}
      <div className="text-center py-12">
        <p className="text-slate-400 text-sm italic">
          "Transforming Punjab's industrial landscape through data-driven precision."
        </p>
        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-4">
          © 2026 Industrial Census Project • Government of Punjab
        </p>
      </div>
    </div>
  );
};

export default Handover;

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Database, 
  Smartphone, 
  RefreshCcw, 
  Network, 
  Globe, 
  BarChart3, 
  ShieldCheck, 
  Lock, 
  Cloud,
  ArrowRight,
  Server,
  FileJson
} from 'lucide-react';
import { cn } from '../lib/utils';

const DataArchitecture = () => {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Centralized Database & Data Flow Architecture</h2>
        <p className="text-slate-500">A robust, secure, and scalable infrastructure designed to handle 70,000+ industrial records with real-time synchronization.</p>
      </div>

      {/* Architecture Diagram */}
      <div className="relative bg-white p-12 rounded-[3rem] border border-slate-200 shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
          {/* Source Layer */}
          <div className="space-y-8">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center mb-10">Data Sources</h3>
            
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <Database size={32} />
              </div>
              <h4 className="text-sm font-bold text-slate-800 mb-2">Directory Baseline</h4>
              <p className="text-[10px] text-slate-500 leading-relaxed">Administrative records from Punjab Industries Dept.</p>
            </div>

            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-teal-100 text-teal-600 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-teal-600 group-hover:text-white transition-all">
                <Smartphone size={32} />
              </div>
              <h4 className="text-sm font-bold text-slate-800 mb-2">Mobile Field App</h4>
              <p className="text-[10px] text-slate-500 leading-relaxed">Real-time field verification & census data capture.</p>
            </div>
          </div>

          {/* Processing Layer */}
          <div className="flex flex-col items-center justify-center gap-12">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center mb-10">Central Intelligence</h3>
            
            <div className="w-full bg-[#0F172A] p-8 rounded-[2.5rem] text-white shadow-2xl relative">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-teal-500 rounded-2xl flex items-center justify-center shadow-lg shadow-teal-500/20">
                <Server size={24} />
              </div>
              <div className="text-center mt-4">
                <h4 className="text-lg font-bold mb-2">Central Database</h4>
                <p className="text-xs text-slate-400 mb-6">Single Source of Truth (SSoT)</p>
                
                <div className="space-y-3">
                  {['Data Validation Engine', 'GIS Geocoding Service', 'Audit Logging System', 'Automated Backups'].map((service, i) => (
                    <div key={i} className="flex items-center gap-2 px-3 py-2 bg-white/5 rounded-xl border border-white/10 text-[10px] font-medium text-slate-300">
                      <ShieldCheck size={14} className="text-teal-400" />
                      {service}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <RefreshCcw size={24} className="text-teal-500 animate-spin-slow" />
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Real-time Sync</span>
            </div>
          </div>

          {/* Output Layer */}
          <div className="space-y-8">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center mb-10">Intelligence Outputs</h3>
            
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <Globe size={32} />
              </div>
              <h4 className="text-sm font-bold text-slate-800 mb-2">GIS Dashboards</h4>
              <p className="text-[10px] text-slate-500 leading-relaxed">Spatial analysis & industrial cluster mapping.</p>
            </div>

            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-purple-600 group-hover:text-white transition-all">
                <BarChart3 size={32} />
              </div>
              <h4 className="text-sm font-bold text-slate-800 mb-2">Policy Reports</h4>
              <p className="text-[10px] text-slate-500 leading-relaxed">Evidence-based insights for decision makers.</p>
            </div>
          </div>
        </div>

        {/* Connection Lines (Visual only) */}
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <div className="absolute top-1/2 left-1/4 w-1/2 h-[2px] bg-slate-900" />
          <div className="absolute top-1/4 left-1/3 w-[2px] h-1/2 bg-slate-900" />
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { title: 'Security First', desc: 'End-to-end encryption for all data in transit and at rest.', icon: Lock, color: 'text-blue-600' },
          { title: 'Cloud Scalability', desc: 'Auto-scaling infrastructure to handle peak field census loads.', icon: Cloud, color: 'text-teal-600' },
          { title: 'Data Integrity', desc: 'Strict schema validation and integrity rules at the DB level.', icon: Network, color: 'text-indigo-600' },
          { title: 'API Ready', desc: 'RESTful API layer for seamless third-party system integration.', icon: FileJson, color: 'text-purple-600' },
        ].map((feature, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <feature.icon size={24} className={cn("mb-4", feature.color)} />
            <h4 className="text-sm font-bold text-slate-800 mb-2">{feature.title}</h4>
            <p className="text-xs text-slate-500 leading-relaxed">{feature.desc}</p>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default DataArchitecture;

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Smartphone, 
  MapPin, 
  Camera, 
  CheckCircle2, 
  Search, 
  Menu, 
  ChevronLeft, 
  Save, 
  Wifi, 
  Battery, 
  Signal,
  Clock,
  AlertCircle
} from 'lucide-react';
import { cn } from '../lib/utils';

const MobilePreview = () => {
  const [screen, setScreen] = useState<'list' | 'detail' | 'form'>('list');

  const renderScreen = () => {
    switch (screen) {
      case 'list':
        return (
          <div className="flex flex-col h-full bg-slate-50">
            <div className="bg-teal-600 p-4 text-white">
              <div className="flex items-center justify-between mb-4">
                <Menu size={20} />
                <span className="text-sm font-bold">Assigned Units</span>
                <Smartphone size={20} />
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-teal-200" size={16} />
                <input 
                  type="text" 
                  placeholder="Search units..." 
                  className="w-full pl-10 pr-4 py-2 bg-teal-700/50 border border-teal-500 rounded-lg text-sm text-white placeholder:text-teal-300 focus:outline-none"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {[
                { name: 'Lahore Textile Mills', id: 'LHR-001', status: 'Pending', dist: '0.5 km' },
                { name: 'Sialkot Sports Co.', id: 'SKT-042', status: 'Verified', dist: '1.2 km' },
                { name: 'Faisalabad Chemicals', id: 'FSD-109', status: 'Revisit', dist: '2.8 km' },
                { name: 'Multan Food Processing', id: 'MTN-056', status: 'Pending', dist: '3.5 km' },
              ].map((unit, i) => (
                <div 
                  key={i} 
                  onClick={() => setScreen('detail')}
                  className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between active:scale-95 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center",
                      unit.status === 'Verified' ? "bg-emerald-100 text-emerald-600" : 
                      unit.status === 'Revisit' ? "bg-amber-100 text-amber-600" : "bg-slate-100 text-slate-400"
                    )}>
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{unit.name}</p>
                      <p className="text-[10px] text-slate-400 font-mono">{unit.id} • {unit.dist}</p>
                    </div>
                  </div>
                  <span className={cn(
                    "px-2 py-0.5 text-[8px] font-bold rounded uppercase",
                    unit.status === 'Verified' ? "bg-emerald-50 text-emerald-600" : 
                    unit.status === 'Revisit' ? "bg-amber-50 text-amber-600" : "bg-slate-100 text-slate-500"
                  )}>
                    {unit.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      case 'detail':
        return (
          <div className="flex flex-col h-full bg-white">
            <div className="bg-white border-b border-slate-100 p-4 flex items-center gap-4">
              <button onClick={() => setScreen('list')}><ChevronLeft size={20} className="text-slate-600" /></button>
              <span className="text-sm font-bold text-slate-800">Unit Details</span>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-teal-600 uppercase tracking-widest">LHR-001</span>
                <h3 className="text-xl font-bold text-slate-900">Lahore Textile Mills</h3>
                <p className="text-xs text-slate-500">Plot 45, Quaid-e-Azam Industrial Estate, Lahore</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <p className="text-[8px] text-slate-400 font-bold uppercase mb-1">Sector</p>
                  <p className="text-xs font-bold text-slate-700">Textiles</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <p className="text-[8px] text-slate-400 font-bold uppercase mb-1">Category</p>
                  <p className="text-xs font-bold text-slate-700">Large Scale</p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Baseline Info</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Owner</span>
                    <span className="font-medium text-slate-800">M. Akram</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Contact</span>
                    <span className="font-medium text-slate-800">+92-300-1234567</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-teal-50 rounded-2xl border border-teal-100 flex items-center gap-3">
                <MapPin size={20} className="text-teal-600" />
                <div>
                  <p className="text-xs font-bold text-teal-800">GPS Coordinates</p>
                  <p className="text-[10px] text-teal-600">31.5204° N, 74.3587° E</p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-white border-t border-slate-100">
              <button 
                onClick={() => setScreen('form')}
                className="w-full py-3 bg-teal-600 text-white font-bold rounded-xl shadow-lg shadow-teal-600/20 active:scale-95 transition-all"
              >
                Start Verification
              </button>
            </div>
          </div>
        );
      case 'form':
        return (
          <div className="flex flex-col h-full bg-white">
            <div className="bg-white border-b border-slate-100 p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button onClick={() => setScreen('detail')}><ChevronLeft size={20} className="text-slate-600" /></button>
                <span className="text-sm font-bold text-slate-800">Verification Form</span>
              </div>
              <Save size={20} className="text-teal-600" />
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Actual Unit Name</label>
                  <input type="text" defaultValue="Lahore Textile Mills" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Operational Status</label>
                  <select className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500">
                    <option>Active</option>
                    <option>Closed</option>
                    <option>Under Construction</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Workforce Count</label>
                  <input type="number" placeholder="Enter total employees" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button className="flex flex-col items-center justify-center gap-2 p-4 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 hover:bg-slate-100 transition-all">
                  <Camera size={24} />
                  <span className="text-[10px] font-bold uppercase">Unit Photo</span>
                </button>
                <button className="flex flex-col items-center justify-center gap-2 p-4 bg-teal-50 border-2 border-dashed border-teal-200 rounded-2xl text-teal-600">
                  <CheckCircle2 size={24} />
                  <span className="text-[10px] font-bold uppercase">GPS Captured</span>
                </button>
              </div>

              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex items-start gap-3">
                <AlertCircle size={18} className="text-amber-600 mt-0.5" />
                <div>
                  <p className="text-[10px] font-bold text-amber-800 uppercase">Validation Warning</p>
                  <p className="text-[10px] text-amber-600 leading-relaxed">Workforce count deviates significantly from baseline (500 vs 200). Please verify.</p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-white border-t border-slate-100">
              <button 
                onClick={() => setScreen('list')}
                className="w-full py-3 bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-600/20 active:scale-95 transition-all"
              >
                Submit Verification
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-12 items-center justify-center py-8">
      {/* Phone Frame */}
      <div className="relative w-[320px] h-[640px] bg-slate-900 rounded-[3rem] p-3 shadow-2xl border-[8px] border-slate-800">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-20" />
        
        {/* Screen Content */}
        <div className="w-full h-full bg-white rounded-[2.2rem] overflow-hidden relative z-10">
          {/* Status Bar */}
          <div className="h-6 bg-transparent flex items-center justify-between px-6 pt-2 z-20">
            <span className="text-[10px] font-bold text-slate-400">9:41</span>
            <div className="flex items-center gap-1.5">
              <Signal size={10} className="text-slate-400" />
              <Wifi size={10} className="text-slate-400" />
              <Battery size={10} className="text-slate-400" />
            </div>
          </div>
          
          {renderScreen()}
        </div>
      </div>

      {/* Narrative Panel */}
      <div className="max-w-md space-y-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Mobile Field Verification App</h2>
          <p className="text-slate-500 leading-relaxed">
            A custom-built mobile application for enumerators to verify baseline directory data in the field. 
            Features offline synchronization, GPS validation, and real-time photo capture.
          </p>
        </div>

        <div className="space-y-6">
          {[
            { title: 'GPS & Photo Capture', desc: 'Mandatory spatial and visual evidence for every industrial unit.', icon: Camera },
            { title: 'Offline Sync Queue', desc: 'Work seamlessly in remote areas with automatic background syncing.', icon: RefreshCcw },
            { title: 'Real-time Validation', desc: 'Instant warnings for data inconsistencies against baseline records.', icon: AlertCircle },
          ].map((feature, i) => (
            <div key={i} className="flex gap-4">
              <div className="w-12 h-12 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 shrink-0">
                <feature.icon size={24} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-800 mb-1">{feature.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 bg-[#0F172A] rounded-3xl text-white">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 size={16} className="text-teal-400" />
            <span className="text-xs font-bold uppercase tracking-wider">Data Integrity</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Every submission is timestamped and geofenced to ensure enumerators are physically present at the unit location.
          </p>
        </div>
      </div>
    </div>
  );
};

import { RefreshCcw } from 'lucide-react';

export default MobilePreview;

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Search, 
  Database, 
  Map as MapIcon, 
  Users, 
  Smartphone, 
  Network, 
  BarChart3, 
  ShieldCheck, 
  Globe, 
  Calculator, 
  GraduationCap, 
  ClipboardCheck, 
  CheckCircle2,
  Menu,
  X,
  ChevronRight,
  Info,
  Target
} from 'lucide-react';
import { cn } from './lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

// Module Components (to be implemented)
import Dashboard from './modules/Dashboard';
import DirectoryExplorer from './modules/DirectoryExplorer';
import DataCleansing from './modules/DataCleansing';
import GeoVisualizer from './modules/GeoVisualizer';
import FieldAssignment from './modules/FieldAssignment';
import MobilePreview from './modules/MobilePreview';
import DataArchitecture from './modules/DataArchitecture';
import MonitoringDashboard from './modules/MonitoringDashboard';
import QARiskControl from './modules/QARiskControl';
import GISIntelligence from './modules/GISIntelligence';
import ScaleSimulator from './modules/ScaleSimulator';
import HiringTraining from './modules/HiringTraining';
import PilotValidation from './modules/PilotValidation';
import Handover from './modules/Handover';
import CoverageCommandCenter from './modules/CoverageCommandCenter';
import FieldStrategy from './modules/FieldStrategy';

const modules = [
  { id: 'dashboard', name: 'Executive Dashboard', icon: LayoutDashboard, component: Dashboard },
  { id: 'explorer', name: 'Directory Explorer', icon: Search, component: DirectoryExplorer },
  { id: 'cleansing', name: 'Cleansing Control', icon: Database, component: DataCleansing },
  { id: 'geo', name: 'Geo Distribution', icon: MapIcon, component: GeoVisualizer },
  { id: 'coverage', name: 'Coverage Command Center', icon: MapIcon, component: CoverageCommandCenter },
  { id: 'field-strategy', name: 'Field Strategy', icon: Target, component: FieldStrategy },
  { id: 'assignment', name: 'Field Assignment', icon: Users, component: FieldAssignment },
  { id: 'mobile', name: 'Mobile App Preview', icon: Smartphone, component: MobilePreview },
  { id: 'architecture', name: 'Data Architecture', icon: Network, component: DataArchitecture },
  { id: 'monitoring', name: 'Live Monitoring', icon: BarChart3, component: MonitoringDashboard },
  { id: 'qa', name: 'QA & Risk Control', icon: ShieldCheck, component: QARiskControl },
  { id: 'gis', name: 'GIS Intelligence', icon: Globe, component: GISIntelligence },
  { id: 'simulator', name: 'Scale Simulator', icon: Calculator, component: ScaleSimulator },
  { id: 'hiring', name: 'Hiring & Training', icon: GraduationCap, component: HiringTraining },
  { id: 'pilot', name: 'Pilot Validation', icon: ClipboardCheck, component: PilotValidation },
  { id: 'handover', name: 'Client Handover', icon: CheckCircle2, component: Handover },
];

export default function App() {
  const [activeModule, setActiveModule] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const ActiveComponent = modules.find(m => m.id === activeModule)?.component || Dashboard;

  return (
    <div className="flex h-screen bg-[#F8FAFC] text-slate-900 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={cn(
          "bg-[#0F172A] text-white transition-all duration-300 flex flex-col z-50",
          isSidebarOpen ? "w-72" : "w-20"
        )}
      >
        <div className="p-6 flex items-center justify-between border-b border-slate-800">
          {isSidebarOpen && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-3"
            >
              <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center font-bold text-lg">P</div>
              <span className="font-bold text-sm leading-tight tracking-tight uppercase">
                Punjab Industrial<br/>Intelligence
              </span>
            </motion.div>
          )}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-1 hover:bg-slate-800 rounded-md transition-colors"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 custom-scrollbar">
          {modules.map((module) => (
            <button
              key={module.id}
              onClick={() => setActiveModule(module.id)}
              className={cn(
                "w-full flex items-center gap-4 px-6 py-3 transition-all relative group",
                activeModule === module.id 
                  ? "bg-teal-600/10 text-teal-400 border-r-4 border-teal-500" 
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              )}
            >
              <module.icon size={20} className={cn(activeModule === module.id ? "text-teal-400" : "group-hover:text-white")} />
              {isSidebarOpen && (
                <span className="text-sm font-medium whitespace-nowrap">{module.name}</span>
              )}
              {!isSidebarOpen && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap">
                  {module.name}
                </div>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          {isSidebarOpen ? (
            <div className="bg-slate-800/50 rounded-xl p-4">
              <div className="flex items-center gap-2 text-teal-400 mb-2">
                <Info size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">Capability Demo</span>
              </div>
              <p className="text-[10px] text-slate-400 leading-relaxed">
                Evidence-Based Policy Formulation Platform for Punjab Manufacturing Sector.
              </p>
            </div>
          ) : (
            <div className="flex justify-center text-teal-500">
              <Info size={20} />
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold text-slate-800">
              {modules.find(m => m.id === activeModule)?.name}
            </h2>
            <div className="h-4 w-[1px] bg-slate-200" />
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <span>Punjab</span>
              <ChevronRight size={12} />
              <span>Industrial Census</span>
              <ChevronRight size={12} />
              <span className="text-teal-600">{modules.find(m => m.id === activeModule)?.name}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-full text-[10px] font-bold text-slate-600 uppercase tracking-wider">
              <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
              Live System Preview
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-slate-800">Husna Sarwar</p>
                <p className="text-[10px] text-slate-500">Lead Consultant</p>
              </div>
              <div className="w-10 h-10 bg-slate-200 rounded-full border-2 border-white shadow-sm overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Husna" alt="User" />
              </div>
            </div>
          </div>
        </header>

        {/* Module Content */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-[#F8FAFC]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-7xl mx-auto"
            >
              <ActiveComponent />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #CBD5E1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94A3B8;
        }
      `}</style>
    </div>
  );
}

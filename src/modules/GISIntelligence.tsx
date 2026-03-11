import React from 'react';
import { motion } from 'framer-motion';
import { 
  Globe, 
  Layers, 
  MapPin, 
  Activity, 
  TrendingUp, 
  Building2, 
  Zap,
  Info,
  Maximize2,
  Filter,
  Search
} from 'lucide-react';
import { cn } from '../lib/utils';

const GISIntelligence = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">GIS Intelligence & Cluster Analysis</h2>
          <p className="text-slate-500 text-sm">Spatial mapping of industrial points, density heatmaps, and economic corridors.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-bold rounded-xl hover:bg-slate-50 transition-all">
            <Layers size={16} />
            Layer Control
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white text-sm font-bold rounded-xl hover:bg-teal-700 transition-all shadow-lg shadow-teal-600/20">
            <Globe size={16} />
            Spatial Analysis
          </button>
        </div>
      </div>

      {/* Main GIS View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-9 bg-slate-900 rounded-[3rem] h-[700px] relative overflow-hidden shadow-2xl border border-slate-800">
          {/* Mock Map Background */}
          <div className="absolute inset-0">
            <img 
              src="https://picsum.photos/seed/gis-punjab/1600/1000?blur=1" 
              alt="GIS Map" 
              className="w-full h-full object-cover opacity-30 grayscale"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Map Overlay UI */}
          <div className="absolute inset-0 p-10 flex flex-col justify-between pointer-events-none">
            <div className="flex justify-between items-start">
              <div className="bg-slate-900/80 backdrop-blur-xl p-6 rounded-3xl border border-white/10 pointer-events-auto w-64 shadow-2xl">
                <div className="flex items-center gap-2 mb-6">
                  <Filter size={16} className="text-teal-400" />
                  <span className="text-xs font-bold text-white uppercase tracking-widest">Active Layers</span>
                </div>
                <div className="space-y-4">
                  {[
                    { name: 'Industrial Points', color: 'bg-teal-500', active: true },
                    { name: 'District Boundaries', color: 'bg-blue-500', active: true },
                    { name: 'Density Heatmap', color: 'bg-rose-500', active: false },
                    { name: 'Cluster Hotspots', color: 'bg-amber-500', active: true },
                    { name: 'Economic Corridors', color: 'bg-purple-500', active: false },
                  ].map((layer, i) => (
                    <div key={i} className="flex items-center justify-between group cursor-pointer">
                      <div className="flex items-center gap-3">
                        <div className={cn("w-2 h-2 rounded-full", layer.color)} />
                        <span className="text-xs text-slate-400 group-hover:text-white transition-colors">{layer.name}</span>
                      </div>
                      <div className={cn(
                        "w-8 h-4 rounded-full relative transition-all",
                        layer.active ? "bg-teal-500" : "bg-slate-700"
                      )}>
                        <div className={cn(
                          "absolute top-1 w-2 h-2 bg-white rounded-full transition-all",
                          layer.active ? "right-1" : "left-1"
                        )} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 pointer-events-auto">
                <div className="bg-slate-900/80 backdrop-blur-xl p-2 rounded-2xl border border-white/10 flex flex-col gap-2 shadow-2xl">
                  <button className="p-3 hover:bg-white/10 rounded-xl text-white transition-all"><Maximize2 size={20} /></button>
                  <div className="h-[1px] bg-white/10 mx-2" />
                  <button className="p-3 hover:bg-white/10 rounded-xl text-white transition-all text-lg font-bold">+</button>
                  <button className="p-3 hover:bg-white/10 rounded-xl text-white transition-all text-lg font-bold">-</button>
                </div>
                <div className="bg-slate-900/80 backdrop-blur-xl p-3 rounded-2xl border border-white/10 shadow-2xl">
                  <Search size={20} className="text-slate-400" />
                </div>
              </div>
            </div>

            <div className="flex justify-between items-end">
              <div className="bg-slate-900/80 backdrop-blur-xl p-6 rounded-3xl border border-white/10 pointer-events-auto max-w-sm shadow-2xl">
                <div className="flex items-center gap-2 mb-4">
                  <Zap size={18} className="text-amber-400" />
                  <span className="text-xs font-bold text-white uppercase tracking-widest">Cluster Intelligence</span>
                </div>
                <h4 className="text-lg font-bold text-white mb-2">Sialkot Surgical Cluster</h4>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  Identified 450+ surgical instrument units within a 5km radius. High potential for shared common facility centers and specialized export infrastructure.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
                    <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Density</p>
                    <p className="text-sm font-bold text-white">84 Units / km²</p>
                  </div>
                  <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
                    <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Growth</p>
                    <p className="text-sm font-bold text-emerald-400">+12% YoY</p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900/80 backdrop-blur-xl p-4 rounded-2xl border border-white/10 pointer-events-auto shadow-2xl">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-teal-500 rounded-full shadow-[0_0_10px_rgba(20,184,166,0.5)]" />
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Textiles</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Chemicals</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-amber-500 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Surgical</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mock Spatial Points */}
          <div className="absolute inset-0 pointer-events-none">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((_, i) => (
              <motion.div 
                key={i}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.05 }}
                style={{ 
                  top: `${15 + Math.random() * 70}%`, 
                  left: `${15 + Math.random() * 70}%` 
                }}
                className="absolute pointer-events-auto cursor-pointer group"
              >
                <div className={cn(
                  "w-3 h-3 rounded-full border border-white/20 shadow-lg transition-all group-hover:scale-150",
                  i % 3 === 0 ? "bg-teal-500 shadow-teal-500/40" : 
                  i % 3 === 1 ? "bg-blue-500 shadow-blue-500/40" : "bg-amber-500 shadow-amber-500/40"
                )} />
                <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[8px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity z-50">
                  Industrial Unit {1000 + i}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 mb-6 flex items-center gap-2">
              <TrendingUp size={16} className="text-teal-600" />
              Cluster Hotspots
            </h3>
            <div className="space-y-4">
              {[
                { name: 'Lahore South', count: 1240, sector: 'Textiles', trend: 'Growing' },
                { name: 'Faisalabad West', count: 850, sector: 'Chemicals', trend: 'Stable' },
                { name: 'Sialkot North', count: 620, sector: 'Surgical', trend: 'Growing' },
                { name: 'Gujranwala IE', count: 480, sector: 'Electronics', trend: 'Emerging' },
              ].map((cluster, i) => (
                <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:bg-teal-50 hover:border-teal-100 transition-all cursor-pointer">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-800">{cluster.name}</span>
                    <span className={cn(
                      "text-[8px] font-bold uppercase px-1.5 py-0.5 rounded",
                      cluster.trend === 'Growing' ? "bg-emerald-100 text-emerald-700" : 
                      cluster.trend === 'Emerging' ? "bg-blue-100 text-blue-700" : "bg-slate-200 text-slate-600"
                    )}>{cluster.trend}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-500">{cluster.sector}</span>
                    <span className="text-[10px] font-bold text-slate-900">{cluster.count} Units</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Info size={16} className="text-indigo-600" />
              Policy Value
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Spatial intelligence allows policy makers to identify infrastructure gaps, plan industrial corridors, and optimize resource allocation based on actual industrial density.
            </p>
            <div className="mt-6 p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
              <p className="text-[10px] font-bold text-indigo-700 uppercase mb-2">Recommendation</p>
              <p className="text-[10px] text-indigo-600 leading-relaxed">
                Establish a specialized waste management plant in the Gujranwala cluster to support the growing electronics sector.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GISIntelligence;

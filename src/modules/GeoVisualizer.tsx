import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Map as MapIcon, 
  Layers, 
  Maximize2, 
  Filter, 
  Search, 
  Info,
  Building2,
  MapPin,
  TrendingUp,
  Activity
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  Treemap
} from 'recharts';
import { cn } from '../lib/utils';

const districtData = [
  { name: 'Lahore', count: 18500, color: '#0D9488' },
  { name: 'Faisalabad', count: 14200, color: '#0D9488' },
  { name: 'Sialkot', count: 9800, color: '#0D9488' },
  { name: 'Gujranwala', count: 8600, color: '#0D9488' },
  { name: 'Multan', count: 6400, color: '#0D9488' },
  { name: 'Rawalpindi', count: 5200, color: '#0D9488' },
  { name: 'Sheikhupura', count: 4800, color: '#0D9488' },
  { name: 'Kasur', count: 2500, color: '#0D9488' },
];

const sectorDistribution = [
  { name: 'Textiles', children: [{ name: 'Spinning', size: 400 }, { name: 'Weaving', size: 300 }, { name: 'Garments', size: 500 }] },
  { name: 'Leather', children: [{ name: 'Tanning', size: 200 }, { name: 'Footwear', size: 350 }] },
  { name: 'Surgical', children: [{ name: 'Instruments', size: 450 }] },
  { name: 'Sports', children: [{ name: 'Goods', size: 380 }] },
  { name: 'Chemicals', children: [{ name: 'Basic', size: 220 }, { name: 'Specialty', size: 180 }] },
];

const GeoVisualizer = () => {
  const [selectedDistrict, setSelectedDistrict] = useState('Lahore');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Geographic Distribution Visualizer</h2>
          <p className="text-slate-500 text-sm">Spatial analysis of industrial baseline data across Punjab districts and clusters.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-white border border-slate-200 rounded-xl p-1">
            <button className="px-3 py-1.5 bg-slate-100 text-slate-900 text-xs font-bold rounded-lg transition-all">Map View</button>
            <button className="px-3 py-1.5 text-slate-500 text-xs font-bold rounded-lg hover:bg-slate-50 transition-all">Satellite</button>
          </div>
          <button className="p-2 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-all">
            <Layers size={20} />
          </button>
        </div>
      </div>

      {/* Main Map Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 bg-slate-900 rounded-3xl h-[600px] relative overflow-hidden shadow-2xl border border-slate-800">
          {/* Mock Map Background */}
          <div className="absolute inset-0 opacity-40">
            <img 
              src="https://picsum.photos/seed/punjab-map/1200/800?blur=2" 
              alt="Map Background" 
              className="w-full h-full object-cover grayscale"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Map Overlay Elements */}
          <div className="absolute inset-0 p-8 flex flex-col justify-between pointer-events-none">
            <div className="flex justify-between items-start">
              <div className="bg-slate-900/80 backdrop-blur-md p-4 rounded-2xl border border-white/10 pointer-events-auto">
                <div className="flex items-center gap-2 mb-3">
                  <Filter size={14} className="text-teal-400" />
                  <span className="text-[10px] font-bold text-white uppercase tracking-widest">Map Layers</span>
                </div>
                <div className="space-y-2">
                  {['District Boundaries', 'Industrial Points', 'Density Heatmap', 'Cluster Hotspots'].map((layer, i) => (
                    <label key={i} className="flex items-center gap-2 cursor-pointer group">
                      <input type="checkbox" defaultChecked={i < 2} className="w-3 h-3 rounded border-white/20 bg-white/10 text-teal-500 focus:ring-0" />
                      <span className="text-[10px] text-slate-400 group-hover:text-white transition-colors">{layer}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              <div className="bg-slate-900/80 backdrop-blur-md p-2 rounded-xl border border-white/10 pointer-events-auto flex flex-col gap-2">
                <button className="p-2 hover:bg-white/10 rounded-lg text-white transition-all"><Maximize2 size={18} /></button>
                <div className="h-[1px] bg-white/10" />
                <button className="p-2 hover:bg-white/10 rounded-lg text-white transition-all text-sm font-bold">+</button>
                <button className="p-2 hover:bg-white/10 rounded-lg text-white transition-all text-sm font-bold">-</button>
              </div>
            </div>

            <div className="flex justify-between items-end">
              <div className="bg-slate-900/80 backdrop-blur-md p-4 rounded-2xl border border-white/10 pointer-events-auto max-w-xs">
                <div className="flex items-center gap-2 mb-2">
                  <Activity size={14} className="text-teal-400" />
                  <span className="text-[10px] font-bold text-white uppercase tracking-widest">District Insight: {selectedDistrict}</span>
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed mb-4">
                  High concentration of Textile and Chemical units observed in the northern industrial corridor.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 p-2 rounded-lg border border-white/5">
                    <p className="text-[8px] text-slate-500 font-bold uppercase">Total Units</p>
                    <p className="text-sm font-bold text-white">18,500</p>
                  </div>
                  <div className="bg-white/5 p-2 rounded-lg border border-white/5">
                    <p className="text-[8px] text-slate-500 font-bold uppercase">Density</p>
                    <p className="text-sm font-bold text-white">High</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-slate-900/80 backdrop-blur-md p-3 rounded-xl border border-white/10 pointer-events-auto">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-teal-500 rounded-full" />
                    <span className="text-[8px] text-slate-400 font-bold uppercase">Active</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-amber-500 rounded-full" />
                    <span className="text-[8px] text-slate-400 font-bold uppercase">Pending</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-rose-500 rounded-full" />
                    <span className="text-[8px] text-slate-400 font-bold uppercase">Duplicate</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mock Interactive Points */}
          <div className="absolute inset-0 pointer-events-none">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((_, i) => (
              <motion.div 
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.1 }}
                style={{ 
                  top: `${20 + Math.random() * 60}%`, 
                  left: `${20 + Math.random() * 60}%` 
                }}
                className="absolute w-4 h-4 bg-teal-500/40 rounded-full flex items-center justify-center border border-teal-400/50 pointer-events-auto cursor-pointer hover:scale-150 transition-all group"
              >
                <div className="w-1.5 h-1.5 bg-teal-400 rounded-full" />
                <div className="absolute bottom-full mb-2 bg-slate-900 text-white text-[8px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity">
                  Industrial Cluster {i + 1}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
              <TrendingUp size={16} className="text-teal-600" />
              Top Industrial Districts
            </h3>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={districtData} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748B' }} width={70} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={12}>
                    {districtData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Building2 size={16} className="text-indigo-600" />
              Sector Mix by District
            </h3>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <Treemap
                  data={sectorDistribution}
                  dataKey="size"
                  aspectRatio={4 / 3}
                  stroke="#fff"
                  fill="#0F172A"
                >
                  <Tooltip />
                </Treemap>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-slate-900 rounded-3xl p-6 text-white">
            <div className="flex items-center gap-2 mb-4">
              <Info size={16} className="text-teal-400" />
              <span className="text-xs font-bold uppercase tracking-wider">Spatial Intelligence</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-6">
              Our GIS engine identifies industrial corridors and potential economic zones by analyzing spatial density and sector proximity.
            </p>
            <button className="w-full py-3 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl transition-all border border-white/10">
              Open Advanced GIS Tools
            </button>
          </div>
        </div>
      </div>

      {/* District Detail Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {['Lahore', 'Faisalabad', 'Sialkot', 'Gujranwala'].map((district, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -5 }}
            onClick={() => setSelectedDistrict(district)}
            className={cn(
              "p-5 rounded-2xl border transition-all cursor-pointer",
              selectedDistrict === district ? "bg-teal-50 border-teal-200 shadow-md" : "bg-white border-slate-200 shadow-sm"
            )}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{district}</span>
              <MapPin size={16} className={selectedDistrict === district ? "text-teal-600" : "text-slate-300"} />
            </div>
            <h4 className="text-2xl font-bold text-slate-900 mb-1">{(20 - i * 3) * 1000}</h4>
            <p className="text-[10px] text-slate-500">Total Industrial Units</p>
            <div className="mt-4 h-1 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-teal-500" style={{ width: `${80 - i * 10}%` }} />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default GeoVisualizer;

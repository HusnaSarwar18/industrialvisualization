import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  ExternalLink, 
  MapPin, 
  Building2, 
  Phone, 
  User, 
  Tag,
  ChevronDown,
  MoreHorizontal,
  BadgeCheck,
  AlertCircle,
  Clock
} from 'lucide-react';
import { MOCK_UNITS } from '../mockData';
import { DISTRICTS, SECTORS, RecordStatus, IndustrialUnit } from '../types';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const DirectoryExplorer = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('All');
  const [selectedSector, setSelectedSector] = useState<string>('All');
  const [selectedUnit, setSelectedUnit] = useState<IndustrialUnit | null>(null);

  const filteredUnits = useMemo(() => {
    return MOCK_UNITS.filter(unit => {
      const matchesSearch = unit.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            unit.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDistrict = selectedDistrict === 'All' || unit.district === selectedDistrict;
      const matchesSector = selectedSector === 'All' || unit.sector === selectedSector;
      return matchesSearch && matchesDistrict && matchesSector;
    });
  }, [searchTerm, selectedDistrict, selectedSector]);

  const statsByDistrict = useMemo(() => {
    const stats: Record<string, number> = {};
    MOCK_UNITS.forEach(u => {
      stats[u.district] = (stats[u.district] || 0) + 1;
    });
    return stats;
  }, []);

  const getStatusColor = (status: RecordStatus) => {
    switch (status) {
      case 'Verified': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Assigned': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Revisit': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Duplicate': return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'Standardized': return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Stats */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 bg-teal-100 text-teal-700 text-[10px] font-bold rounded uppercase tracking-wider">
              Baseline Data
            </span>
            <h2 className="text-2xl font-bold text-slate-900">Punjab Industries Directory Explorer</h2>
          </div>
          <p className="text-slate-500 text-sm">Browsing 150 administrative baseline records from official directory sources.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-bold rounded-xl hover:bg-slate-50 transition-all">
            <Download size={16} />
            Export Baseline
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white text-sm font-bold rounded-xl hover:bg-teal-700 transition-all shadow-lg shadow-teal-600/20">
            <BadgeCheck size={16} />
            Verify All Records
          </button>
        </div>
      </div>

      {/* District Quick Select */}
      <div className="flex items-center gap-3 overflow-x-auto pb-2 custom-scrollbar">
        <button 
          onClick={() => setSelectedDistrict('All')}
          className={cn(
            "px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border",
            selectedDistrict === 'All' 
              ? "bg-slate-900 text-white border-slate-900" 
              : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
          )}
        >
          All Districts ({MOCK_UNITS.length})
        </button>
        {DISTRICTS.map(district => (
          <button 
            key={district}
            onClick={() => setSelectedDistrict(district)}
            className={cn(
              "px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border",
              selectedDistrict === district 
                ? "bg-teal-600 text-white border-teal-600" 
                : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
            )}
          >
            {district} ({statsByDistrict[district] || 0})
          </button>
        ))}
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by unit name, ID, or address..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <select 
              className="appearance-none pl-4 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-all cursor-pointer"
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
            >
              <option value="All">All Sectors</option>
              {SECTORS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
          </div>
          <button className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-100 transition-all">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* Results Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Unit Information</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">District / Tehsil</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Industrial Sector</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Category</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUnits.length > 0 ? filteredUnits.map((unit) => (
                <tr 
                  key={unit.id} 
                  className="hover:bg-slate-50/50 transition-colors group cursor-pointer"
                  onClick={() => setSelectedUnit(unit)}
                >
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-slate-900 group-hover:text-teal-600 transition-colors">{unit.name}</span>
                      <span className="text-[10px] font-mono text-slate-400 mt-0.5">{unit.id}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-slate-600">
                      <MapPin size={14} className="text-slate-400" />
                      <div className="flex flex-col">
                        <span className="text-xs font-medium">{unit.district}</span>
                        <span className="text-[10px] text-slate-400">{unit.tehsil}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 text-slate-700 text-[10px] font-bold rounded-md">
                      <Building2 size={12} />
                      {unit.sector}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "text-xs font-medium",
                      unit.category === 'Large' ? "text-indigo-600" : 
                      unit.category === 'Medium' ? "text-blue-600" : "text-slate-600"
                    )}>
                      {unit.category} Scale
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-1 text-[10px] font-bold rounded-full border",
                      getStatusColor(unit.verificationStatus)
                    )}>
                      {unit.verificationStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                        <Search size={24} />
                      </div>
                      <p className="text-slate-500 font-medium">No records found matching your criteria.</p>
                      <button 
                        onClick={() => {setSearchTerm(''); setSelectedDistrict('All'); setSelectedSector('All');}}
                        className="text-teal-600 text-sm font-bold hover:underline"
                      >
                        Reset all filters
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <p className="text-xs text-slate-500 font-medium">
            Showing <span className="text-slate-900">{filteredUnits.length}</span> of <span className="text-slate-900">{MOCK_UNITS.length}</span> baseline records
          </p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 bg-white border border-slate-200 rounded text-xs font-bold text-slate-400 cursor-not-allowed">Previous</button>
            <button className="px-3 py-1 bg-white border border-slate-200 rounded text-xs font-bold text-slate-600 hover:bg-slate-50">Next</button>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedUnit && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedUnit(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="bg-[#0F172A] p-8 text-white relative">
                <button 
                  onClick={() => setSelectedUnit(null)}
                  className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition-all"
                >
                  <ChevronDown size={24} className="rotate-180" />
                </button>
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-2 py-0.5 bg-teal-500 text-white text-[10px] font-bold rounded uppercase tracking-widest">
                    {selectedUnit.id}
                  </span>
                  <span className={cn(
                    "px-2 py-0.5 text-[10px] font-bold rounded uppercase tracking-widest border border-white/20",
                    selectedUnit.status === 'Active' ? "bg-emerald-500/20 text-emerald-400" : "bg-rose-500/20 text-rose-400"
                  )}>
                    {selectedUnit.status}
                  </span>
                </div>
                <h3 className="text-3xl font-bold mb-2">{selectedUnit.name}</h3>
                <div className="flex items-center gap-4 text-slate-400 text-sm">
                  <div className="flex items-center gap-1.5">
                    <MapPin size={16} />
                    {selectedUnit.district}, {selectedUnit.tehsil}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Tag size={16} />
                    {selectedUnit.sector}
                  </div>
                </div>
              </div>

              <div className="p-8 grid grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Contact Information</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-sm text-slate-600">
                        <User size={16} className="text-slate-400" />
                        <span className="font-medium">{selectedUnit.contactPerson}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-slate-600">
                        <Phone size={16} className="text-slate-400" />
                        <span className="font-medium">{selectedUnit.phone}</span>
                      </div>
                      <div className="flex items-start gap-3 text-sm text-slate-600">
                        <MapPin size={16} className="text-slate-400 mt-0.5" />
                        <span className="font-medium leading-relaxed">{selectedUnit.address}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Operational Details</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Category</p>
                        <p className="text-sm font-bold text-slate-800">{selectedUnit.category} Scale</p>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Workforce</p>
                        <p className="text-sm font-bold text-slate-800">{selectedUnit.workforceBand} Employees</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Census Status</h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="flex items-center gap-2">
                          <BadgeCheck size={18} className="text-teal-500" />
                          <span className="text-sm font-medium text-slate-700">Verification</span>
                        </div>
                        <span className={cn(
                          "px-2 py-0.5 text-[10px] font-bold rounded-full border",
                          getStatusColor(selectedUnit.verificationStatus)
                        )}>
                          {selectedUnit.verificationStatus}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="flex items-center gap-2">
                          <MapPin size={18} className="text-indigo-500" />
                          <span className="text-sm font-medium text-slate-700">GPS Capture</span>
                        </div>
                        <span className={cn(
                          "px-2 py-0.5 text-[10px] font-bold rounded-full border",
                          selectedUnit.gpsStatus === 'Captured' ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-slate-100 text-slate-500 border-slate-200"
                        )}>
                          {selectedUnit.gpsStatus}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="flex items-center gap-2">
                          <AlertCircle size={18} className="text-rose-500" />
                          <span className="text-sm font-medium text-slate-700">Duplicate Risk</span>
                        </div>
                        <span className={cn(
                          "px-2 py-0.5 text-[10px] font-bold rounded-full border",
                          selectedUnit.duplicateRisk === 'High' ? "bg-rose-50 text-rose-700 border-rose-200" : 
                          selectedUnit.duplicateRisk === 'Medium' ? "bg-amber-50 text-amber-700 border-amber-200" : "bg-emerald-50 text-emerald-700 border-emerald-200"
                        )}>
                          {selectedUnit.duplicateRisk} Risk
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-900 rounded-2xl p-4 text-white">
                    <div className="flex items-center gap-2 mb-3">
                      <Clock size={16} className="text-teal-400" />
                      <span className="text-xs font-bold uppercase tracking-wider">Last Sync</span>
                    </div>
                    <p className="text-sm font-medium text-slate-300">Updated on March 10, 2024</p>
                    <div className="mt-4 flex gap-2">
                      <button className="flex-1 py-2 bg-teal-500 hover:bg-teal-600 text-white text-xs font-bold rounded-lg transition-all">
                        Assign Field Team
                      </button>
                      <button className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all">
                        <ExternalLink size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DirectoryExplorer;

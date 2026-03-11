import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  UserPlus, 
  MapPin, 
  Calendar, 
  ChevronRight, 
  MoreHorizontal,
  Briefcase,
  Clock,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { cn } from '../lib/utils';

const regions = [
  { 
    name: 'North Region', 
    manager: 'Ahmed Khan', 
    districts: ['Rawalpindi', 'Sargodha', 'Jehlum'], 
    teams: 12, 
    progress: 45,
    status: 'On Track'
  },
  { 
    name: 'Central Region', 
    manager: 'Sarah Malik', 
    districts: ['Lahore', 'Faisalabad', 'Sialkot', 'Gujranwala'], 
    teams: 24, 
    progress: 62,
    status: 'Ahead'
  },
  { 
    name: 'South Region', 
    manager: 'Usman Ali', 
    districts: ['Multan', 'Sahiwal', 'Bahawalpur'], 
    teams: 10, 
    progress: 38,
    status: 'Lagging'
  },
];

const FieldAssignment = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Field Assignment & Regional Deployment</h2>
          <p className="text-slate-500 text-sm">Managing the deployment of field enumerators and supervisors across Punjab.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-bold rounded-xl hover:bg-slate-50 transition-all">
            <UserPlus size={16} />
            Hire Enumerators
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white text-sm font-bold rounded-xl hover:bg-teal-700 transition-all shadow-lg shadow-teal-600/20">
            <Briefcase size={16} />
            Create Work Package
          </button>
        </div>
      </div>

      {/* Region Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {regions.map((region, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -5 }}
            className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
          >
            <div className="p-6 border-b border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <span className={cn(
                  "px-2 py-0.5 text-[10px] font-bold rounded uppercase tracking-widest",
                  region.status === 'Ahead' ? "bg-emerald-100 text-emerald-700" : 
                  region.status === 'Lagging' ? "bg-rose-100 text-rose-700" : "bg-blue-100 text-blue-700"
                )}>
                  {region.status}
                </span>
                <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal size={18} /></button>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-1">{region.name}</h3>
              <p className="text-xs text-slate-500 mb-4">Manager: <span className="font-bold text-slate-700">{region.manager}</span></p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {region.districts.map(d => (
                  <span key={d} className="px-2 py-1 bg-slate-50 text-slate-600 text-[10px] font-medium rounded-md border border-slate-100">
                    {d}
                  </span>
                ))}
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Field Progress</span>
                  <span className="font-bold text-slate-900">{region.progress}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${region.progress}%` }}
                    className={cn(
                      "h-full rounded-full",
                      region.status === 'Ahead' ? "bg-emerald-500" : 
                      region.status === 'Lagging' ? "bg-rose-500" : "bg-blue-500"
                    )}
                  />
                </div>
              </div>
            </div>
            
            <div className="bg-slate-50 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users size={16} className="text-slate-400" />
                <span className="text-xs font-bold text-slate-700">{region.teams} Active Teams</span>
              </div>
              <button className="text-teal-600 text-xs font-bold flex items-center gap-1 hover:underline">
                View Details
                <ChevronRight size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Assignment Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">District Allocation & Team Load</h3>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-emerald-500 rounded-full" />
              <span className="text-[10px] font-bold text-slate-400 uppercase">Balanced</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-rose-500 rounded-full" />
              <span className="text-[10px] font-bold text-slate-400 uppercase">Overloaded</span>
            </div>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">District</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Supervisor</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Enumerators</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Assigned Units</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Daily Target</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Load Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { district: 'Lahore', supervisor: 'Zahid Mehmood', enumerators: 45, units: 18500, target: 450, status: 'Overloaded' },
                { district: 'Faisalabad', supervisor: 'Irfan Qureshi', enumerators: 38, units: 14200, target: 380, status: 'Balanced' },
                { district: 'Sialkot', supervisor: 'Noman Ejaz', enumerators: 25, units: 9800, target: 250, status: 'Balanced' },
                { district: 'Gujranwala', supervisor: 'Asif Bashir', enumerators: 22, units: 8600, target: 220, status: 'Balanced' },
                { district: 'Multan', supervisor: 'Rizwan Shah', enumerators: 18, units: 6400, target: 180, status: 'Balanced' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className="text-slate-400" />
                      <span className="text-sm font-bold text-slate-800">{row.district}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{row.supervisor}</td>
                  <td className="px-6 py-4 text-sm text-slate-600 font-medium">{row.enumerators} Teams</td>
                  <td className="px-6 py-4 text-sm text-slate-600 font-bold">{row.units.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{row.target} / day</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-1 text-[10px] font-bold rounded-full border",
                      row.status === 'Balanced' ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-rose-50 text-rose-700 border-rose-200"
                    )}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Deployment Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Deployment Timeline</h3>
          <div className="space-y-6">
            {[
              { phase: 'Pilot Phase', date: 'Mar 01 - Mar 15', status: 'Completed', icon: CheckCircle2, color: 'text-emerald-500' },
              { phase: 'Central Region Rollout', date: 'Mar 16 - Apr 30', status: 'Active', icon: Clock, color: 'text-blue-500' },
              { phase: 'North Region Rollout', date: 'May 01 - Jun 15', status: 'Pending', icon: Calendar, color: 'text-slate-300' },
              { phase: 'South Region Rollout', date: 'Jun 16 - Jul 31', status: 'Pending', icon: Calendar, color: 'text-slate-300' },
            ].map((step, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className={cn("mt-1", step.color)}>
                  <step.icon size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-bold text-slate-800">{step.phase}</h4>
                    <span className={cn("text-[10px] font-bold uppercase tracking-wider", step.color)}>{step.status}</span>
                  </div>
                  <p className="text-xs text-slate-500">{step.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 rounded-3xl p-8 text-white">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle size={20} className="text-amber-400" />
            <h3 className="text-lg font-bold">Operational Alerts</h3>
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
              <p className="text-xs font-bold text-amber-400 mb-1 uppercase tracking-wider">Lagging Area</p>
              <p className="text-sm text-slate-300">South Region (Multan) is 12% behind schedule due to extreme weather conditions.</p>
              <button className="mt-3 text-xs font-bold text-white hover:underline">Redeploy Teams</button>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
              <p className="text-xs font-bold text-teal-400 mb-1 uppercase tracking-wider">Capacity Update</p>
              <p className="text-sm text-slate-300">Central Region has successfully onboarded 15 additional enumerators for Sialkot cluster.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FieldAssignment;

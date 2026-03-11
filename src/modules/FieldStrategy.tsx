/**
 * Field Strategy — Math and visualization support.
 * Presentation-ready tables and charts from the verified operational model.
 */

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  Cell,
  Legend,
} from 'recharts';
import {
  Calculator,
  Users,
  Calendar,
  Target,
  MapPin,
  ShieldCheck,
  TrendingUp,
  LayoutGrid,
} from 'lucide-react';
import { cn } from '../lib/utils';
import {
  TOTAL_UNITS,
  TOTAL_DISTRICTS,
  TOTAL_FIELD_DAYS,
  FIELD_MONTHS,
  ASSIGNMENT_DURATION_MONTHS,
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
  getScenarioComparisonChartData,
  getStaffingComparisonChartData,
  getMonthWiseTimelineChartData,
} from '../operationalModel';

const summaryRows = [
  { item: 'Total industrial units', value: TOTAL_UNITS.toLocaleString() },
  { item: 'Total districts / divisions', value: String(TOTAL_DISTRICTS) },
  { item: 'Total assignment duration (TOR)', value: `${ASSIGNMENT_DURATION_MONTHS} months` },
  { item: 'Full-scale survey duration (Phase 3, TOR)', value: `${FIELD_MONTHS} months` },
  { item: 'Working days per month', value: '26' },
  { item: 'Total field days (full-scale)', value: String(TOTAL_FIELD_DAYS) },
  { item: 'Required daily completion', value: `${REQUIRED_DAILY} surveys/day` },
  { item: 'Planning productivity (surveys/enum/day)', value: String(SURVEYS_PER_ENUMERATOR_DAY_PLANNING) },
  { item: 'Enumerators per team', value: String(ENUMERATORS_PER_TEAM) },
  { item: 'Surveys per team per day (planning)', value: String(SURVEYS_PER_TEAM_DAY_PLANNING) },
  { item: 'Mathematical minimum teams', value: String(TEAMS_MATH_MIN) },
  { item: 'Recommended teams', value: String(RECOMMENDED_STAFFING.teams) },
  { item: 'Recommended total project staff', value: String(RECOMMENDED_STAFFING.totalProject) },
];

const FieldStrategy = () => {
  const scenarioChartData = useMemo(() => getScenarioComparisonChartData(), []);
  const staffingChartData = useMemo(() => getStaffingComparisonChartData(), []);
  const timelineChartData = useMemo(() => getMonthWiseTimelineChartData(), []);

  const dailyRequirementData = [
    { name: 'Required', value: REQUIRED_DAILY, fill: '#0d9488' },
    { name: '18 teams (24/team)', value: 18 * 24, fill: '#64748b' },
  ];

  const districtLoadSummary = useMemo(() => {
    const high = DISTRICT_LOADS.filter((d) => d.loadCategory === 'high').length;
    const medium = DISTRICT_LOADS.filter((d) => d.loadCategory === 'medium').length;
    const low = DISTRICT_LOADS.filter((d) => d.loadCategory === 'low').length;
    return [
      { category: 'High load', count: high, fill: '#f43f5e' },
      { category: 'Medium load', count: medium, fill: '#f59e0b' },
      { category: 'Low load', count: low, fill: '#10b981' },
    ];
  }, []);

  return (
    <div className="space-y-10 pb-20">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Field strategy — math & visualization support</h2>
        <p className="text-slate-500 text-sm mt-1">Verified operational model: key numbers, scenarios, staffing, and charts for proposal and reporting.</p>
      </div>

      {/* A. Summary table of key numbers */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
      >
        <div className="p-6 border-b border-slate-100 flex items-center gap-2">
          <Calculator size={20} className="text-teal-600" />
          <h3 className="text-lg font-bold text-slate-900">Key numbers summary</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <tbody>
              {summaryRows.map((row, i) => (
                <tr key={i} className={cn('border-b border-slate-100', i % 2 === 0 ? 'bg-slate-50/50' : '')}>
                  <td className="p-4 text-sm text-slate-600">{row.item}</td>
                  <td className="p-4 text-sm font-bold text-slate-900">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.section>

      {/* B. Scenario comparison table */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
      >
        <div className="p-6 border-b border-slate-100 flex items-center gap-2">
          <TrendingUp size={20} className="text-teal-600" />
          <h3 className="text-lg font-bold text-slate-900">Productivity scenario comparison</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50">
                <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Scenario</th>
                <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Surveys/enum/day</th>
                <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Surveys/team/day</th>
                <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Total output (18 teams, {TOTAL_FIELD_DAYS} d)</th>
                <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">70K achievable</th>
              </tr>
            </thead>
            <tbody>
              {PRODUCTIVITY_SCENARIOS.map((s) => (
                <tr key={s.id} className="border-b border-slate-100 hover:bg-slate-50/50">
                  <td className="p-4 text-sm font-bold text-slate-800">{s.name}</td>
                  <td className="p-4 text-sm text-slate-700">{s.surveysPerEnumPerDay}</td>
                  <td className="p-4 text-sm text-slate-700">{s.surveysPerTeamPerDay}</td>
                  <td className="p-4 text-sm font-medium text-slate-900">{s.totalOutput208Days.toLocaleString()}</td>
                  <td className="p-4">
                    <span className={cn(
                      'px-2 py-0.5 text-[10px] font-bold rounded uppercase',
                      s.targetAchievable ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                    )}>
                      {s.targetAchievable ? 'Yes' : 'No'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.section>

      {/* C. Staffing comparison table */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
      >
        <div className="p-6 border-b border-slate-100 flex items-center gap-2">
          <Users size={20} className="text-teal-600" />
          <h3 className="text-lg font-bold text-slate-900">Staffing model comparison</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50">
                <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Model</th>
                <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Enumerators</th>
                <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Supervisors</th>
                <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Regional</th>
                <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">QA</th>
                <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">IT/MIS</th>
                <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">PMU</th>
                <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Total</th>
              </tr>
            </thead>
            <tbody>
              {STAFFING_MODELS.map((m) => (
                <tr key={m.id} className={cn('border-b border-slate-100', m.teams === 18 ? 'bg-teal-50/50' : '')}>
                  <td className="p-4 text-sm font-bold text-slate-800">{m.teams} teams</td>
                  <td className="p-4 text-sm text-slate-700">{m.enumerators}</td>
                  <td className="p-4 text-sm text-slate-700">{m.supervisors}</td>
                  <td className="p-4 text-sm text-slate-700">{m.regionalManagers}</td>
                  <td className="p-4 text-sm text-slate-700">{m.qa}</td>
                  <td className="p-4 text-sm text-slate-700">{m.itMis}</td>
                  <td className="p-4 text-sm text-slate-700">{m.pmu}</td>
                  <td className="p-4 text-sm font-bold text-slate-900">{m.totalProject}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.section>

      {/* D. District deployment concept */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
      >
        <div className="p-6 border-b border-slate-100 flex items-center gap-2">
          <MapPin size={20} className="text-teal-600" />
          <h3 className="text-lg font-bold text-slate-900">District deployment concept (3 regions, pooled teams)</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50">
                <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Region</th>
                <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Team pool</th>
                <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Focus</th>
              </tr>
            </thead>
            <tbody>
              {REGION_NAMES.map((region, i) => (
                <tr key={region} className="border-b border-slate-100">
                  <td className="p-4 text-sm font-bold text-slate-800">{region}</td>
                  <td className="p-4 text-sm text-slate-700">6 teams</td>
                  <td className="p-4 text-sm text-slate-600">High/medium load first; redeploy to low-load when districts close.</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.section>

      {/* E. Timeline table */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
      >
        <div className="p-6 border-b border-slate-100 flex items-center gap-2">
          <Calendar size={20} className="text-teal-600" />
          <h3 className="text-lg font-bold text-slate-900">Field execution timeline</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50">
                <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Phase</th>
                <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Duration</th>
                <th className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Activities</th>
              </tr>
            </thead>
            <tbody>
              {TIMELINE_PHASES.map((phase, i) => (
                <tr key={i} className="border-b border-slate-100">
                  <td className="p-4 text-sm font-bold text-slate-800">{phase.phase}</td>
                  <td className="p-4 text-sm text-slate-600">{phase.duration}</td>
                  <td className="p-4 text-sm text-slate-600">{phase.activities}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.section>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 1. Daily output requirement */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm"
        >
          <h4 className="text-sm font-bold text-slate-900 mb-2">Daily output requirement</h4>
          <p className="text-[10px] text-slate-500 mb-4">Target vs planned capacity (18 teams × 24/team).</p>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyRequirementData} layout="vertical" margin={{ left: 60 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis dataKey="name" type="category" width={55} tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {dailyRequirementData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* 2. Enumerator productivity comparison */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm"
        >
          <h4 className="text-sm font-bold text-slate-900 mb-2">Enumerator productivity by scenario</h4>
          <p className="text-[10px] text-slate-500 mb-4">Surveys per enumerator per day (effective).</p>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={scenarioChartData} margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="surveysPerEnum" name="Surveys/enum/day" fill="#0d9488" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* 3. Scenario-based total output */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm"
        >
          <h4 className="text-sm font-bold text-slate-900 mb-2">Scenario-based total output (18 teams, {TOTAL_FIELD_DAYS} days)</h4>
          <p className="text-[10px] text-slate-500 mb-4">Total surveys vs 70,000 target.</p>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={scenarioChartData} margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="totalOutput" name="Total output" fill="#0d9488" radius={[4, 4, 0, 0]} />
                <Bar dataKey="target" name="Target (70K)" fill="#94a3b8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* 4. Staffing model comparison (stacked) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm"
        >
          <h4 className="text-sm font-bold text-slate-900 mb-2">Staffing model comparison</h4>
          <p className="text-[10px] text-slate-500 mb-4">Total project staff by model (enum, sup, QA, other).</p>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={staffingChartData} margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Legend />
                <Bar dataKey="enumerators" name="Enumerators" stackId="a" fill="#0d9488" radius={[0, 0, 0, 0]} />
                <Bar dataKey="supervisors" name="Supervisors" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} />
                <Bar dataKey="qa" name="QA" stackId="a" fill="#8b5cf6" radius={[0, 0, 0, 0]} />
                <Bar dataKey="other" name="Regional+IT+PMU" stackId="a" fill="#64748b" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* 5. District load category */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm"
        >
          <h4 className="text-sm font-bold text-slate-900 mb-2">District load category (41 districts)</h4>
          <p className="text-[10px] text-slate-500 mb-4">High / medium / low for pooled deployment.</p>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={districtLoadSummary} margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="category" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="count" name="Districts">
                  {districtLoadSummary.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* 6. Month-wise execution timeline (Gantt-style as progress) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm"
        >
          <h4 className="text-sm font-bold text-slate-900 mb-2">Month-wise execution progress</h4>
          <p className="text-[10px] text-slate-500 mb-4">Cumulative progress over {ASSIGNMENT_DURATION_MONTHS} months (TOR).</p>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineChartData}>
                <defs>
                  <linearGradient id="colorProgressField" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Area type="monotone" dataKey="progress" stroke="#0d9488" strokeWidth={2} fill="url(#colorProgressField)" name="Cumulative %" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Regional deployment structure (visual boxes) */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm"
      >
        <div className="flex items-center gap-2 mb-6">
          <LayoutGrid size={20} className="text-teal-600" />
          <h3 className="text-lg font-bold text-slate-900">Regional deployment structure</h3>
        </div>
        <p className="text-slate-500 text-sm mb-6">18 teams pooled across 3 regions; 6 teams per region. High-load districts first; teams redeploy when districts close.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REGION_NAMES.map((region, i) => (
            <div key={region} className="p-6 rounded-2xl border-2 border-slate-200 bg-slate-50/50">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Region</div>
              <div className="text-xl font-bold text-slate-900 mb-4">{region}</div>
              <div className="space-y-2 text-sm text-slate-600">
                <p>6 teams (24 enum, 6 sup)</p>
                <p>Regional manager × 1</p>
                <p>Pooled deployment by district load</p>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Final recommendation callout */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-[#0F172A] rounded-3xl p-8 text-white"
      >
        <div className="flex items-center gap-2 mb-4">
          <ShieldCheck size={22} className="text-teal-400" />
          <h3 className="text-xl font-bold">Final recommendation</h3>
        </div>
        <p className="text-slate-300 text-sm leading-relaxed mb-6">
          Best team model: <strong className="text-white">{RECOMMENDED_STAFFING.teams} teams</strong>. Best staffing: {RECOMMENDED_STAFFING.totalProject} total staff ({RECOMMENDED_STAFFING.enumerators} enumerators, {RECOMMENDED_STAFFING.supervisors} supervisors, {RECOMMENDED_STAFFING.qa} QA, {RECOMMENDED_STAFFING.itMis} IT/MIS, 3 regional, 3 PMU). Per TOR: {FIELD_MONTHS}-month full-scale survey; {ASSIGNMENT_DURATION_MONTHS} months total consultancy. Use practical productivity (5.5 effective surveys/enum/day) and 3 regional pools with pooled deployment.
        </p>
        <div className="flex flex-wrap gap-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          <span>70,000 target</span>
          <span>{REQUIRED_DAILY} surveys/day</span>
          <span>{TOTAL_FIELD_DAYS} field days (Phase 3)</span>
          <span>18 teams recommended</span>
        </div>
      </motion.section>
    </div>
  );
};

export default FieldStrategy;

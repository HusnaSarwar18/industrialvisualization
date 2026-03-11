/**
 * Verified industrial census operational model.
 * Single source of truth for field strategy, staffing, and scenarios.
 * No backend — all derived client-side.
 */

// ─── TASK 1: Mathematical constants (aligned with TOR Section 9 & Deliverables) ───
// TOR: Total consultancy = 10 months. Phase 3 Full-Scale Survey = 7 months.
export const TOTAL_UNITS = 70_000;
export const TOTAL_DISTRICTS = 41;
export const ASSIGNMENT_DURATION_MONTHS = 10; // TOR Section 9: Time Duration of Proposed Consultancy = 10 months
export const FIELD_MONTHS = 7; // TOR Phase 3: Full-scale survey in all divisions = 7 months
export const WORKING_DAYS_PER_MONTH = 26;
export const TOTAL_FIELD_DAYS = FIELD_MONTHS * WORKING_DAYS_PER_MONTH; // 182

export const REQUIRED_DAILY = Math.ceil(TOTAL_UNITS / TOTAL_FIELD_DAYS); // 385

export const SURVEYS_PER_ENUMERATOR_DAY_PLANNING = 6;
export const ENUMERATORS_PER_TEAM = 4;
export const SURVEYS_PER_TEAM_DAY_PLANNING = ENUMERATORS_PER_TEAM * SURVEYS_PER_ENUMERATOR_DAY_PLANNING; // 24

// Teams = Total units / (Field days × Surveys per enumerator per day × Enumerators per team)
export const TEAMS_MATH_MIN = Math.ceil(
  TOTAL_UNITS / (TOTAL_FIELD_DAYS * SURVEYS_PER_ENUMERATOR_DAY_PLANNING * ENUMERATORS_PER_TEAM)
); // 15

export const REGIONS_COUNT = 3;
export const REGION_NAMES = ['North', 'Central', 'South'] as const;

// ─── TASK 2: Productivity scenarios ──────────────────────────────────────
export type ScenarioId = 'conservative' | 'practical' | 'aggressive';

export interface ProductivityScenario {
  id: ScenarioId;
  name: string;
  surveysPerEnumPerDay: number;
  surveysPerTeamPerDay: number;
  teamsNeededFor337: number;
  dailyOutput18Teams: number;
  totalOutput208Days: number;
  targetAchievable: boolean;
  riskSummary: string;
}

export const PRODUCTIVITY_SCENARIOS: ProductivityScenario[] = [
  {
    id: 'conservative',
    name: 'Conservative',
    surveysPerEnumPerDay: 4.5,
    surveysPerTeamPerDay: 18,
    teamsNeededFor337: Math.ceil(REQUIRED_DAILY / 18),
    dailyOutput18Teams: 18 * 18,
    totalOutput208Days: 18 * 18 * TOTAL_FIELD_DAYS,
    targetAchievable: false,
    riskSummary: 'High nonresponse, difficult geography, more revisits.',
  },
  {
    id: 'practical',
    name: 'Practical (recommended)',
    surveysPerEnumPerDay: 5.5,
    surveysPerTeamPerDay: 22,
    teamsNeededFor337: Math.ceil(REQUIRED_DAILY / 22),
    dailyOutput18Teams: 18 * 22,
    totalOutput208Days: 18 * 22 * TOTAL_FIELD_DAYS,
    targetAchievable: true,
    riskSummary: 'Moderate nonresponse; manageable with QA and buffer teams.',
  },
  {
    id: 'aggressive',
    name: 'Aggressive',
    surveysPerEnumPerDay: 6,
    surveysPerTeamPerDay: 24,
    teamsNeededFor337: Math.ceil(REQUIRED_DAILY / 24),
    dailyOutput18Teams: 18 * 24,
    totalOutput208Days: 18 * 24 * TOTAL_FIELD_DAYS,
    targetAchievable: true,
    riskSummary: 'Assumes good conditions; little margin for shocks.',
  },
];

// ─── TASK 4: Staffing models (15 / 16 / 18 teams) ───────────────────────────
export interface StaffingModel {
  id: string;
  teams: number;
  enumerators: number;
  supervisors: number;
  regionalManagers: number;
  qa: number;
  itMis: number;
  pmu: number;
  totalField: number;
  totalProject: number;
  dailyOutput: number;
  totalOutput208: number;
  advantages: string;
  weaknesses: string;
  riskLevel: 'High' | 'Moderate' | 'Low';
}

export const STAFFING_MODELS: StaffingModel[] = [
  {
    id: '15-team',
    teams: 15,
    enumerators: 60,
    supervisors: 15,
    regionalManagers: 3,
    qa: 4,
    itMis: 2,
    pmu: 3,
    totalField: 75,
    totalProject: 87,
    dailyOutput: 15 * 24,
    totalOutput208: 15 * 24 * TOTAL_FIELD_DAYS,
    advantages: 'Lowest cost; meets mathematical minimum.',
    weaknesses: 'No buffer; any productivity drop or nonresponse spike risks shortfall.',
    riskLevel: 'High',
  },
  {
    id: '16-team',
    teams: 16,
    enumerators: 64,
    supervisors: 16,
    regionalManagers: 3,
    qa: 5,
    itMis: 2,
    pmu: 3,
    totalField: 80,
    totalProject: 93,
    dailyOutput: 16 * 24,
    totalOutput208: 16 * 24 * TOTAL_FIELD_DAYS,
    advantages: 'Small buffer; cost-efficient.',
    weaknesses: 'Buffer is modest; heavy nonresponse can still stress the plan.',
    riskLevel: 'Moderate',
  },
  {
    id: '18-team',
    teams: 18,
    enumerators: 72,
    supervisors: 18,
    regionalManagers: 3,
    qa: 6,
    itMis: 3,
    pmu: 3,
    totalField: 90,
    totalProject: 105,
    dailyOutput: 18 * 24,
    totalOutput208: 18 * 24 * TOTAL_FIELD_DAYS,
    advantages: 'Solid buffer for revisits, QA, and difficult districts; recommended.',
    weaknesses: 'Higher cost and coordination.',
    riskLevel: 'Low',
  },
];

export const RECOMMENDED_STAFFING = STAFFING_MODELS.find((m) => m.teams === 18)!;

// ─── TASK 5: District deployment (41 districts, load categories) ───────────
export type LoadCategory = 'high' | 'medium' | 'low';
export type RegionId = (typeof REGION_NAMES)[number];

export interface DistrictLoad {
  id: number;
  name: string;
  region: RegionId;
  units: number;
  loadCategory: LoadCategory;
  teamsAllocated: number;
  estDays: number;
}

// Representative 41 districts with units summing to ~70,000; high/medium/low load
export const DISTRICT_LOADS: DistrictLoad[] = [
  { id: 1, name: 'Lahore', region: 'Central', units: 12_200, loadCategory: 'high', teamsAllocated: 3, estDays: 85 },
  { id: 2, name: 'Faisalabad', region: 'Central', units: 8_400, loadCategory: 'high', teamsAllocated: 2, estDays: 95 },
  { id: 3, name: 'Sialkot', region: 'North', units: 5_800, loadCategory: 'high', teamsAllocated: 2, estDays: 65 },
  { id: 4, name: 'Gujranwala', region: 'North', units: 5_200, loadCategory: 'high', teamsAllocated: 2, estDays: 58 },
  { id: 5, name: 'Rawalpindi', region: 'North', units: 3_800, loadCategory: 'medium', teamsAllocated: 1, estDays: 85 },
  { id: 6, name: 'Multan', region: 'South', units: 3_600, loadCategory: 'medium', teamsAllocated: 1, estDays: 80 },
  { id: 7, name: 'Sheikhupura', region: 'Central', units: 2_900, loadCategory: 'medium', teamsAllocated: 1, estDays: 65 },
  { id: 8, name: 'Rahim Yar Khan', region: 'South', units: 2_700, loadCategory: 'medium', teamsAllocated: 1, estDays: 75 },
  { id: 9, name: 'Kasur', region: 'Central', units: 2_400, loadCategory: 'medium', teamsAllocated: 1, estDays: 60 },
  { id: 10, name: 'Sargodha', region: 'Central', units: 2_100, loadCategory: 'medium', teamsAllocated: 1, estDays: 55 },
  { id: 11, name: 'Sahiwal', region: 'Central', units: 1_800, loadCategory: 'medium', teamsAllocated: 1, estDays: 48 },
  { id: 12, name: 'Jhang', region: 'Central', units: 1_650, loadCategory: 'medium', teamsAllocated: 1, estDays: 44 },
  { id: 13, name: 'Bahawalpur', region: 'South', units: 1_500, loadCategory: 'medium', teamsAllocated: 1, estDays: 42 },
  { id: 14, name: 'Muzaffargarh', region: 'South', units: 1_350, loadCategory: 'low', teamsAllocated: 0, estDays: 38 },
  { id: 15, name: 'DG Khan', region: 'South', units: 1_200, loadCategory: 'low', teamsAllocated: 0, estDays: 34 },
  { id: 16, name: 'Vehari', region: 'South', units: 1_050, loadCategory: 'low', teamsAllocated: 0, estDays: 30 },
  { id: 17, name: 'Okara', region: 'Central', units: 980, loadCategory: 'low', teamsAllocated: 0, estDays: 28 },
  { id: 18, name: 'Pakpattan', region: 'Central', units: 820, loadCategory: 'low', teamsAllocated: 0, estDays: 24 },
  { id: 19, name: 'Toba Tek Singh', region: 'Central', units: 780, loadCategory: 'low', teamsAllocated: 0, estDays: 22 },
  { id: 20, name: 'Chiniot', region: 'Central', units: 720, loadCategory: 'low', teamsAllocated: 0, estDays: 20 },
  { id: 21, name: 'Hafizabad', region: 'North', units: 680, loadCategory: 'low', teamsAllocated: 0, estDays: 19 },
  { id: 22, name: 'Mandi Bahauddin', region: 'North', units: 620, loadCategory: 'low', teamsAllocated: 0, estDays: 17 },
  { id: 23, name: 'Narowal', region: 'North', units: 580, loadCategory: 'low', teamsAllocated: 0, estDays: 16 },
  { id: 24, name: 'Gujrat', region: 'North', units: 540, loadCategory: 'low', teamsAllocated: 0, estDays: 15 },
  { id: 25, name: 'Attock', region: 'North', units: 500, loadCategory: 'low', teamsAllocated: 0, estDays: 14 },
  { id: 26, name: 'Jhelum', region: 'North', units: 460, loadCategory: 'low', teamsAllocated: 0, estDays: 13 },
  { id: 27, name: 'Lodhran', region: 'South', units: 420, loadCategory: 'low', teamsAllocated: 0, estDays: 12 },
  { id: 28, name: 'Khanewal', region: 'South', units: 400, loadCategory: 'low', teamsAllocated: 0, estDays: 11 },
  { id: 29, name: 'Dera Ghazi Khan', region: 'South', units: 380, loadCategory: 'low', teamsAllocated: 0, estDays: 11 },
  { id: 30, name: 'Rajanpur', region: 'South', units: 350, loadCategory: 'low', teamsAllocated: 0, estDays: 10 },
  { id: 31, name: 'Layyah', region: 'South', units: 320, loadCategory: 'low', teamsAllocated: 0, estDays: 9 },
  { id: 32, name: 'Bhakkar', region: 'Central', units: 300, loadCategory: 'low', teamsAllocated: 0, estDays: 8 },
  { id: 33, name: 'Khushab', region: 'Central', units: 280, loadCategory: 'low', teamsAllocated: 0, estDays: 8 },
  { id: 34, name: 'Mianwali', region: 'Central', units: 260, loadCategory: 'low', teamsAllocated: 0, estDays: 7 },
  { id: 35, name: 'Sillanwali', region: 'Central', units: 240, loadCategory: 'low', teamsAllocated: 0, estDays: 7 },
  { id: 36, name: 'Chakwal', region: 'North', units: 220, loadCategory: 'low', teamsAllocated: 0, estDays: 6 },
  { id: 37, name: 'Talagang', region: 'North', units: 200, loadCategory: 'low', teamsAllocated: 0, estDays: 6 },
  { id: 38, name: 'Nankana Sahib', region: 'Central', units: 380, loadCategory: 'low', teamsAllocated: 0, estDays: 11 },
  { id: 39, name: 'Faisalabad (rural)', region: 'Central', units: 450, loadCategory: 'low', teamsAllocated: 0, estDays: 13 },
  { id: 40, name: 'Lahore (peri-urban)', region: 'Central', units: 520, loadCategory: 'low', teamsAllocated: 0, estDays: 15 },
  { id: 41, name: 'Other', region: 'South', units: 1_100, loadCategory: 'low', teamsAllocated: 0, estDays: 31 },
];

// Sum of units (for display consistency)
export const TOTAL_UNITS_DISTRICTS = DISTRICT_LOADS.reduce((s, d) => s + d.units, 0);

// ─── TASK 6: Timeline phases ──────────────────────────────────────────────
export interface TimelinePhase {
  phase: string;
  duration: string;
  activities: string;
}

// TOR Deliverables: Phase 1 Preparatory (35d), Phase 2 Pilot (25d), Phase 3 Full-Scale (7 months), Phase 4 Analysis (1 month), Closing
export const TIMELINE_PHASES: TimelinePhase[] = [
  { phase: 'Phase 1 – Preparatory', duration: '35 days', activities: 'Inception report, survey design, questionnaire, mobile app & database development, awareness/sensitization seminar.' },
  { phase: 'Phase 2 – Pilot', duration: '25 days (15 survey + 10 analysis)', activities: 'Digital survey in pilot district, data in database, dashboards, GIS map, pilot phase report and presentation to DGI.' },
  { phase: 'Phase 3 – Full-scale survey', duration: '7 months', activities: 'Full-scale digital survey of industrial units in all divisions (excluding pilot district); data in database; GIS maps; preliminary presentation to DGI.' },
  { phase: 'Phase 4 – Analysis & final report', duration: '1 month', activities: 'Final report (cluster identification, trends, sectoral challenges, policy recommendations), user guidebooks, training of IPAC/DGI staff, final presentation.' },
  { phase: 'Closing', duration: '—', activities: 'Closing seminar – presentation of key findings, insights, and policy implications to stakeholders.' },
  { phase: 'Daily monitoring', duration: 'Throughout', activities: 'Dashboard: daily surveys per team/district/region vs province-wide daily requirement.' },
  { phase: 'QA back-checks', duration: 'Ongoing', activities: '5–10% back-check; validation and correction; KPI: no more than 2% deviation in coverage and accuracy.' },
  { phase: 'Revisits', duration: 'As needed', activities: 'Locked/absent units; scheduled revisit batches.' },
];

// ─── TASK 7: QA/QC risk factors ────────────────────────────────────────────
export interface QARiskFactor {
  factor: string;
  effect: string;
  mitigation: string;
}

export const QA_RISK_FACTORS: QARiskFactor[] = [
  { factor: 'Nonresponse (refusal, closed)', effect: 'Reduces completed surveys per visit.', mitigation: 'Assume 5–10% nonresponse; buffer teams for replacement or acceptance.' },
  { factor: 'Locked units / gates', effect: 'Visit lost; revisit needed.', mitigation: 'Revisit batches; buffer teams.' },
  { factor: 'Respondent unavailable', effect: 'Same.', mitigation: 'Scheduling revisits; 2nd/3rd visit.' },
  { factor: 'Difficult geographies', effect: 'Fewer surveys/day per enumerator.', mitigation: 'More team-days; conservative productivity (4.5–5).' },
  { factor: 'Travel loss', effect: 'Less time per unit.', mitigation: 'Cluster routes; effective 5–5.5 surveys/day.' },
  { factor: 'Supervisor span', effect: '1:4 is fine; 1:5+ weakens QC.', mitigation: 'Keep 1 supervisor per 4 enumerators.' },
  { factor: 'Data validation delays', effect: 'Completed count lags field.', mitigation: 'IT/MIS and QA capacity.' },
  { factor: 'Back-checks', effect: 'Consume enumerator-days.', mitigation: 'Dedicated QA team; 5–10% back-check rate.' },
  { factor: 'GPS/photo verification', effect: 'Quality, not volume.', mitigation: 'Built into form; spot-checks by QA.' },
];

// ─── Formula helper (TASK 3) ────────────────────────────────────────────────
export function teamsRequired(
  totalUnits: number,
  fieldDays: number,
  surveysPerEnumPerDay: number,
  enumeratorsPerTeam: number
): number {
  if (fieldDays <= 0 || surveysPerEnumPerDay <= 0 || enumeratorsPerTeam <= 0) return 0;
  return Math.ceil(totalUnits / (fieldDays * surveysPerEnumPerDay * enumeratorsPerTeam));
}

// For calculator: working days = months × 26
export function calcStaffingFromTarget(
  totalUnits: number,
  months: number,
  surveysPerEnumPerDay: number
): { teams: number; enumerators: number; supervisors: number } {
  const fieldDays = months * WORKING_DAYS_PER_MONTH;
  const teams = teamsRequired(totalUnits, fieldDays, surveysPerEnumPerDay, ENUMERATORS_PER_TEAM);
  const enumerators = teams * ENUMERATORS_PER_TEAM;
  const supervisors = teams;
  return { teams, enumerators, supervisors };
}

// ─── Chart data for visualizations ─────────────────────────────────────────
export const CHART_DAILY_REQUIREMENT = [
  { label: 'Required daily', value: REQUIRED_DAILY, fill: '#0d9488' },
  { label: '18 teams (24/team)', value: 18 * 24, fill: '#64748b' },
];

export function getScenarioComparisonChartData() {
  return PRODUCTIVITY_SCENARIOS.map((s) => ({
    name: s.name,
    surveysPerEnum: s.surveysPerEnumPerDay,
    surveysPerTeam: s.surveysPerTeamPerDay,
    totalOutput: s.totalOutput208Days,
    target: TOTAL_UNITS,
    achievable: s.targetAchievable ? 1 : 0,
  }));
}

export function getStaffingComparisonChartData() {
  return STAFFING_MODELS.map((m) => ({
    name: `${m.teams} teams`,
    enumerators: m.enumerators,
    supervisors: m.supervisors,
    qa: m.qa,
    other: m.regionalManagers + m.itMis + m.pmu,
    total: m.totalProject,
  }));
}

// TOR: Phase 1 (35d), Phase 2 (25d), Phase 3 (7 months), Phase 4 (1 month), Closing = 10 months total
export function getMonthWiseTimelineChartData() {
  return [
    { month: 'Month 1', phase: 'Phase 1 Preparatory', start: 0, length: 1, progress: 10 },
    { month: 'Month 2', phase: 'Phase 2 Pilot', start: 1, length: 0.5, progress: 25 },
    { month: 'Months 2–8', phase: 'Phase 3 Full-scale survey', start: 1.5, length: 6.5, progress: 85 },
    { month: 'Month 9', phase: 'Phase 4 Analysis', start: 8, length: 1, progress: 95 },
    { month: 'Month 10', phase: 'Closing', start: 9, length: 1, progress: 100 },
  ];
}

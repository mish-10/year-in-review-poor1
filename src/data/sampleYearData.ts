export type ScreenId =
  | 'overview'
  | 'productivity'
  | 'expenses'
  | 'challenges'
  | 'upload';

export interface MonthlyMetric {
  month: string;
  shortMonth: string;
  quarter: 'Q1' | 'Q2' | 'Q3' | 'Q4';
  focusHours: number;
  meetingHours: number;
  deliverables: number;
  expenseAmount: number;
  primaryTheme: string;
  highlightNote: string;
  statusLabel: 'Peak Output' | 'Steady Rhythm' | 'Recovery / Planning';
}

export interface YearlyStat {
  id: string;
  label: string;
  value: string;
  comparison: string;
  detail: string;
}

export interface ExpenseCategory {
  id: string;
  category: string;
  annualAmount: number;
  sharePercent: number;
  budgetNote: string;
}

export interface MilestoneItem {
  id: string;
  dateLabel: string;
  category: 'Product Launches' | 'Leadership & Craft' | 'Personal Habits';
  title: string;
  summary: string;
  sampleOutcome: string;
}

export interface ChallengeItem {
  id: string;
  period: string;
  area: 'Calendar Load' | 'Workflow Friction' | 'Energy Pacing';
  title: string;
  description: string;
  sampleImpact: string;
}

export interface RecommendationItem {
  id: string;
  category: 'Focus Protection' | 'Calendar Hygiene' | 'Budget & Craft';
  horizon: string;
  title: string;
  rationale: string;
  suggestedTarget: string;
  defaultAdopted: boolean;
}

export const SAMPLE_PROFILE = {
  appName: 'Year-in-Review Analyst – Basic Edition',
  name: 'Clara Bennett',
  role: 'Senior Product Designer',
  workspaceLabel: '2025 Fictional Sample Dataset',
  avatarUrl: '/src/assets/images/sample_persona_avatar_1797411457569.jpg',
  coverUrl: '/src/assets/images/annual_story_cover_1797411458919.jpg',
  totalTrackedDays: 244,
  demoNotice:
    'Static Prototype Notice · All figures, summaries, expenses, and recommendations are hardcoded sample data for demonstration only. No AI API, real-time analysis, or document parsing is active.',
};

export const STATIC_YEARLY_SUMMARY = {
  heading: '2025 Predefined Yearly Summary (Static Sample Text)',
  subtitle: 'Fixed narrative summary · Remains unchanged regardless of user interaction',
  paragraphs: [
    'Across the 2025 sample year, Clara Bennett logged 1,284 deep-focus hours and shipped 418 deliverables across 14 product initiatives while trimming meeting share from 26.4% to 21.6%. Protected Tuesday and Thursday morning work blocks introduced in May lifted monthly output steadily through autumn, culminating in an October peak of 126 focus hours and 45 completed items.',
    'Annual workspace and professional development expenses totaled $4,860 against a $5,200 sample budget—led by design software tools ($1,740) and courses and books ($1,220). Main recurring friction centered on Q2 scoping meeting congestion in April and documentation lag right after major launches, shaping the focus-protection and calendar-batching recommendations for 2026.',
  ],
};

export const YEARLY_STATS: YearlyStat[] = [
  {
    id: 'focus-hours',
    label: 'Deep Focus Hours',
    value: '1,284 hrs',
    comparison: '+11.4% vs. 2024 sample baseline',
    detail: 'Avg. 5.26 hrs per active workday across 244 sample days',
  },
  {
    id: 'deliverables',
    label: 'Completed Deliverables',
    value: '418 items',
    comparison: '+38 items vs. 2024 sample baseline',
    detail: 'Design specs, prototypes, and system audits across 14 projects',
  },
  {
    id: 'annual-expenses',
    label: 'Sample Annual Expenses',
    value: '$4,860',
    comparison: '6.5% under $5,200 sample budget',
    detail: 'Tools, courses, workspace gear, and team workshops',
  },
  {
    id: 'meetings',
    label: 'Meeting Load Share',
    value: '21.6%',
    comparison: '-4.8 pts vs. 2024 sample baseline',
    detail: '432 meeting hours out of 2,000 total sample work hours',
  },
];

export const MONTHLY_ACTIVITY: MonthlyMetric[] = [
  {
    month: 'January 2025',
    shortMonth: 'Jan',
    quarter: 'Q1',
    focusHours: 98,
    meetingHours: 42,
    deliverables: 29,
    expenseAmount: 520,
    primaryTheme: 'Annual Planning & Design Audit',
    highlightNote: 'Cataloged legacy UI components and renewed annual software licenses.',
    statusLabel: 'Recovery / Planning',
  },
  {
    month: 'February 2025',
    shortMonth: 'Feb',
    quarter: 'Q1',
    focusHours: 112,
    meetingHours: 36,
    deliverables: 34,
    expenseAmount: 340,
    primaryTheme: 'Navigation Architecture Refresh',
    highlightNote: 'Shipped unified workspace navigation prototype with user testing.',
    statusLabel: 'Steady Rhythm',
  },
  {
    month: 'March 2025',
    shortMonth: 'Mar',
    quarter: 'Q1',
    focusHours: 118,
    meetingHours: 38,
    deliverables: 39,
    expenseAmount: 410,
    primaryTheme: 'Token Library Migration',
    highlightNote: 'Completed typography and spacing tokens for three product teams.',
    statusLabel: 'Peak Output',
  },
  {
    month: 'April 2025',
    shortMonth: 'Apr',
    quarter: 'Q2',
    focusHours: 104,
    meetingHours: 44,
    deliverables: 33,
    expenseAmount: 390,
    primaryTheme: 'Cross-Team Scoping Sprint',
    highlightNote: 'Higher alignment sync load during Q2 roadmap kickoff.',
    statusLabel: 'Steady Rhythm',
  },
  {
    month: 'May 2025',
    shortMonth: 'May',
    quarter: 'Q2',
    focusHours: 116,
    meetingHours: 34,
    deliverables: 38,
    expenseAmount: 465,
    primaryTheme: 'Onboarding Flow Redesign',
    highlightNote: 'Instituted no-meeting Tuesday mornings; purchased ergonomic desk gear.',
    statusLabel: 'Peak Output',
  },
  {
    month: 'June 2025',
    shortMonth: 'Jun',
    quarter: 'Q2',
    focusHours: 109,
    meetingHours: 35,
    deliverables: 36,
    expenseAmount: 380,
    primaryTheme: 'Mid-Year Launch Readiness',
    highlightNote: 'Finalized QA polish and accessibility pass before summer release.',
    statusLabel: 'Steady Rhythm',
  },
  {
    month: 'July 2025',
    shortMonth: 'Jul',
    quarter: 'Q3',
    focusHours: 86,
    meetingHours: 28,
    deliverables: 24,
    expenseAmount: 295,
    primaryTheme: 'Summer Recharge & Research',
    highlightNote: 'Planned 2-week PTO block and lightweight customer interviews.',
    statusLabel: 'Recovery / Planning',
  },
  {
    month: 'August 2025',
    shortMonth: 'Aug',
    quarter: 'Q3',
    focusHours: 102,
    meetingHours: 33,
    deliverables: 32,
    expenseAmount: 430,
    primaryTheme: 'Reporting Workbench Exploration',
    highlightNote: 'Built interactive chart prototypes and attended online workshop.',
    statusLabel: 'Steady Rhythm',
  },
  {
    month: 'September 2025',
    shortMonth: 'Sep',
    quarter: 'Q3',
    focusHours: 121,
    meetingHours: 35,
    deliverables: 41,
    expenseAmount: 540,
    primaryTheme: 'Analytics Workspace Build',
    highlightNote: 'Strongest Q3 sprint with design conference pass and 19 focus blocks.',
    statusLabel: 'Peak Output',
  },
  {
    month: 'October 2025',
    shortMonth: 'Oct',
    quarter: 'Q4',
    focusHours: 126,
    meetingHours: 32,
    deliverables: 45,
    expenseAmount: 360,
    primaryTheme: 'Annual Peak Delivery Month',
    highlightNote: 'Highest deep-focus volume of 2025 alongside 45 completed items.',
    statusLabel: 'Peak Output',
  },
  {
    month: 'November 2025',
    shortMonth: 'Nov',
    quarter: 'Q4',
    focusHours: 108,
    meetingHours: 39,
    deliverables: 37,
    expenseAmount: 415,
    primaryTheme: 'Documentation & Handover',
    highlightNote: 'Recorded walkthrough guides and mentored two junior designers.',
    statusLabel: 'Steady Rhythm',
  },
  {
    month: 'December 2025',
    shortMonth: 'Dec',
    quarter: 'Q4',
    focusHours: 84,
    meetingHours: 36,
    deliverables: 30,
    expenseAmount: 315,
    primaryTheme: 'Year-End Wrap & 2026 Sketching',
    highlightNote: 'Archived completed specs and drafted next-year workflow goals.',
    statusLabel: 'Recovery / Planning',
  },
];

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  {
    id: 'exp-software',
    category: 'Design & Productivity Software',
    annualAmount: 1740,
    sharePercent: 36,
    budgetNote: 'Annual subscriptions for UI prototyping, notes, and version tools',
  },
  {
    id: 'exp-learning',
    category: 'Courses, Books & Research',
    annualAmount: 1220,
    sharePercent: 25,
    budgetNote: 'Accessibility training, typography reference books, and workshops',
  },
  {
    id: 'exp-hardware',
    category: 'Workspace & Ergonomic Gear',
    annualAmount: 1060,
    sharePercent: 22,
    budgetNote: 'Monitor arm, desk lamp, and mechanical keyboard replacement',
  },
  {
    id: 'exp-events',
    category: 'Conferences & Team Offsites',
    annualAmount: 840,
    sharePercent: 17,
    budgetNote: 'September design systems summit pass and local transit',
  },
];

export const ACHIEVEMENTS: MilestoneItem[] = [
  {
    id: 'm1',
    dateLabel: 'March 2025',
    category: 'Product Launches',
    title: 'Unified Token & Component System v2',
    summary:
      'Consolidated 118 fragmented UI controls into a documented component library adopted across three engineering squads.',
    sampleOutcome: 'Cut average design-to-build handoff revisions by 31% in sample tracking.',
  },
  {
    id: 'm2',
    dateLabel: 'May 2025',
    category: 'Personal Habits',
    title: 'Protected Morning Deep-Work Cadence',
    summary:
      'Blocked 08:30–11:30 every Tuesday and Thursday as calendar-free maker windows throughout Q2–Q4.',
    sampleOutcome: 'Generated 184 additional uninterrupted focus hours compared to 2024 baseline.',
  },
  {
    id: 'm3',
    dateLabel: 'June 2025',
    category: 'Product Launches',
    title: 'Guided Customer Onboarding Redesign',
    summary:
      'Redesigned the five-step initial workspace setup flow with clearer empty states and keyboard navigation.',
    sampleOutcome: 'Sample usability tests showed 24% faster task completion among new users.',
  },
  {
    id: 'm4',
    dateLabel: 'September 2025',
    category: 'Leadership & Craft',
    title: 'Accessibility & Contrast Audit Initiative',
    summary:
      'Led a cross-functional review ensuring WCAG AA legibility and tabular numeric alignment across data views.',
    sampleOutcome: 'Resolved 42 contrast and focus-ring issues prior to the Q4 release.',
  },
  {
    id: 'm5',
    dateLabel: 'October 2025',
    category: 'Personal Habits',
    title: '19-Day Consecutive Deep-Focus Streak',
    summary:
      'Maintained at least 4.5 hours of uninterrupted project work every weekday across nearly four straight weeks.',
    sampleOutcome: 'Anchored October as the highest output month of the year (126 focus hrs).',
  },
  {
    id: 'm6',
    dateLabel: 'November 2025',
    category: 'Leadership & Craft',
    title: 'Junior Designer Mentorship Track',
    summary:
      'Ran bi-weekly portfolio critiques and structured spec-writing workshops for two incoming team members.',
    sampleOutcome: 'Both mentees shipped independent feature modules before year-end.',
  },
];

export const SAMPLE_CHALLENGES: ChallengeItem[] = [
  {
    id: 'ch-1',
    period: 'April 2025 · Q2 Kickoff',
    area: 'Calendar Load',
    title: 'Roadmapping meetings crowded out morning maker time',
    description:
      'Synchronizing three product squads stretched April meetings to 44 hours—the highest monthly sync load of the year—breaking uninterrupted design blocks.',
    sampleImpact: 'Monthly deliverables dipped to 33 items compared to 39 in March.',
  },
  {
    id: 'ch-2',
    period: 'June & October 2025',
    area: 'Workflow Friction',
    title: 'Documentation lagged behind rapid launch sprints',
    description:
      'Final release polish consistently pushed component usage notes into later weeks, creating temporary handoff questions until November catch-up.',
    sampleImpact: 'Required 28 hours of retroactive documentation cleanup in Q4.',
  },
  {
    id: 'ch-3',
    period: 'Q1 & Q4 Transitions',
    area: 'Energy Pacing',
    title: 'Unstructured tool subscriptions inflated early-year spend',
    description:
      'Overlapping annual software renewals landed together in January ($520 monthly expense peak) before unused seats were audited.',
    sampleImpact: 'Approximately $240 in redundant seats identified in mid-year review.',
  },
];

export const RECOMMENDATIONS_2026: RecommendationItem[] = [
  {
    id: 'rec-1',
    category: 'Focus Protection',
    horizon: 'Q1–Q4 · Ongoing Habit',
    title: 'Keep Tuesday & Thursday 08:30–11:30 maker blocks locked year-round',
    rationale:
      'In the 2025 sample, protected morning windows correlated with an 11.4% jump in total deep-focus hours.',
    suggestedTarget: 'Maintain ≥ 24 hrs/week of uninterrupted focus across 48 weeks',
    defaultAdopted: true,
  },
  {
    id: 'rec-2',
    category: 'Calendar Hygiene',
    horizon: 'April 2026 · Q2 Kickoff',
    title: 'Batch quarterly scoping into a single 3-day planning workshop',
    rationale:
      'Replacing scattered multi-week planning calls avoids April-style calendar fragmentation.',
    suggestedTarget: 'Keep April meeting load at or below 32 sample hours',
    defaultAdopted: true,
  },
  {
    id: 'rec-3',
    category: 'Focus Protection',
    horizon: 'July 2026 · Mid-Year Reset',
    title: 'Pre-schedule a two-week Q3 recharge and research window',
    rationale:
      'July’s intentional slowdown directly preceded record sample output in September and October.',
    suggestedTarget: 'Reserve 2 full weeks in July with async coverage handoffs',
    defaultAdopted: true,
  },
  {
    id: 'rec-4',
    category: 'Budget & Craft',
    horizon: 'Q1 2026 · Annual Audit',
    title: 'Consolidate software renewals and reserve 2 hours post-launch for docs',
    rationale:
      'Auditing tool seats before January renewals and writing release notes immediately prevents Q4 cleanup bottlenecks.',
    suggestedTarget: 'Keep annual workspace spend under $4,800 and log launch notes same week',
    defaultAdopted: false,
  },
];

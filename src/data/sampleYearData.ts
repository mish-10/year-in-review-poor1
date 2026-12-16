export type ScreenId =
  | 'overview'
  | 'productivity'
  | 'milestones'
  | 'insights'
  | 'assistant'
  | 'recommendations'
  | 'story';

export interface MonthlyMetric {
  month: string;
  shortMonth: string;
  quarter: 'Q1' | 'Q2' | 'Q3' | 'Q4';
  focusHours: number;
  meetingHours: number;
  deliverables: number;
  productivityIndex: number; // Fictional 0-100 sample index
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

export interface TimeAllocation {
  category: string;
  hours: number;
  sharePercent: number;
  baselineDelta: string;
}

export interface MilestoneItem {
  id: string;
  dateLabel: string;
  category: 'Product Launches' | 'Leadership & Craft' | 'Personal Habits';
  title: string;
  summary: string;
  sampleOutcome: string;
}

export interface SampleInsight {
  id: string;
  theme: 'Focus & Rhythm' | 'Collaboration' | 'Workload Balance';
  priority: 'Primary Observation' | 'Pattern Note' | 'Baseline Shift';
  title: string;
  observation: string;
  supportingData: string;
  baselineComparison: string;
  reflectionPrompt: string;
}

export interface ScriptedPrompt {
  id: string;
  question: string;
  keywords: string[];
  answer: string;
  referencedScreen: ScreenId;
  referencedLabel: string;
}

export interface RecommendationItem {
  id: string;
  category: 'Focus Protection' | 'Calendar Hygiene' | 'Skill Growth';
  horizon: string;
  title: string;
  rationale: string;
  suggestedTarget: string;
  defaultAdopted: boolean;
}

export interface StoryChapter {
  id: string;
  number: string;
  title: string;
  timeframe: string;
  leadMetric: string;
  narrative: string[];
  keyTakeaway: string;
}

export const SAMPLE_PROFILE = {
  name: 'Clara Bennett',
  role: 'Senior Product Designer',
  workspaceLabel: '2025 Fictional Sample Dataset',
  avatarUrl: '/src/assets/images/sample_persona_avatar_1797411457569.jpg',
  storyCoverUrl: '/src/assets/images/annual_story_cover_1797411458919.jpg',
  totalTrackedDays: 244,
  demoNotice:
    'Concept Demonstration · All figures, insights, chat replies, and narrative summaries use fixed fictional sample data for 2025. No external AI service or live data analysis is connected.',
};

export const YEARLY_STATS: YearlyStat[] = [
  {
    id: 'focus-hours',
    label: 'Deep Focus Hours',
    value: '1,284 hrs',
    comparison: '+11.4% vs. 2024 sample baseline',
    detail: 'Avg. 5.26 hrs per active workday across 244 logged days',
  },
  {
    id: 'deliverables',
    label: 'Completed Deliverables',
    value: '418 items',
    comparison: '+38 items vs. 2024 sample baseline',
    detail: 'Design specs, prototypes, and system audits across 14 projects',
  },
  {
    id: 'consistency',
    label: 'Target Weeks Met',
    value: '48 / 52 wks',
    comparison: '92.3% annual consistency rate',
    detail: 'Weeks reaching at least 20 logged deep-focus hours',
  },
  {
    id: 'meetings',
    label: 'Meeting Load Share',
    value: '21.6%',
    comparison: '-4.8 pts vs. 2024 sample baseline',
    detail: '432 total meeting hours out of 2,000 total work hours',
  },
];

export const MONTHLY_PRODUCTIVITY: MonthlyMetric[] = [
  {
    month: 'January 2025',
    shortMonth: 'Jan',
    quarter: 'Q1',
    focusHours: 98,
    meetingHours: 42,
    deliverables: 29,
    productivityIndex: 74,
    primaryTheme: 'Annual Planning & Design Audit',
    highlightNote: 'Cataloged legacy UI components and set Q1 system priorities.',
    statusLabel: 'Recovery / Planning',
  },
  {
    month: 'February 2025',
    shortMonth: 'Feb',
    quarter: 'Q1',
    focusHours: 112,
    meetingHours: 36,
    deliverables: 34,
    productivityIndex: 82,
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
    productivityIndex: 86,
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
    productivityIndex: 77,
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
    productivityIndex: 85,
    primaryTheme: 'Onboarding Flow Redesign',
    highlightNote: 'Instituted no-meeting Tuesday mornings; focus time rose 14%.',
    statusLabel: 'Peak Output',
  },
  {
    month: 'June 2025',
    shortMonth: 'Jun',
    quarter: 'Q2',
    focusHours: 109,
    meetingHours: 35,
    deliverables: 36,
    productivityIndex: 81,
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
    productivityIndex: 66,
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
    productivityIndex: 76,
    primaryTheme: 'Reporting Workbench Exploration',
    highlightNote: 'Built interactive chart prototypes and benchmarked layout density.',
    statusLabel: 'Steady Rhythm',
  },
  {
    month: 'September 2025',
    shortMonth: 'Sep',
    quarter: 'Q3',
    focusHours: 121,
    meetingHours: 35,
    deliverables: 41,
    productivityIndex: 89,
    primaryTheme: 'Analytics Workspace Build',
    highlightNote: 'Strongest Q3 sprint with 19 uninterrupted morning focus blocks.',
    statusLabel: 'Peak Output',
  },
  {
    month: 'October 2025',
    shortMonth: 'Oct',
    quarter: 'Q4',
    focusHours: 126,
    meetingHours: 32,
    deliverables: 45,
    productivityIndex: 93,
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
    productivityIndex: 80,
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
    productivityIndex: 68,
    primaryTheme: 'Year-End Wrap & 2026 Sketching',
    highlightNote: 'Archived completed specs and drafted next-year workflow goals.',
    statusLabel: 'Recovery / Planning',
  },
];

export const TIME_ALLOCATIONS: TimeAllocation[] = [
  {
    category: 'Design Systems & UI Craft',
    hours: 436,
    sharePercent: 34,
    baselineDelta: '+4.2% vs 2024',
  },
  {
    category: 'Product Discovery & Prototyping',
    hours: 334,
    sharePercent: 26,
    baselineDelta: '+2.1% vs 2024',
  },
  {
    category: 'Cross-Team Reviews & Critiques',
    hours: 282,
    sharePercent: 22,
    baselineDelta: '-3.8% vs 2024',
  },
  {
    category: 'Documentation & Mentoring',
    hours: 232,
    sharePercent: 18,
    baselineDelta: '-2.5% vs 2024',
  },
];

export const MILESTONES: MilestoneItem[] = [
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

export const SAMPLE_INSIGHTS: SampleInsight[] = [
  {
    id: 'ins-1',
    theme: 'Focus & Rhythm',
    priority: 'Primary Observation',
    title: 'Morning maker blocks drove the sharpest output gains',
    observation:
      'Once Tuesday and Thursday morning holds began in May, average session length rose from 52 minutes to 88 minutes before midday.',
    supportingData: 'May–Oct averaged 110.3 focus hrs/month vs. 98 hrs in Jan.',
    baselineComparison: '2024 sample baseline averaged 54-minute morning blocks with frequent midday interruptions.',
    reflectionPrompt: 'Which two mornings next year should remain permanently reserved for complex synthesis?',
  },
  {
    id: 'ins-2',
    theme: 'Collaboration',
    priority: 'Baseline Shift',
    title: 'Meeting load fell nearly 5 points without reducing deliverables',
    observation:
      'Shifting status check-ins to async written summaries trimmed total meeting time from 26.4% in 2024 to 21.6% in 2025 while shipped deliverables climbed.',
    supportingData: '432 meeting hours vs. 1,284 deep-focus hours (3:1 focus-to-meeting ratio).',
    baselineComparison: '2024 sample logged 518 meeting hours across a lower deliverable total (380 items).',
    reflectionPrompt: 'Which recurring syncs produced clear decisions versus passive status updates?',
  },
  {
    id: 'ins-3',
    theme: 'Workload Balance',
    priority: 'Pattern Note',
    title: 'Intentional July recovery prevented late-summer burnout',
    observation:
      'Stepping down to 86 focus hours in July was immediately followed by the strongest consecutive stretch of the year in September and October.',
    supportingData: 'Sep (121 hrs) and Oct (126 hrs) delivered 20.6% of all annual output.',
    baselineComparison: '2024 lacked a mid-year pause and saw Q4 output plateau below 95 hrs/month.',
    reflectionPrompt: 'Should a scheduled mid-year reset be locked into the Q3 calendar early?',
  },
  {
    id: 'ins-4',
    theme: 'Focus & Rhythm',
    priority: 'Pattern Note',
    title: 'October peak combined low meeting density with clear scope',
    observation:
      'October paired the second-lowest meeting count of the year (32 hrs) with finalized design specs, enabling 45 deliverables in a single month.',
    supportingData: 'Productivity sample index hit 93 in October, 15 points above the annual mean.',
    baselineComparison: 'Previous peak in 2024 reached index 84 in March.',
    reflectionPrompt: 'How can Q1 and Q2 kickoff sprints mirror October’s tighter scope boundaries?',
  },
  {
    id: 'ins-5',
    theme: 'Collaboration',
    priority: 'Primary Observation',
    title: 'April scoping meetings created the widest focus dip outside holidays',
    observation:
      'April recorded the highest meeting load of 2025 (44 hrs), compressing uninterrupted maker windows and dropping deliverables to 33.',
    supportingData: 'April focus-to-meeting ratio dipped to 2.36:1 compared to 3.94:1 in October.',
    baselineComparison: 'Similar Q2 planning congestion appeared in April 2024 (47 meeting hrs).',
    reflectionPrompt: 'Could quarterly roadmap scoping be batched into a single 3-day workshop instead of multi-week meetings?',
  },
  {
    id: 'ins-6',
    theme: 'Workload Balance',
    priority: 'Baseline Shift',
    title: 'Design system investment freed capacity in the second half',
    observation:
      'Front-loading 34% of annual hours into reusable components during Q1–Q2 accelerated feature prototyping in Q3–Q4.',
    supportingData: 'Average deliverables rose from 33.7/month in H1 to 36.7/month in active H2 months.',
    baselineComparison: '2024 spent 28% on systems, resulting in repeated one-off UI rework.',
    reflectionPrompt: 'Which manual handoff steps still remain unstandardized for 2026?',
  },
];

export const SCRIPTED_PROMPTS: ScriptedPrompt[] = [
  {
    id: 'p1',
    question: 'Which month was the most productive in the sample dataset?',
    keywords: ['most productive', 'peak', 'best month', 'highest', 'october'],
    answer:
      'In the fictional 2025 sample dataset, October was the peak month with 126 deep-focus hours, 45 completed deliverables, only 32 meeting hours, and a sample productivity index of 93. September ranked second with 121 focus hours and 41 deliverables.',
    referencedScreen: 'productivity',
    referencedLabel: 'View Monthly Productivity',
  },
  {
    id: 'p2',
    question: 'How did meeting load change compared to the 2024 baseline?',
    keywords: ['meeting', 'meetings', 'calendar', 'sync', '2024', 'baseline'],
    answer:
      'Sample meeting load dropped from 26.4% (518 hours) in the 2024 sample baseline to 21.6% (432 hours) in 2025—a 4.8 percentage point reduction. Replacing recurring Monday status calls with written notes helped push the focus-to-meeting ratio near 3:1.',
    referencedScreen: 'insights',
    referencedLabel: 'Inspect Sample Insights',
  },
  {
    id: 'p3',
    question: 'Summarize the top milestones from 2025.',
    keywords: ['milestone', 'milestones', 'achievement', 'achievements', 'highlights', 'top'],
    answer:
      'The sample dataset highlights six milestones, anchored by the March launch of Unified Token & Component System v2, the May adoption of Tuesday/Thursday morning focus holds, the September accessibility audit, and a 19-day consecutive focus streak in October.',
    referencedScreen: 'milestones',
    referencedLabel: 'Open Achievements & Milestones',
  },
  {
    id: 'p4',
    question: 'Where did deep focus dip and why?',
    keywords: ['dip', 'drop', 'lowest', 'july', 'december', 'april', 'slow'],
    answer:
      'The lowest deep-focus totals occurred during planned recovery periods in July (86 hrs, summer PTO) and December (84 hrs, year-end wrap-up). Outside of holidays, April showed a smaller squeeze (104 hrs) because meeting load peaked at 44 hours during Q2 scoping.',
    referencedScreen: 'productivity',
    referencedLabel: 'Check Monthly Breakdown',
  },
  {
    id: 'p5',
    question: 'What are the sample recommendations for 2026?',
    keywords: ['2026', 'next year', 'recommend', 'recommendations', 'plan', 'goals'],
    answer:
      'The predefined 2026 plan suggests five sample priorities: keeping Tuesday/Thursday morning blocks protected, capping weekly syncs under 9 hours, batching Q2 roadmap scoping into a 3-day sprint, scheduling a proactive July reset, and writing quarterly craft retrospectives.',
    referencedScreen: 'recommendations',
    referencedLabel: 'Review 2026 Recommendations',
  },
  {
    id: 'p6',
    question: 'Is this assistant connected to a live AI model?',
    keywords: ['ai', 'gemini', 'llm', 'api', 'real', 'live', 'mock', 'demo'],
    answer:
      'No. This is a mock-data-only frontend demonstration. Every chart, insight, and chat reply is served from fixed local sample data in the browser with zero LLM API calls or external file analysis.',
    referencedScreen: 'overview',
    referencedLabel: 'Return to Dashboard Overview',
  },
];

export const RECOMMENDATIONS_2026: RecommendationItem[] = [
  {
    id: 'rec-1',
    category: 'Focus Protection',
    horizon: 'Q1–Q4 · Ongoing Habit',
    title: 'Lock Tuesday & Thursday 08:30–11:30 maker blocks year-round',
    rationale:
      'In the 2025 sample, protected morning windows correlated with an 11.4% jump in total deep focus hours.',
    suggestedTarget: 'Maintain ≥ 24 hrs/week of uninterrupted focus across 48 weeks',
    defaultAdopted: true,
  },
  {
    id: 'rec-2',
    category: 'Calendar Hygiene',
    horizon: 'Q1 2026 · Calendar Rule',
    title: 'Cap recurring synchronous meetings at 8.5 hours per week',
    rationale:
      'April’s 44-hour meeting spike compressed maker capacity. Setting a soft weekly cap preserves a 3:1 focus-to-meeting ratio.',
    suggestedTarget: 'Keep annual meeting share below 20% of total logged hours',
    defaultAdopted: true,
  },
  {
    id: 'rec-3',
    category: 'Calendar Hygiene',
    horizon: 'April 2026 · Q2 Kickoff',
    title: 'Batch quarterly scoping into a single focused 3-day workshop',
    rationale:
      'Replacing scattered multi-week planning calls with one structured sprint avoids mid-quarter focus fragmentation.',
    suggestedTarget: 'Limit April scoping overhead to ≤ 32 meeting hours',
    defaultAdopted: false,
  },
  {
    id: 'rec-4',
    category: 'Focus Protection',
    horizon: 'July 2026 · Mid-Year Reset',
    title: 'Pre-schedule a two-week Q3 recharge and research window',
    rationale:
      'The 2025 sample showed July’s intentional slowdown directly preceded record output in September and October.',
    suggestedTarget: 'Reserve 2 full weeks in July with async coverage handoffs',
    defaultAdopted: true,
  },
  {
    id: 'rec-5',
    category: 'Skill Growth',
    horizon: 'Q2–Q3 2026 · Craft & Mentoring',
    title: 'Dedicate 4 hours monthly to component accessibility documentation',
    rationale:
      'Front-loading system standards in H1 2025 paid off in H2 delivery speed; lightweight monthly maintenance prevents drift.',
    suggestedTarget: 'Publish 12 concise pattern notes across the year',
    defaultAdopted: false,
  },
  {
    id: 'rec-6',
    category: 'Skill Growth',
    horizon: 'Q4 2026 · Year-End Cadence',
    title: 'Run monthly 30-minute personal workload retrospectives',
    rationale:
      'Short end-of-month reviews help spot meeting creep early rather than waiting until an annual wrap-up.',
    suggestedTarget: '12 monthly check-ins logged on the last Friday of each month',
    defaultAdopted: false,
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'ch-1',
    number: 'Chapter 01',
    title: 'Quiet Foundations in Q1',
    timeframe: 'January – March 2025',
    leadMetric: '328 deep focus hrs · 102 deliverables',
    narrative: [
      'The year opened with deliberate restraint. Instead of rushing into feature work in January, Clara spent the first three weeks auditing legacy UI patterns and mapping where design handoffs slowed engineering teams down.',
      'By March, that groundwork became Unified Token & Component System v2. Crossing 118 focus hours in a single month, the Q1 sprint established a shared vocabulary that every subsequent release relied on.',
    ],
    keyTakeaway: 'Investing early in shared systems created compound speed across the rest of the year.',
  },
  {
    id: 'ch-2',
    number: 'Chapter 02',
    title: 'Protecting the Morning Window',
    timeframe: 'April – June 2025',
    leadMetric: '329 deep focus hrs · Tuesday/Thursday holds started',
    narrative: [
      'April tested calendar discipline. Roadmapping sessions pushed meeting load to a yearly high of 44 hours, fragmenting afternoon design reviews and trimming deliverable velocity.',
      'In response, May introduced a simple rule: no recurring meetings before 11:30 on Tuesdays or Thursdays. Average uninterrupted work sessions jumped to 88 minutes, carrying the redesigned onboarding flow cleanly across the June launch line.',
    ],
    keyTakeaway: 'Two protected mornings per week shifted the rhythm of the entire quarter.',
  },
  {
    id: 'ch-3',
    number: 'Chapter 03',
    title: 'The Mid-Year Pause & Autumn Peak',
    timeframe: 'July – October 2025',
    leadMetric: '126 peak focus hrs in Oct · 19-day streak',
    narrative: [
      'July brought an intentional exhale. Focus hours stepped back to 86 during summer PTO and lightweight user interviews, clearing mental bandwidth ahead of the autumn build cycle.',
      'When September and October arrived, momentum surged. Backed by a clean accessibility audit and tight scope, October delivered 45 completed items and a 19-weekday deep-work streak—the strongest stretch of the fictional 2025 record.',
    ],
    keyTakeaway: 'Rest was not lost time; it was the runway for the year’s highest craft output.',
  },
  {
    id: 'ch-4',
    number: 'Chapter 04',
    title: 'Handing Off & Looking to 2026',
    timeframe: 'November – December 2025',
    leadMetric: '418 annual deliverables · 4.8 pt drop in meeting load',
    narrative: [
      'The final two months shifted from individual execution to team leverage. November focused on walkthrough documentation and mentoring two junior designers through their first independent launches.',
      'Closing the year with 1,284 deep-focus hours and a 21.6% meeting share, the 2025 sample story leaves a clear blueprint for 2026: protect morning maker blocks, batch quarterly scoping, and treat mid-year recovery as non-negotiable.',
    ],
    keyTakeaway: 'Sustainable pace outperformed sheer busyness across all twelve months.',
  },
];

import { Award, CheckCircle2, Flame, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  ACHIEVEMENTS,
  MONTHLY_ACTIVITY,
  MilestoneItem,
  MonthlyMetric,
} from '../data/sampleYearData';
import { DemoNoticeBar } from './DemoNoticeBar';
import { ChartMetricKey, ProductivityChart } from './ProductivityChart';

type QuarterFilter = 'ALL' | 'Q1' | 'Q2' | 'Q3' | 'Q4';
type AchievementFilter = 'All' | MilestoneItem['category'];

export function ProductivityScreen() {
  const [metric, setMetric] = useState<ChartMetricKey>('focusHours');
  const [quarter, setQuarter] = useState<QuarterFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [achievementFilter, setAchievementFilter] = useState<AchievementFilter>('All');
  const [selectedMonth, setSelectedMonth] = useState<MonthlyMetric>(MONTHLY_ACTIVITY[9]);

  const filteredMonths = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MONTHLY_ACTIVITY.filter((item) => {
      const matchesQuarter = quarter === 'ALL' || item.quarter === quarter;
      const matchesSearch =
        !q ||
        item.month.toLowerCase().includes(q) ||
        item.primaryTheme.toLowerCase().includes(q) ||
        item.highlightNote.toLowerCase().includes(q);
      return matchesQuarter && matchesSearch;
    });
  }, [quarter, searchQuery]);

  const filteredAchievements = useMemo(() => {
    if (achievementFilter === 'All') return ACHIEVEMENTS;
    return ACHIEVEMENTS.filter((item) => item.category === achievementFilter);
  }, [achievementFilter]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs text-slate-500">
          Hardcoded Sample Dataset
          <span className="mx-1.5 text-slate-300" aria-hidden="true">
            ·
          </span>
          2025 Monthly Activity & Achievements
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900">
          Productivity & Achievement Cards
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Explore sample monthly productivity numbers, click any month bar or row for details, and
          browse predefined 2025 achievement cards.
        </p>
      </div>

      <DemoNoticeBar
        title="Static Sample Metrics"
        description="All chart figures and achievement cards come from hardcoded prototype data. Changing filters only views different parts of the sample dataset."
      />

      {/* Streak & Record Strip */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-700">
            <Flame className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Longest Sample Streak</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums">
              19 workdays
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Consecutive 4.5+ hr deep-work days in October
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-emerald-700">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Target Weeks Met</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums">
              48 / 52 wks
            </p>
            <p className="mt-1 text-xs text-slate-600">
              92.3% weekly deep-focus target consistency
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-amber-700">
            <Award className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Peak Monthly Output</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums">
              45 items
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Delivered in October 2025 with 126 focus hours
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 md:flex-row md:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(
              [
                { id: 'focusHours', label: 'Deep Focus (hrs)' },
                { id: 'deliverables', label: 'Deliverables' },
                { id: 'meetingHours', label: 'Meetings (hrs)' },
              ] as const
            ).map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setMetric(option.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  metric === option.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(['ALL', 'Q1', 'Q2', 'Q3', 'Q4'] as const).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setQuarter(q)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  quarter === q
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {q === 'ALL' ? 'All Months' : q}
              </button>
            ))}
          </div>
        </div>

        <div className="relative w-full md:w-64">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter month or theme..."
            aria-label="Filter monthly productivity"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Chart + Selected Month Details */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-8">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Monthly Activity Chart ({quarter === 'ALL' ? 'Full Year' : quarter})
            </h2>
            <p className="text-xs text-slate-500">
              Click any bar to inspect that month’s sample notes
            </p>
          </div>
          <div className="pt-4">
            {filteredMonths.length > 0 ? (
              <ProductivityChart
                data={filteredMonths}
                metric={metric}
                selectedMonth={selectedMonth.month}
                onSelectMonth={setSelectedMonth}
                height={265}
              />
            ) : (
              <div className="flex h-56 flex-col items-center justify-center gap-2 text-center">
                <p className="text-sm font-medium text-slate-700">
                  No sample months match your filter
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuarter('ALL');
                    setSearchQuery('');
                  }}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>

        <aside className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4">
          <p className="text-xs text-slate-500">
            Selected Sample Month
            <span className="mx-1.5 text-slate-300" aria-hidden="true">
              ·
            </span>
            {selectedMonth.quarter}
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-slate-900">
            {selectedMonth.month}
          </h2>
          <p className="mt-1 text-sm font-medium text-blue-700">{selectedMonth.primaryTheme}</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {selectedMonth.highlightNote}
          </p>

          <dl className="mt-5 divide-y divide-slate-100 border-t border-slate-100 text-sm">
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-slate-500">Deep Focus Hours</dt>
              <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                {selectedMonth.focusHours} hrs
              </dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-slate-500">Deliverables</dt>
              <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                {selectedMonth.deliverables} items
              </dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-slate-500">Meeting Hours</dt>
              <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                {selectedMonth.meetingHours} hrs
              </dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-slate-500">Cadence</dt>
              <dd className="font-medium text-slate-800">{selectedMonth.statusLabel}</dd>
            </div>
          </dl>
        </aside>
      </div>

      {/* Achievement Cards Section */}
      <section aria-label="All Achievement Cards" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              2025 Achievement Cards
            </h2>
            <p className="text-xs text-slate-500">
              Hardcoded milestones from Clara Bennett’s fictional workspace
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1">
            {(
              ['All', 'Product Launches', 'Leadership & Craft', 'Personal Habits'] as const
            ).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setAchievementFilter(tab)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  achievementFilter === tab
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredAchievements.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
            >
              <div>
                <p className="text-xs text-slate-500">
                  {item.dateLabel}
                  <span className="mx-1.5 text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  {item.category}
                </p>
                <h3 className="mt-1.5 font-display text-base font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.summary}</p>
              </div>
              <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-700">
                <span className="font-medium text-slate-900">Sample outcome: </span>
                {item.sampleOutcome}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

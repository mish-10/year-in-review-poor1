import { Award, CheckCircle2, Flame } from 'lucide-react';
import { useMemo, useState } from 'react';
import { MILESTONES, MilestoneItem } from '../data/sampleYearData';
import { DemoNoticeBar } from './DemoNoticeBar';

type CategoryFilter = 'All' | MilestoneItem['category'];

export function MilestonesScreen() {
  const [category, setCategory] = useState<CategoryFilter>('All');

  const filteredMilestones = useMemo(() => {
    if (category === 'All') return MILESTONES;
    return MILESTONES.filter((m) => m.category === category);
  }, [category]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs text-slate-500">
          Predefined Demo Highlights
          <span className="mx-1.5 text-slate-300" aria-hidden="true">
            ·
          </span>
          2025 Fictional Sample Dataset
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900">
          Achievements & Milestones
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          A curated set of sample launches, craft initiatives, and personal work-rhythm records
          representing the fictional 2025 workspace.
        </p>
      </div>

      <DemoNoticeBar
        title="Sample Milestone Ledger"
        description="All achievements and outcome figures shown below are predefined demonstration entries for the fictional Clara Bennett 2025 dataset."
      />

      {/* Annual Streak & Record Summary Strip */}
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
            <p className="text-xs text-slate-500">Major Releases Supported</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums">
              6 launches
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Across design systems, onboarding, and analytics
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

      {/* Category Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1">
          {(
            ['All', 'Product Launches', 'Leadership & Craft', 'Personal Habits'] as const
          ).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setCategory(tab)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                category === tab
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <p className="text-xs text-slate-500 tabular-nums">
          Displaying {filteredMilestones.length} of {MILESTONES.length} sample milestones
        </p>
      </div>

      {/* Milestone Cards Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filteredMilestones.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
          >
            <div>
              <p className="text-xs text-slate-500">
                {item.dateLabel}
                <span className="mx-1.5 text-slate-300" aria-hidden="true">
                  ·
                </span>
                {item.category}
              </p>
              <h2 className="mt-1.5 font-display text-lg font-semibold text-slate-900">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.summary}</p>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-3.5 text-xs text-slate-700">
              <span className="font-medium text-slate-900">Sample outcome: </span>
              {item.sampleOutcome}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

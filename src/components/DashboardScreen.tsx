import { ArrowRight, Upload } from 'lucide-react';
import { useState } from 'react';
import {
  MILESTONES,
  MONTHLY_PRODUCTIVITY,
  SAMPLE_INSIGHTS,
  SAMPLE_PROFILE,
  ScreenId,
  TIME_ALLOCATIONS,
  YEARLY_STATS,
} from '../data/sampleYearData';
import { DemoNoticeBar, ProfileAvatar } from './DemoNoticeBar';
import { ChartMetricKey, ProductivityChart } from './ProductivityChart';

interface DashboardScreenProps {
  onNavigate: (screen: ScreenId) => void;
  onOpenUploadModal: () => void;
}

export function DashboardScreen({ onNavigate, onOpenUploadModal }: DashboardScreenProps) {
  const [chartMetric, setChartMetric] = useState<ChartMetricKey>('focusHours');

  return (
    <div className="space-y-6">
      {/* Header row with sample persona & clear concept disclaimer */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <ProfileAvatar size="md" />
          <div>
            <p className="text-xs text-slate-500">
              {SAMPLE_PROFILE.workspaceLabel}
              <span className="mx-1.5 text-slate-300" aria-hidden="true">
                ·
              </span>
              {SAMPLE_PROFILE.totalTrackedDays} Sample Days Logged
            </p>
            <h1 className="mt-0.5 font-display text-2xl font-bold tracking-tight text-slate-900">
              {SAMPLE_PROFILE.name} — 2025 Overview
            </h1>
            <p className="text-sm text-slate-600">{SAMPLE_PROFILE.role}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenUploadModal}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <Upload className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            Upload Concept UI
          </button>
          <button
            type="button"
            onClick={() => onNavigate('story')}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
          >
            Read 2025 Sample Story
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <DemoNoticeBar
        title="Mock-Data Concept Demonstration"
        description={SAMPLE_PROFILE.demoNotice}
      />

      {/* 4 Yearly KPI Cards */}
      <section aria-label="Yearly Sample Statistics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {YEARLY_STATS.map((stat) => (
            <div
              key={stat.id}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <p className="text-xs font-medium text-slate-500">{stat.label}</p>
              <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs font-medium text-emerald-700 tabular-nums">
                {stat.comparison}
              </p>
              <p className="mt-2 border-t border-slate-100 pt-2 text-xs leading-relaxed text-slate-500">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Main Chart + Time Allocation Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Monthly Productivity Snapshot
              </h2>
              <p className="text-xs text-slate-500">
                Fixed 2025 sample figures · Click “Full Chart & Table” for month-by-month detail
              </p>
            </div>

            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              {(
                [
                  { id: 'focusHours', label: 'Focus Hrs' },
                  { id: 'deliverables', label: 'Deliverables' },
                  { id: 'meetingHours', label: 'Meetings' },
                ] as const
              ).map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setChartMetric(option.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    chartMetric === option.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4">
            <ProductivityChart data={MONTHLY_PRODUCTIVITY} metric={chartMetric} />
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
            <span>Highlighted bars mark peak output months in the sample dataset</span>
            <button
              type="button"
              onClick={() => onNavigate('productivity')}
              className="inline-flex items-center gap-1 font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
            >
              Full Chart & Table
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Sample Focus Allocation
            </h2>
            <p className="text-xs text-slate-500">
              1,284 deep-focus hours by craft category
            </p>
          </div>

          <div className="divide-y divide-slate-100">
            {TIME_ALLOCATIONS.map((item) => (
              <div key={item.category} className="py-3.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-medium text-slate-800">{item.category}</span>
                  <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums shrink-0">
                    {item.sharePercent}%
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-700"
                    style={{ width: `${item.sharePercent}%` }}
                  />
                </div>
                <div className="mt-1.5 flex items-center justify-between text-xs text-slate-500 tabular-nums">
                  <span>{item.hours} sample hrs</span>
                  <span>{item.baselineDelta}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Preview Strip: Sample Insights & Top Milestones */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Sample Insights Preview
              </h2>
              <p className="text-xs text-slate-500">
                Pre-authored sample observations · Not live AI output
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('insights')}
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
            >
              All 6 Insights
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {SAMPLE_INSIGHTS.slice(0, 3).map((insight) => (
              <div key={insight.id} className="py-4 first:pt-4 last:pb-0">
                <p className="text-xs text-slate-500">
                  {insight.theme}
                  <span className="mx-1.5 text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  {insight.priority}
                </p>
                <h3 className="mt-1 font-display text-sm font-semibold text-slate-900">
                  {insight.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  {insight.observation}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Predefined Milestones Preview
              </h2>
              <p className="text-xs text-slate-500">
                Representative highlights from the 2025 sample year
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('milestones')}
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
            >
              All Milestones
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {MILESTONES.slice(0, 3).map((milestone) => (
              <div key={milestone.id} className="py-4 first:pt-4 last:pb-0">
                <p className="text-xs text-slate-500">
                  {milestone.dateLabel}
                  <span className="mx-1.5 text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  {milestone.category}
                </p>
                <h3 className="mt-1 font-display text-sm font-semibold text-slate-900">
                  {milestone.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  {milestone.sampleOutcome}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

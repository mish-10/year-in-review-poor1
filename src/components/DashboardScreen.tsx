import { ArrowRight, FileText, Upload } from 'lucide-react';
import { useState } from 'react';
import {
  ACHIEVEMENTS,
  EXPENSE_CATEGORIES,
  MONTHLY_ACTIVITY,
  RECOMMENDATIONS_2026,
  SAMPLE_CHALLENGES,
  SAMPLE_PROFILE,
  STATIC_YEARLY_SUMMARY,
  ScreenId,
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
  const [coverError, setCoverError] = useState(false);

  return (
    <div className="space-y-6">
      {/* Yearly Overview Header */}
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
              {SAMPLE_PROFILE.name} — Yearly Overview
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
            Upload Demo Modal
          </button>
          <button
            type="button"
            onClick={() => onNavigate('upload')}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
          >
            Open Document Upload Page
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <DemoNoticeBar
        title="Basic Edition Prototype"
        description={SAMPLE_PROFILE.demoNotice}
      />

      {/* Predefined Static Yearly Summary */}
      <section
        aria-label="Predefined Yearly Summary"
        className="grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white lg:grid-cols-12"
      >
        <div className="p-6 lg:col-span-8">
          <p className="text-xs font-medium text-slate-500">
            {STATIC_YEARLY_SUMMARY.subtitle}
          </p>
          <h2 className="mt-1 font-display text-lg font-semibold text-slate-900">
            {STATIC_YEARLY_SUMMARY.heading}
          </h2>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700">
            {STATIC_YEARLY_SUMMARY.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="relative min-h-[180px] border-t border-slate-200 bg-slate-900 lg:col-span-4 lg:border-l lg:border-t-0">
          {!coverError ? (
            <img
              src={SAMPLE_PROFILE.coverUrl}
              alt="Minimalist morning desk representing the static 2025 yearly summary"
              referrerPolicy="no-referrer"
              onError={() => setCoverError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-slate-800 text-slate-400">
              <FileText className="h-8 w-8" aria-hidden="true" />
            </div>
          )}
          <div
            className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 bottom-0 p-4 text-xs text-slate-100">
            <p className="font-medium text-white">Static Summary Guarantee</p>
            <p className="mt-0.5 text-slate-200">
              This summary stays fixed regardless of clicks, filters, or demo file selections.
            </p>
          </div>
        </div>
      </section>

      {/* Productivity & Yearly Statistics */}
      <section aria-label="Productivity Statistics">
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

      {/* Monthly Activity Chart + Expense Summary */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Monthly Activity Chart
              </h2>
              <p className="text-xs text-slate-500">
                Hardcoded 2025 monthly activity · Switch metric to preview sample activity
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
              {(
                [
                  { id: 'focusHours', label: 'Focus Hrs' },
                  { id: 'deliverables', label: 'Deliverables' },
                  { id: 'meetingHours', label: 'Meetings' },
                  { id: 'expenseAmount', label: 'Expenses' },
                ] as const
              ).map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setChartMetric(option.id)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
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
            <ProductivityChart data={MONTHLY_ACTIVITY} metric={chartMetric} />
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
            <span>Peak output months highlighted in solid accent color</span>
            <button
              type="button"
              onClick={() => onNavigate('productivity')}
              className="inline-flex items-center gap-1 font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
            >
              Productivity & Achievements
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4">
          <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Expense Summary
              </h2>
              <p className="text-xs text-slate-500">
                $4,860 annual sample spend · $405/mo avg
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('expenses')}
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
            >
              Details
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {EXPENSE_CATEGORIES.map((item) => (
              <div key={item.id} className="py-3.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-medium text-slate-800">{item.category}</span>
                  <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums shrink-0">
                    ${item.annualAmount.toLocaleString()}
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-slate-700"
                    style={{ width: `${item.sharePercent}%` }}
                  />
                </div>
                <div className="mt-1.5 flex items-center justify-between text-xs text-slate-500 tabular-nums">
                  <span>{item.sharePercent}% of sample total</span>
                  <span>${Math.round(item.annualAmount / 12)}/mo avg</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Achievement Cards Preview */}
      <section aria-label="Achievement Cards" className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Achievement Cards
            </h2>
            <p className="text-xs text-slate-500">
              Selected highlights from the hardcoded 2025 sample dataset
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('productivity')}
            className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
          >
            View All 6 Achievements
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {ACHIEVEMENTS.slice(0, 3).map((item) => (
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
                <span className="font-medium text-slate-900">Sample result: </span>
                {item.sampleOutcome}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Challenges & Recommendations Preview */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Sample Challenges
              </h2>
              <p className="text-xs text-slate-500">
                Predefined friction points observed in 2025 sample logs
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('challenges')}
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
            >
              Full Section
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {SAMPLE_CHALLENGES.map((challenge) => (
              <div key={challenge.id} className="py-4 first:pt-4 last:pb-0">
                <p className="text-xs text-slate-500">
                  {challenge.period}
                  <span className="mx-1.5 text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  {challenge.area}
                </p>
                <h3 className="mt-1 font-display text-sm font-semibold text-slate-900">
                  {challenge.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  {challenge.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Next-Year Recommendations
              </h2>
              <p className="text-xs text-slate-500">
                Static 2026 planning ideas paired with sample targets
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('challenges')}
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
            >
              Interactive Checklist
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {RECOMMENDATIONS_2026.slice(0, 3).map((rec) => (
              <div key={rec.id} className="py-4 first:pt-4 last:pb-0">
                <p className="text-xs text-slate-500">
                  {rec.category}
                  <span className="mx-1.5 text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  {rec.horizon}
                </p>
                <h3 className="mt-1 font-display text-sm font-semibold text-slate-900">
                  {rec.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{rec.rationale}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

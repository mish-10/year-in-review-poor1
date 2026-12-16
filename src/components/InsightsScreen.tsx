import { useMemo, useState } from 'react';
import { SAMPLE_INSIGHTS, SampleInsight } from '../data/sampleYearData';
import { DemoNoticeBar } from './DemoNoticeBar';

type ThemeFilter = 'All' | SampleInsight['theme'];

export function InsightsScreen() {
  const [themeFilter, setThemeFilter] = useState<ThemeFilter>('All');
  const [showBaseline, setShowBaseline] = useState(true);

  const visibleInsights = useMemo(() => {
    if (themeFilter === 'All') return SAMPLE_INSIGHTS;
    return SAMPLE_INSIGHTS.filter((item) => item.theme === themeFilter);
  }, [themeFilter]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs text-slate-500">
          Pre-Authored Concept Copy
          <span className="mx-1.5 text-slate-300" aria-hidden="true">
            ·
          </span>
          Static Sample Observations (Not AI-Generated)
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900">
          Sample AI Insights
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Demonstrates how an automated year-review summary would group patterns, evidence, and
          reflection prompts. All text below is fixed demonstration copy written for the sample
          dataset.
        </p>
      </div>

      <DemoNoticeBar
        title="Static Sample Observations Only"
        description="These cards illustrate the layout of insight summaries using pre-written copy. No language model, external API, or live inference is running."
      />

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
          {(['All', 'Focus & Rhythm', 'Collaboration', 'Workload Balance'] as const).map(
            (theme) => (
              <button
                key={theme}
                type="button"
                onClick={() => setThemeFilter(theme)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  themeFilter === theme
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {theme}
              </button>
            )
          )}
        </div>

        <button
          type="button"
          onClick={() => setShowBaseline((prev) => !prev)}
          aria-pressed={showBaseline}
          className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            showBaseline
              ? 'border-blue-200 bg-blue-50 text-blue-800'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          {showBaseline ? 'Showing 2024 Sample Baseline' : 'Show 2024 Sample Baseline'}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {visibleInsights.map((insight) => (
          <article
            key={insight.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
          >
            <div>
              <p className="text-xs text-slate-500">
                {insight.theme}
                <span className="mx-1.5 text-slate-300" aria-hidden="true">
                  ·
                </span>
                {insight.priority}
                <span className="mx-1.5 text-slate-300" aria-hidden="true">
                  ·
                </span>
                Fixed Sample Copy
              </p>
              <h2 className="mt-1.5 font-display text-lg font-semibold text-slate-900">
                {insight.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                {insight.observation}
              </p>

              <dl className="mt-4 space-y-2 border-t border-slate-100 pt-3.5 text-xs">
                <div>
                  <dt className="font-medium text-slate-900">Sample dataset evidence</dt>
                  <dd className="mt-0.5 text-slate-600 tabular-nums">{insight.supportingData}</dd>
                </div>
                {showBaseline && (
                  <div>
                    <dt className="font-medium text-slate-900">2024 sample baseline context</dt>
                    <dd className="mt-0.5 text-slate-600 tabular-nums">
                      {insight.baselineComparison}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="mt-4 border-t border-slate-100 pt-3.5 text-xs text-slate-600">
              <span className="font-medium text-slate-900">Sample reflection prompt: </span>
              {insight.reflectionPrompt}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

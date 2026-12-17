import { CheckSquare, Square } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  RECOMMENDATIONS_2026,
  RecommendationItem,
  SAMPLE_CHALLENGES,
} from '../data/sampleYearData';
import { DemoNoticeBar } from './DemoNoticeBar';

type RecFilter = 'All' | RecommendationItem['category'];

export function ChallengesScreen() {
  const [filter, setFilter] = useState<RecFilter>('All');
  const [adoptedIds, setAdoptedIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const item of RECOMMENDATIONS_2026) {
      initial[item.id] = item.defaultAdopted;
    }
    return initial;
  });

  const filteredRecs = useMemo(() => {
    if (filter === 'All') return RECOMMENDATIONS_2026;
    return RECOMMENDATIONS_2026.filter((item) => item.category === filter);
  }, [filter]);

  const adoptedCount = useMemo(
    () => RECOMMENDATIONS_2026.filter((item) => adoptedIds[item.id]).length,
    [adoptedIds]
  );

  const toggleAdopted = (id: string) => {
    setAdoptedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs text-slate-500">
          Hardcoded 2025 Reflections
          <span className="mx-1.5 text-slate-300" aria-hidden="true">
            ·
          </span>
          Challenges & Next-Year Planning
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900">
          Challenges & Recommendations
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Predefined friction points observed in the fictional 2025 dataset paired with static
          recommendations for 2026.
        </p>
      </div>

      <DemoNoticeBar
        title="Static Prototype Content"
        description="Challenges and recommendations are predefined demonstration entries. Toggling selection checkboxes only updates local UI state and does not alter the static yearly summary."
      />

      {/* Challenges Section */}
      <section aria-label="2025 Challenges" className="space-y-4">
        <div>
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Observed 2025 Challenges (Sample Data)
          </h2>
          <p className="text-xs text-slate-500">
            Three recurring bottlenecks from the fictional annual record
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {SAMPLE_CHALLENGES.map((challenge) => (
            <article
              key={challenge.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
            >
              <div>
                <p className="text-xs text-slate-500">
                  {challenge.period}
                  <span className="mx-1.5 text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  {challenge.area}
                </p>
                <h3 className="mt-1.5 font-display text-base font-semibold text-slate-900">
                  {challenge.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {challenge.description}
                </p>
              </div>
              <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-700">
                <span className="font-medium text-slate-900">Sample impact: </span>
                {challenge.sampleImpact}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Recommendations Section */}
      <section aria-label="2026 Recommendations" className="space-y-4 pt-2">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              2026 Sample Recommendations
            </h2>
            <p className="text-xs text-slate-500">
              Use the demonstration checkboxes below to test interactive plan selection
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 font-mono text-xs text-slate-700 tabular-nums shrink-0">
            {adoptedCount} / {RECOMMENDATIONS_2026.length} sample goals selected
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 w-fit">
          {(['All', 'Focus Protection', 'Calendar Hygiene', 'Budget & Craft'] as const).map(
            (tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  filter === tab
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab}
              </button>
            )
          )}
        </div>

        <div className="space-y-3">
          {filteredRecs.map((item) => {
            const isAdopted = Boolean(adoptedIds[item.id]);
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-start"
              >
                <div className="space-y-1.5">
                  <p className="text-xs text-slate-500">
                    {item.category}
                    <span className="mx-1.5 text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    {item.horizon}
                  </p>
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
                    {item.rationale}
                  </p>
                  <p className="pt-1 text-xs text-slate-700 tabular-nums">
                    <span className="font-medium text-slate-900">Sample target: </span>
                    {item.suggestedTarget}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => toggleAdopted(item.id)}
                  aria-pressed={isAdopted}
                  className={`inline-flex items-center gap-2 self-start rounded-lg border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isAdopted
                      ? 'border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100/70'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {isAdopted ? (
                    <CheckSquare className="h-4 w-4 text-blue-700" aria-hidden="true" />
                  ) : (
                    <Square className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  )}
                  {isAdopted ? 'Selected (Demo)' : 'Select (Demo)'}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

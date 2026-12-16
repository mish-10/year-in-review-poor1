import { CheckSquare, Square } from 'lucide-react';
import { useMemo, useState } from 'react';
import { RECOMMENDATIONS_2026, RecommendationItem } from '../data/sampleYearData';
import { DemoNoticeBar } from './DemoNoticeBar';

type RecFilter = 'All' | RecommendationItem['category'];

export function RecommendationsScreen() {
  const [filter, setFilter] = useState<RecFilter>('All');
  const [adoptedIds, setAdoptedIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const item of RECOMMENDATIONS_2026) {
      initial[item.id] = item.defaultAdopted;
    }
    return initial;
  });

  const filteredItems = useMemo(() => {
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
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs text-slate-500">
            Sample 2026 Planning Mockup
            <span className="mx-1.5 text-slate-300" aria-hidden="true">
              ·
            </span>
            Predefined Suggestions
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900">
            Next-Year Recommendations
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Sample priorities drafted from the fictional 2025 patterns. Toggle items below to
            preview an interactive planning checklist in local browser state.
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs text-slate-700 font-mono tabular-nums shrink-0">
          {adoptedCount} / {RECOMMENDATIONS_2026.length} sample goals selected
        </div>
      </div>

      <DemoNoticeBar
        title="Sample Planning Suggestions"
        description="These recommendations are predefined demo examples illustrating how yearly analytics translate into next-year habits."
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1">
          {(['All', 'Focus Protection', 'Calendar Hygiene', 'Skill Growth'] as const).map(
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
      </div>

      <div className="space-y-3">
        {filteredItems.map((item) => {
          const isAdopted = Boolean(adoptedIds[item.id]);
          return (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-start"
            >
              <div className="space-y-2">
                <p className="text-xs text-slate-500">
                  {item.category}
                  <span className="mx-1.5 text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  {item.horizon}
                </p>
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  {item.title}
                </h2>
                <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
                  {item.rationale}
                </p>
                <p className="pt-1 text-xs text-slate-700 tabular-nums">
                  <span className="font-medium text-slate-900">Suggested sample target: </span>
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
                {isAdopted ? 'Selected for 2026 Plan' : 'Select for 2026 Plan'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

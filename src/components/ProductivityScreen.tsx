import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { MONTHLY_PRODUCTIVITY, MonthlyMetric } from '../data/sampleYearData';
import { DemoNoticeBar } from './DemoNoticeBar';
import { ChartMetricKey, ProductivityChart } from './ProductivityChart';

type QuarterFilter = 'ALL' | 'Q1' | 'Q2' | 'Q3' | 'Q4';

export function ProductivityScreen() {
  const [metric, setMetric] = useState<ChartMetricKey>('focusHours');
  const [quarter, setQuarter] = useState<QuarterFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMonth, setSelectedMonth] = useState<MonthlyMetric>(
    MONTHLY_PRODUCTIVITY[9] // October 2025 peak month by default
  );

  const filteredMonths = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MONTHLY_PRODUCTIVITY.filter((item) => {
      const matchesQuarter = quarter === 'ALL' || item.quarter === quarter;
      const matchesSearch =
        !q ||
        item.month.toLowerCase().includes(q) ||
        item.primaryTheme.toLowerCase().includes(q) ||
        item.highlightNote.toLowerCase().includes(q);
      return matchesQuarter && matchesSearch;
    });
  }, [quarter, searchQuery]);

  const activeQuarterTotals = useMemo(() => {
    const totalFocus = filteredMonths.reduce((sum, m) => sum + m.focusHours, 0);
    const totalDeliverables = filteredMonths.reduce((sum, m) => sum + m.deliverables, 0);
    const totalMeetings = filteredMonths.reduce((sum, m) => sum + m.meetingHours, 0);
    return { totalFocus, totalDeliverables, totalMeetings };
  }, [filteredMonths]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs text-slate-500">
            Sample Analytics View
            <span className="mx-1.5 text-slate-300" aria-hidden="true">
              ·
            </span>
            Fixed 2025 Monthly Dataset
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900">
            Monthly Productivity Chart
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Inspect sample deep-focus hours, deliverables, and meeting overhead across all twelve
            months. Click any bar or row to inspect that month’s sample notes.
          </p>
        </div>
      </div>

      <DemoNoticeBar
        title="Fixed Sample Dataset"
        description="Every bar and table cell reflects predefined 2025 demonstration numbers for Clara Bennett. No live calendar or task tracker is connected."
      />

      {/* Interactive Controls Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 md:flex-row md:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(
              [
                { id: 'focusHours', label: 'Deep Focus (hrs)' },
                { id: 'deliverables', label: 'Deliverables (items)' },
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
            aria-label="Filter monthly productivity table"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Chart + Selected Month Side Panel */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900">
                2025 Monthly Trend ({quarter === 'ALL' ? 'Full Year' : quarter})
              </h2>
              <p className="text-xs text-slate-500">
                Showing {filteredMonths.length} sample month
                {filteredMonths.length === 1 ? '' : 's'}
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-600 font-mono tabular-nums">
              <span>Focus: {activeQuarterTotals.totalFocus} hrs</span>
              <span>Items: {activeQuarterTotals.totalDeliverables}</span>
              <span>Meetings: {activeQuarterTotals.totalMeetings} hrs</span>
            </div>
          </div>

          <div className="pt-4">
            {filteredMonths.length > 0 ? (
              <ProductivityChart
                data={filteredMonths}
                metric={metric}
                selectedMonth={selectedMonth.month}
                onSelectMonth={setSelectedMonth}
                height={280}
              />
            ) : (
              <div className="flex h-60 flex-col items-center justify-center gap-2 text-center">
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
              <dt className="text-slate-500">Deliverables Shipped</dt>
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
              <dt className="text-slate-500">Focus-to-Meeting Ratio</dt>
              <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                {(selectedMonth.focusHours / selectedMonth.meetingHours).toFixed(2)} : 1
              </dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-slate-500">Cadence Classification</dt>
              <dd className="font-medium text-slate-800">{selectedMonth.statusLabel}</dd>
            </div>
          </dl>
        </aside>
      </div>

      {/* Structured 12-Month Data Grid */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="font-display text-base font-semibold text-slate-900">
            Monthly Sample Ledger (2025)
          </h2>
          <p className="text-xs text-slate-500">
            Click any row to inspect monthly context above
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-medium text-slate-500">
                <th className="px-6 py-3">Month</th>
                <th className="px-4 py-3">Quarter</th>
                <th className="px-4 py-3">Primary Theme</th>
                <th className="px-4 py-3 text-right">Focus Hrs</th>
                <th className="px-4 py-3 text-right">Deliverables</th>
                <th className="px-4 py-3 text-right">Meetings</th>
                <th className="px-6 py-3">Cadence</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredMonths.map((item) => {
                const isActive = item.month === selectedMonth.month;
                return (
                  <tr
                    key={item.month}
                    onClick={() => setSelectedMonth(item)}
                    className={`cursor-pointer transition-colors ${
                      isActive ? 'bg-blue-50/60' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="px-6 py-3 font-medium text-slate-900 whitespace-nowrap">
                      {item.month}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-500 tabular-nums">
                      {item.quarter}
                    </td>
                    <td className="px-4 py-3 text-slate-700">{item.primaryTheme}</td>
                    <td className="px-4 py-3 text-right font-mono text-slate-900 tabular-nums">
                      {item.focusHours} hrs
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-slate-900 tabular-nums">
                      {item.deliverables}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-slate-700 tabular-nums">
                      {item.meetingHours} hrs
                    </td>
                    <td className="px-6 py-3 text-xs font-medium text-slate-600 whitespace-nowrap">
                      {item.statusLabel}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

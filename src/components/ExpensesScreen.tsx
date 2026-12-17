import { useState } from 'react';
import { EXPENSE_CATEGORIES, MONTHLY_ACTIVITY, MonthlyMetric } from '../data/sampleYearData';
import { DemoNoticeBar } from './DemoNoticeBar';
import { ProductivityChart } from './ProductivityChart';

export function ExpensesScreen() {
  const [selectedMonth, setSelectedMonth] = useState<MonthlyMetric>(MONTHLY_ACTIVITY[8]);
  const annualTotal = EXPENSE_CATEGORIES.reduce((sum, c) => sum + c.annualAmount, 0);
  const sampleBudget = 5200;
  const remainingBudget = sampleBudget - annualTotal;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs text-slate-500">
          Hardcoded Sample Financials
          <span className="mx-1.5 text-slate-300" aria-hidden="true">
            ·
          </span>
          2025 Workspace & Learning Spend
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900">
          Expense Summary
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Static annual and monthly breakdown of fictional software, learning, hardware, and event
          expenses for 2025.
        </p>
      </div>

      <DemoNoticeBar
        title="Sample Expense Data Only"
        description="Dollar figures below are fictional demonstration records. No bank feed, receipt parser, or accounting integration is connected."
      />

      {/* Expense KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Annual Sample Spend</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            ${annualTotal.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-slate-600">Across 4 predefined expense categories</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Monthly Sample Average</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            ${Math.round(annualTotal / 12).toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-slate-600">Peak month: September ($540)</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Sample Budget Variance</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-emerald-700 tabular-nums">
            -${remainingBudget.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-slate-600">6.5% under $5,200 annual target</p>
        </div>
      </div>

      {/* Monthly Expense Chart + Category Breakdown */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900">
                Monthly Sample Expenses (2025)
              </h2>
              <p className="text-xs text-slate-500">
                Click any month bar to view monthly note ({selectedMonth.month}: $
                {selectedMonth.expenseAmount})
              </p>
            </div>
          </div>

          <div className="pt-4">
            <ProductivityChart
              data={MONTHLY_ACTIVITY}
              metric="expenseAmount"
              selectedMonth={selectedMonth.month}
              onSelectMonth={setSelectedMonth}
              height={255}
            />
          </div>

          <div className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-600">
            <span className="font-medium text-slate-900">{selectedMonth.month} note: </span>
            {selectedMonth.highlightNote}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Expense Breakdown by Category
            </h2>
            <p className="text-xs text-slate-500">Fixed 2025 annual sample distribution</p>
          </div>

          <div className="divide-y divide-slate-100">
            {EXPENSE_CATEGORIES.map((item) => (
              <div key={item.id} className="py-4 first:pt-4 last:pb-0">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-900">{item.category}</span>
                  <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums shrink-0">
                    ${item.annualAmount.toLocaleString()} ({item.sharePercent}%)
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-slate-800"
                    style={{ width: `${item.sharePercent}%` }}
                  />
                </div>
                <p className="mt-1.5 text-xs text-slate-500">{item.budgetNote}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 12-Month Expense Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="font-display text-base font-semibold text-slate-900">
            Monthly Expense Ledger (Sample Data)
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-medium text-slate-500">
                <th className="px-6 py-3">Month</th>
                <th className="px-4 py-3">Quarter</th>
                <th className="px-4 py-3">Primary Context</th>
                <th className="px-6 py-3 text-right">Sample Expense</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MONTHLY_ACTIVITY.map((row) => (
                <tr
                  key={row.month}
                  onClick={() => setSelectedMonth(row)}
                  className={`cursor-pointer transition-colors ${
                    row.month === selectedMonth.month ? 'bg-blue-50/50' : 'hover:bg-slate-50'
                  }`}
                >
                  <td className="px-6 py-3 font-medium text-slate-900 whitespace-nowrap">
                    {row.month}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-500 tabular-nums">
                    {row.quarter}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{row.highlightNote}</td>
                  <td className="px-6 py-3 text-right font-mono font-semibold text-slate-900 tabular-nums">
                    ${row.expenseAmount.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

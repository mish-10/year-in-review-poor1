import { MonthlyMetric } from '../data/sampleYearData';

export type ChartMetricKey =
  | 'focusHours'
  | 'deliverables'
  | 'meetingHours'
  | 'expenseAmount';

interface ProductivityChartProps {
  data: MonthlyMetric[];
  metric: ChartMetricKey;
  selectedMonth?: string | null;
  onSelectMonth?: (month: MonthlyMetric) => void;
  height?: number;
}

const METRIC_META: Record<
  ChartMetricKey,
  { label: string; unit: string; prefix?: string; maxCeiling: number; activeColor: string }
> = {
  focusHours: {
    label: 'Deep Focus Hours',
    unit: 'hrs',
    maxCeiling: 140,
    activeColor: '#1D4ED8',
  },
  deliverables: {
    label: 'Completed Deliverables',
    unit: 'items',
    maxCeiling: 50,
    activeColor: '#0F766E',
  },
  meetingHours: {
    label: 'Meeting Hours',
    unit: 'hrs',
    maxCeiling: 50,
    activeColor: '#B45309',
  },
  expenseAmount: {
    label: 'Monthly Sample Expenses',
    unit: '',
    prefix: '$',
    maxCeiling: 600,
    activeColor: '#334155',
  },
};

export function ProductivityChart({
  data,
  metric,
  selectedMonth,
  onSelectMonth,
  height = 260,
}: ProductivityChartProps) {
  const meta = METRIC_META[metric];
  const svgWidth = 760;
  const svgHeight = height;
  const padLeft = 48;
  const padRight = 16;
  const padTop = 20;
  const padBottom = 34;

  const plotWidth = svgWidth - padLeft - padRight;
  const plotHeight = svgHeight - padTop - padBottom;

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((ratio) => Math.round(meta.maxCeiling * ratio));
  const slotWidth = plotWidth / Math.max(data.length, 1);
  const barWidth = Math.min(36, Math.max(18, slotWidth * 0.54));

  const averageValue =
    data.length > 0
      ? data.reduce((acc, item) => acc + item[metric], 0) / data.length
      : 0;
  const averageY = padTop + plotHeight - (averageValue / meta.maxCeiling) * plotHeight;

  const formatValue = (value: number) =>
    meta.prefix ? `${meta.prefix}${value}` : `${value}`;

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        className="w-full min-w-[540px] select-none"
        role="img"
        aria-label={`Monthly ${meta.label} sample chart`}
      >
        {yTicks.map((tickVal) => {
          const y = padTop + plotHeight - (tickVal / meta.maxCeiling) * plotHeight;
          return (
            <g key={tickVal}>
              <line
                x1={padLeft}
                y1={y}
                x2={svgWidth - padRight}
                y2={y}
                stroke="#E2E8F0"
                strokeWidth="1"
              />
              <text
                x={padLeft - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-slate-500 text-[11px] font-mono tabular-nums"
              >
                {formatValue(tickVal)}
              </text>
            </g>
          );
        })}

        {data.length > 1 && (
          <g>
            <line
              x1={padLeft}
              y1={averageY}
              x2={svgWidth - padRight}
              y2={averageY}
              stroke="#64748B"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <text
              x={svgWidth - padRight}
              y={Math.max(padTop + 10, averageY - 6)}
              textAnchor="end"
              className="fill-slate-500 text-[10px] font-mono tabular-nums"
            >
              Avg {meta.prefix ?? ''}
              {averageValue.toFixed(0)}
              {meta.unit ? ` ${meta.unit}` : ''}
            </text>
          </g>
        )}

        {data.map((item, idx) => {
          const val = item[metric];
          const barHeight = Math.max(2, (val / meta.maxCeiling) * plotHeight);
          const centerX = padLeft + idx * slotWidth + slotWidth / 2;
          const x = centerX - barWidth / 2;
          const y = padTop + plotHeight - barHeight;

          const isSelected = selectedMonth
            ? selectedMonth === item.month
            : item.statusLabel === 'Peak Output';
          const fill = isSelected ? meta.activeColor : '#94A3B8';
          const opacity = selectedMonth && selectedMonth !== item.month ? 0.48 : 0.92;

          return (
            <g
              key={item.month}
              className={onSelectMonth ? 'cursor-pointer' : undefined}
              onClick={() => onSelectMonth?.(item)}
            >
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                rx={4}
                fill={fill}
                opacity={opacity}
                className="transition-opacity duration-150 hover:opacity-100"
              />
              <text
                x={centerX}
                y={y - 6}
                textAnchor="middle"
                className={`text-[11px] font-mono tabular-nums ${
                  isSelected ? 'fill-slate-900 font-semibold' : 'fill-slate-500'
                }`}
              >
                {formatValue(val)}
              </text>
              <text
                x={centerX}
                y={svgHeight - 10}
                textAnchor="middle"
                className={`text-[11px] ${
                  isSelected ? 'fill-slate-900 font-semibold' : 'fill-slate-500'
                }`}
              >
                {item.shortMonth}
              </text>
              <title>
                {`${item.month}: ${formatValue(val)}${meta.unit ? ` ${meta.unit}` : ''} (${item.primaryTheme})`}
              </title>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

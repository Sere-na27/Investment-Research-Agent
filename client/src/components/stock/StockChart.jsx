import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart3, Maximize2, Minimize2 } from 'lucide-react';
import { stockService } from '../../services';
import { CHART_RANGES, formatCurrency, formatNumber } from '../../utils/helpers';
import { ChartSkeleton } from '../ui/Skeleton';

const CustomTooltip = ({ active, payload, label, formatDate }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0]?.payload;
  return (
    <div className="rounded-xl border border-gray-200 bg-white/95 p-3 shadow-xl backdrop-blur dark:border-gray-700 dark:bg-gray-900/95">
      <p className="mb-2 font-display text-xs font-semibold text-gray-500">{formatDate(label)}</p>
      <p className="font-display text-lg font-bold text-gray-900 dark:text-white">
        {formatCurrency(d?.close)}
      </p>
      <div className="mt-1 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-gray-500">
        <span>O: {formatCurrency(d?.open)}</span>
        <span>H: {formatCurrency(d?.high)}</span>
        <span>L: {formatCurrency(d?.low)}</span>
        <span>Vol: {formatNumber(d?.volume)}</span>
      </div>
    </div>
  );
};

const StockChart = ({ symbol }) => {
  const [range, setRange] = useState('1M');
  const [fullscreen, setFullscreen] = useState(false);
  const [showVolume, setShowVolume] = useState(true);

  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ['chart', symbol, range],
    queryFn: () => stockService.getChart(symbol, range).then((r) => r.data.data),
    enabled: !!symbol,
    staleTime: 60000,
  });

  const chartData = data?.data || [];
  const isPositive =
    chartData.length > 1 && chartData[chartData.length - 1].close >= chartData[0].close;
  const color = isPositive ? '#22c55e' : '#ef4444';
  const minPrice = Math.min(...chartData.map((d) => d.low || d.close));
  const maxPrice = Math.max(...chartData.map((d) => d.high || d.close));

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    if (range === '1D') return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    if (range === '5Y' || range === '1Y')
      return d.toLocaleDateString([], { month: 'short', year: '2-digit' });
    return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
  };

  if (isLoading) return <ChartSkeleton />;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className={`card overflow-hidden transition-all ${fullscreen ? 'fixed inset-4 z-50 overflow-auto' : ''}`}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-primary-500" />
          <div>
            <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">
              Price & Volume Chart
            </h3>
            {chartData.length > 0 && (
              <p className="text-xs text-gray-500">
                Range: {formatCurrency(minPrice)} – {formatCurrency(maxPrice)}
              </p>
            )}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-lg border border-gray-200 p-0.5 dark:border-gray-700">
            {CHART_RANGES.map(({ label, value }) => (
              <button
                key={value}
                onClick={() => setRange(value)}
                disabled={isFetching}
                className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                  range === value
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowVolume(!showVolume)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              showVolume ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/40' : 'hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            Volume
          </button>
          <button
            onClick={() => setFullscreen(!fullscreen)}
            className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {fullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {error || chartData.length === 0 ? (
        <div className="flex h-72 flex-col items-center justify-center rounded-xl bg-gray-50 dark:bg-gray-800/50">
          <BarChart3 className="mb-3 h-10 w-10 text-gray-400" />
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
            {error ? 'Chart temporarily unavailable' : 'No chart data for this symbol'}
          </p>
          <button onClick={() => refetch()} className="btn-secondary mt-4 text-sm">
            Retry
          </button>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={fullscreen ? 520 : 360}>
          <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.35} />
                <stop offset="95%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.15} />
            <XAxis
              dataKey="date"
              tickFormatter={formatDate}
              tick={{ fontSize: 10, fill: '#9ca3af' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              yAxisId="price"
              domain={['auto', 'auto']}
              tick={{ fontSize: 10, fill: '#9ca3af' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${v.toFixed(0)}`}
              width={55}
            />
            {showVolume && (
              <YAxis
                yAxisId="volume"
                orientation="right"
                tick={false}
                axisLine={false}
                width={0}
              />
            )}
            <Tooltip content={<CustomTooltip formatDate={formatDate} />} />
            {showVolume && (
              <Bar
                yAxisId="volume"
                dataKey="volume"
                fill="#6366f1"
                opacity={0.15}
                radius={[2, 2, 0, 0]}
              />
            )}
            <Area
              yAxisId="price"
              type="monotone"
              dataKey="close"
              stroke="none"
              fill="url(#priceGradient)"
            />
            <Line
              yAxisId="price"
              type="monotone"
              dataKey="close"
              stroke={color}
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, fill: color, stroke: '#fff', strokeWidth: 2 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      )}
    </motion.div>
  );
};

export default StockChart;

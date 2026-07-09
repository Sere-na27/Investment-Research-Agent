import {
  Bar,
  BarChart,
  Cell,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { motion } from 'framer-motion';

export const FinancialRadarChart = ({ stockData }) => {
  if (!stockData) return null;

  const normalize = (val, max) => (val && max ? Math.min(100, (val / max) * 100) : 0);

  const data = [
    { metric: 'P/E', value: normalize(stockData.peRatio, 60), full: stockData.peRatio?.toFixed(1) || 'N/A' },
    { metric: 'EPS', value: normalize(stockData.eps, 20), full: stockData.eps?.toFixed(2) || 'N/A' },
    { metric: 'Growth', value: Math.min(100, Math.abs(stockData.changePercent || 0) * 10), full: `${stockData.changePercent?.toFixed(1) || 0}%` },
    { metric: 'Volume', value: normalize(stockData.volume, 100000000), full: stockData.volume ? `${(stockData.volume / 1e6).toFixed(1)}M` : 'N/A' },
    { metric: 'Mkt Cap', value: normalize(stockData.marketCap, 3e12), full: stockData.marketCap ? `${(stockData.marketCap / 1e12).toFixed(2)}T` : 'N/A' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="card"
    >
      <h3 className="font-display mb-1 text-lg font-bold text-gray-900 dark:text-white">
        Financial Metrics Radar
      </h3>
      <p className="mb-4 text-xs text-gray-500">Visual comparison of key financial indicators</p>
      <ResponsiveContainer width="100%" height={280}>
        <RadarChart data={data}>
          <PolarGrid stroke="#374151" opacity={0.2} />
          <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11, fill: '#9ca3af' }} />
          <Radar
            name="Score"
            dataKey="value"
            stroke="#6366f1"
            fill="#6366f1"
            fillOpacity={0.35}
            strokeWidth={2}
          />
          <Tooltip
            formatter={(_, __, props) => [props.payload.full, props.payload.metric]}
            contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export const PriceRangeBar = ({ stockData }) => {
  if (!stockData?.week52Low || !stockData?.week52High || !stockData?.price) return null;

  const range = stockData.week52High - stockData.week52Low;
  const position = ((stockData.price - stockData.week52Low) / range) * 100;

  const data = [
    { name: '52W Low', value: stockData.week52Low, fill: '#ef4444' },
    { name: 'Current', value: stockData.price, fill: '#6366f1' },
    { name: '52W High', value: stockData.week52High, fill: '#22c55e' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card">
      <h3 className="font-display mb-4 text-lg font-bold text-gray-900 dark:text-white">
        52-Week Price Range
      </h3>
      <div className="relative mb-6 h-3 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
        <div
          className="absolute h-full rounded-full bg-gradient-to-r from-red-400 via-primary-500 to-green-400"
          style={{ width: '100%' }}
        />
        <div
          className="absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-2 border-white bg-primary-600 shadow-lg"
          style={{ left: `calc(${Math.min(98, Math.max(2, position))}% - 10px)` }}
        />
      </div>
      <ResponsiveContainer width="100%" height={120}>
        <BarChart data={data} layout="vertical" margin={{ left: 20 }}>
          <XAxis type="number" tickFormatter={(v) => `$${v}`} tick={{ fontSize: 10 }} />
          <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={70} />
          <Tooltip formatter={(v) => [`$${v.toFixed(2)}`, 'Price']} />
          <Bar dataKey="value" radius={[0, 6, 6, 0]}>
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export const RecommendationGauge = ({ rating, targetPrice, reasoning }) => {
  const scoreMap = { Buy: 85, Hold: 50, Sell: 15 };
  const score = scoreMap[rating] || 50;
  const color = rating === 'Buy' ? '#22c55e' : rating === 'Sell' ? '#ef4444' : '#eab308';

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="card overflow-hidden border-l-4"
      style={{ borderLeftColor: color }}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-display text-xs font-semibold uppercase tracking-widest text-gray-500">
            AI Recommendation
          </p>
          <p className="font-display mt-1 text-4xl font-black" style={{ color }}>
            {rating}
          </p>
          {targetPrice && (
            <p className="mt-1 text-sm text-gray-500">
              Target Price: <span className="font-bold text-gray-900 dark:text-white">{targetPrice}</span>
            </p>
          )}
        </div>
        <div className="flex flex-col items-center">
          <div className="relative h-24 w-24">
            <svg viewBox="0 0 100 100" className="-rotate-90">
              <circle cx="50" cy="50" r="40" fill="none" stroke="#e5e7eb" strokeWidth="8" />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke={color}
                strokeWidth="8"
                strokeDasharray={`${score * 2.51} 251`}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center font-display text-lg font-bold">
              {score}%
            </span>
          </div>
          <span className="mt-1 text-xs text-gray-500">Confidence</span>
        </div>
      </div>
      {reasoning && (
        <p className="mt-4 border-t border-gray-100 pt-4 text-sm leading-relaxed text-gray-600 dark:border-gray-800 dark:text-gray-300">
          {reasoning}
        </p>
      )}
    </motion.div>
  );
};

export const SwotChart = ({ swotAnalysis }) => {
  if (!swotAnalysis) return null;

  const colors = {
    strengths: { bg: 'bg-green-500/10', border: 'border-green-500/30', text: 'text-green-600', bar: '#22c55e' },
    weaknesses: { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-600', bar: '#ef4444' },
    opportunities: { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-600', bar: '#3b82f6' },
    threats: { bg: 'bg-orange-500/10', border: 'border-orange-500/30', text: 'text-orange-600', bar: '#f97316' },
  };

  const dotColors = {
    strengths: 'bg-green-500',
    weaknesses: 'bg-red-500',
    opportunities: 'bg-blue-500',
    threats: 'bg-orange-500',
  };

  const chartData = Object.entries(swotAnalysis).flatMap(([key, items]) =>
    (items || []).map((item, i) => ({
      category: key.charAt(0).toUpperCase() + key.slice(1),
      item: item.length > 30 ? `${item.slice(0, 30)}...` : item,
      full: item,
      score: items.length - i,
      fill: colors[key]?.bar,
    }))
  );

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {Object.entries(swotAnalysis).map(([key, items]) => {
        const c = colors[key];
        const dot = dotColors[key];
        return (
          <motion.div
            key={key}
            whileHover={{ scale: 1.01 }}
            className={`rounded-xl border p-5 ${c.bg} ${c.border}`}
          >
            <h4 className={`font-display mb-3 text-sm font-bold uppercase tracking-wider ${c.text}`}>
              {key}
            </h4>
            <ul className="space-y-2">
              {items?.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <span className={`mt-1.5 h-2 w-2 flex-shrink-0 rounded-full ${dot}`} />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        );
      })}
      {chartData.length > 0 && (
        <div className="card lg:col-span-2">
          <h4 className="font-display mb-4 text-sm font-bold uppercase tracking-wider text-gray-500">
            SWOT Overview
          </h4>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData.slice(0, 8)}>
              <XAxis dataKey="item" tick={{ fontSize: 9 }} interval={0} angle={-20} textAnchor="end" height={60} />
              <YAxis hide />
              <Tooltip formatter={(_, __, p) => [p.payload.full, p.payload.category]} />
              <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                {chartData.slice(0, 8).map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

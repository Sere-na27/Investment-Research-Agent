import { Building2, TrendingDown, TrendingUp } from 'lucide-react';
import { formatCurrency, formatDivYield, formatNumber, formatPercent } from '../../utils/helpers';

const StatItem = ({ label, value }) => (
  <div className="rounded-lg bg-gray-50 p-3 dark:bg-gray-800/50">
    <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
    <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-white">{value}</p>
  </div>
);

const StockInfo = ({ data }) => {
  if (!data) return null;

  const isPositive = data.change >= 0;

  return (
    <div className="card">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          {data.logo ? (
            <img src={data.logo} alt={data.companyName} className="h-14 w-14 rounded-xl object-contain" />
          ) : (
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-100 dark:bg-primary-900/30">
              <Building2 className="h-7 w-7 text-primary-600" />
            </div>
          )}
          <div>
            <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white">{data.companyName}</h2>
            <p className="text-sm text-gray-500">
              {data.symbol} · {data.exchange} · {data.sector}
            </p>
          </div>
        </div>

        <div className="text-right">
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {formatCurrency(data.price, data.currency)}
          </p>
          <div className={`flex items-center justify-end gap-1 text-sm font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
            {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
            {formatCurrency(Math.abs(data.change))} ({formatPercent(data.changePercent)})
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <StatItem label="Market Cap" value={formatNumber(data.marketCap)} />
        <StatItem label="P/E Ratio" value={data.peRatio?.toFixed(2) || 'N/A'} />
        <StatItem label="EPS" value={data.eps?.toFixed(2) || 'N/A'} />
        <StatItem label="Div. Yield" value={formatDivYield(data.dividendYield)} />
        <StatItem label="Volume" value={formatNumber(data.volume)} />
        <StatItem label="52W High" value={formatCurrency(data.week52High)} />
        <StatItem label="52W Low" value={formatCurrency(data.week52Low)} />
        <StatItem label="Open" value={formatCurrency(data.open)} />
        <StatItem label="Industry" value={data.industry || 'N/A'} />
        <StatItem label="Prev Close" value={formatCurrency(data.previousClose)} />
      </div>
    </div>
  );
};

export default StockInfo;

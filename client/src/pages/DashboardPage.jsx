import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import PageTransition from '../components/ui/PageTransition';
import SearchBar from '../components/research/SearchBar';
import { CardSkeleton } from '../components/ui/Skeleton';
import ErrorState from '../components/ui/ErrorState';
import { historyService, researchService, stockService } from '../services';
import { formatCurrency, formatPercent, getRatingColor, POPULAR_COMPANIES } from '../utils/helpers';

const DashboardPage = () => {
  const navigate = useNavigate();

  const { data: market, isLoading: marketLoading, error: marketError, refetch } = useQuery({
    queryKey: ['market-overview'],
    queryFn: () => stockService.getMarketOverview().then((r) => r.data.data),
  });

  const { data: recentReports = [] } = useQuery({
    queryKey: ['research-history'],
    queryFn: () => researchService.getHistory().then((r) => r.data.data),
  });

  const { data: mostSearched = [] } = useQuery({
    queryKey: ['most-searched'],
    queryFn: () => historyService.getMostSearched().then((r) => r.data.data),
  });

  return (
    <PageTransition>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-sm text-gray-500">Welcome back! Here's your investment overview.</p>
      </div>

      <SearchBar className="mb-8" />

      <div className="mb-8 grid gap-6 lg:grid-cols-3">
        <motion.div whileHover={{ y: -2 }} className="card bg-gradient-to-br from-primary-600 to-indigo-600 text-white lg:col-span-1">
          <TrendingUp className="mb-3 h-8 w-8 opacity-80" />
          <h3 className="text-lg font-semibold">AI Research</h3>
          <p className="mt-1 text-sm opacity-80">Generate comprehensive investment reports powered by Gemini AI</p>
          <button onClick={() => navigate('/research')} className="mt-4 inline-flex items-center gap-1 text-sm font-medium hover:underline">
            Start Research <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>

        <div className="card lg:col-span-2">
          <h3 className="mb-4 text-lg font-semibold">Market Overview</h3>
          {marketLoading ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <CardSkeleton key={i} />
              ))}
            </div>
          ) : marketError ? (
            <ErrorState message="Failed to load market data" onRetry={refetch} />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {market?.quotes?.map((stock) => (
                <button
                  key={stock.symbol}
                  onClick={() => navigate('/research', { state: { query: stock.companyName, ticker: stock.symbol } })}
                  className="rounded-lg border border-gray-100 p-3 text-left transition hover:border-primary-300 hover:shadow-sm dark:border-gray-800 dark:hover:border-primary-700"
                >
                  <p className="text-sm font-semibold">{stock.symbol}</p>
                  <p className="text-lg font-bold">{formatCurrency(stock.price)}</p>
                  <p className={`text-xs ${stock.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {formatPercent(stock.changePercent)}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold">Recently Viewed</h3>
            <Link to="/reports" className="text-sm text-primary-600 hover:underline">View all</Link>
          </div>
          {recentReports.length === 0 ? (
            <p className="text-sm text-gray-500">No recent research. Start by searching a company.</p>
          ) : (
            <div className="space-y-3">
              {recentReports.slice(0, 5).map((r) => (
                <button
                  key={r._id}
                  onClick={() => navigate(`/research/${r._id}`)}
                  className="flex w-full items-center justify-between rounded-lg p-3 transition hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <div className="text-left">
                    <p className="font-medium">{r.company}</p>
                    <p className="text-xs text-gray-500">{r.ticker}</p>
                  </div>
                  {r.report?.investmentRecommendation?.rating && (
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${getRatingColor(r.report.investmentRecommendation.rating)}`}>
                      {r.report.investmentRecommendation.rating}
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h3 className="mb-4 text-lg font-semibold">Most Searched</h3>
          {mostSearched.length === 0 ? (
            <p className="text-sm text-gray-500">Your search history will appear here.</p>
          ) : (
            <div className="space-y-3">
              {mostSearched.map((item, i) => (
                <button
                  key={i}
                  onClick={() => navigate('/research', { state: { query: item.query, ticker: item.ticker } })}
                  className="flex w-full items-center justify-between rounded-lg p-3 transition hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <span className="font-medium">{item.query}</span>
                  <span className="text-xs text-gray-500">{item.count} searches</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-8">
        <h3 className="mb-4 text-lg font-semibold">Trending Companies</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {POPULAR_COMPANIES.slice(0, 4).map((c) => (
            <motion.button
              key={c.ticker}
              whileHover={{ scale: 1.02 }}
              onClick={() => navigate('/research', { state: { query: c.name, ticker: c.ticker } })}
              className="card text-left transition hover:shadow-md"
            >
              <p className="font-bold text-primary-600">{c.ticker}</p>
              <p className="text-sm text-gray-500">{c.name}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </PageTransition>
  );
};

export default DashboardPage;

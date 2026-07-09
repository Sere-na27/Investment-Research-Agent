import { motion } from 'framer-motion';
import {
  AlertTriangle,
  Building2,
  Download,
  Lightbulb,
  Newspaper,
  Star,
  Target,
  TrendingUp,
} from 'lucide-react';
import { toast } from 'sonner';
import { downloadReportPDF } from '../../utils/helpers';
import { watchlistService } from '../../services';
import {
  FinancialRadarChart,
  PriceRangeBar,
  RecommendationGauge,
  SwotChart,
} from '../charts/ReportCharts';

const SectionCard = ({ icon: Icon, title, subtitle, children, accent = 'primary' }) => {
  const accents = {
    primary: 'from-primary-500/10 to-indigo-500/5 border-primary-500/20',
    green: 'from-green-500/10 to-emerald-500/5 border-green-500/20',
    amber: 'from-amber-500/10 to-yellow-500/5 border-amber-500/20',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -2 }}
      className={`card border bg-gradient-to-br ${accents[accent]} transition-shadow hover:shadow-md`}
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 shadow-sm dark:bg-gray-800/80">
          <Icon className="h-5 w-5 text-primary-600" />
        </div>
        <div>
          <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">{title}</h3>
          {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
        </div>
      </div>
      <div className="font-body text-sm leading-relaxed text-gray-600 dark:text-gray-300">{children}</div>
    </motion.div>
  );
};

const ResearchReport = ({ report, company, ticker, stockData }) => {
  if (!report) return null;

  const handleDownload = () => {
    downloadReportPDF(report, company, ticker);
    toast.success('Report downloaded as PDF');
  };

  const handleAddWatchlist = async () => {
    try {
      await watchlistService.add({ companyName: company, ticker });
      toast.success('Added to watchlist');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add to watchlist');
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-primary-500">
            AI Investment Report
          </p>
          <h2 className="font-display mt-1 text-3xl font-black text-gray-900 dark:text-white">{company}</h2>
          {ticker && (
            <span className="mt-2 inline-block rounded-full bg-primary-100 px-3 py-1 font-mono text-sm font-bold text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
              {ticker}
            </span>
          )}
        </div>
        <div className="flex gap-2">
          {ticker && (
            <button onClick={handleAddWatchlist} className="btn-secondary text-sm">
              <Star className="h-4 w-4" /> Watchlist
            </button>
          )}
          <button onClick={handleDownload} className="btn-primary text-sm">
            <Download className="h-4 w-4" /> Download PDF
          </button>
        </div>
      </div>

      {/* Recommendation + Charts row */}
      {report.investmentRecommendation && (
        <RecommendationGauge
          rating={report.investmentRecommendation.rating}
          targetPrice={report.investmentRecommendation.targetPrice}
          reasoning={report.investmentRecommendation.reasoning}
        />
      )}

      {stockData && (
        <div className="grid gap-6 lg:grid-cols-2">
          <FinancialRadarChart stockData={stockData} />
          <PriceRangeBar stockData={stockData} />
        </div>
      )}

      {/* Overview sections */}
      <div className="grid gap-6 md:grid-cols-2">
        <SectionCard icon={Building2} title="Company Overview" accent="primary">
          <p className="font-body text-base leading-7">{report.companyOverview}</p>
        </SectionCard>
        <SectionCard icon={Lightbulb} title="Business Model" accent="green">
          <p className="font-body text-base leading-7">{report.businessModel}</p>
        </SectionCard>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <SectionCard icon={TrendingUp} title="Financial Summary">
          {report.financialSummary}
        </SectionCard>
        <SectionCard icon={TrendingUp} title="Revenue Growth" accent="green">
          {report.revenueGrowth}
        </SectionCard>
        <SectionCard icon={Target} title="Profitability" accent="amber">
          {report.profitability}
        </SectionCard>
      </div>

      {/* Competitors */}
      {report.competitors?.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="card"
        >
          <h3 className="font-display mb-4 text-lg font-bold">Key Competitors</h3>
          <div className="flex flex-wrap gap-3">
            {report.competitors.map((c, i) => (
              <motion.span
                key={c}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="cursor-default rounded-xl border border-gray-200 bg-gradient-to-r from-gray-50 to-white px-4 py-2 font-display text-sm font-semibold shadow-sm dark:border-gray-700 dark:from-gray-800 dark:to-gray-900"
              >
                {c}
              </motion.span>
            ))}
          </div>
        </motion.div>
      )}

      {/* SWOT */}
      <div>
        <h3 className="font-display mb-4 text-xl font-bold text-gray-900 dark:text-white">SWOT Analysis</h3>
        <SwotChart swotAnalysis={report.swotAnalysis} />
      </div>

      {/* Risks */}
      {report.riskFactors?.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="card">
          <div className="mb-4 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            <h3 className="font-display text-lg font-bold">Risk Factors</h3>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {report.riskFactors.map((risk, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 4 }}
                className="flex items-start gap-3 rounded-xl border border-red-100 bg-red-50/50 p-4 dark:border-red-900/30 dark:bg-red-900/10"
              >
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                  {i + 1}
                </span>
                <p className="text-sm text-gray-700 dark:text-gray-300">{risk}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* News timeline */}
      {report.recentNews?.length > 0 && (
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="card">
          <div className="mb-6 flex items-center gap-2">
            <Newspaper className="h-5 w-5 text-primary-500" />
            <h3 className="font-display text-lg font-bold">Recent News</h3>
          </div>
          <div className="relative space-y-0 pl-6">
            <div className="absolute bottom-0 left-[7px] top-0 w-0.5 bg-gradient-to-b from-primary-500 to-transparent" />
            {report.recentNews.map((news, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative pb-6 last:pb-0"
              >
                <div className="absolute -left-6 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-primary-500 shadow dark:border-gray-900" />
                <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-4 transition hover:shadow-sm dark:border-gray-800 dark:bg-gray-800/30">
                  <p className="font-display font-semibold text-gray-900 dark:text-white">{news.title}</p>
                  <p className="mt-2 font-body text-sm text-gray-600 dark:text-gray-400">{news.summary}</p>
                  {news.date && (
                    <p className="mt-2 font-mono text-xs text-primary-500">{news.date}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Conclusion */}
      <SectionCard icon={Target} title="Conclusion" accent="primary">
        <p className="font-body text-base italic leading-8 text-gray-700 dark:text-gray-300">
          {report.conclusion}
        </p>
      </SectionCard>
    </div>
  );
};

export default ResearchReport;

import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, Brain, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import SearchBar from '../research/SearchBar';

const features = [
  { icon: Brain, title: 'AI Research', desc: 'Gemini-powered investment analysis' },
  { icon: BarChart3, title: 'Live Charts', desc: 'Real-time stock data & charts' },
  { icon: Shield, title: 'Secure', desc: 'JWT auth with encrypted passwords' },
  { icon: Zap, title: 'Fast Insights', desc: 'Comprehensive reports in seconds' },
];

const HeroSection = () => (
  <section className="relative overflow-hidden pt-32 pb-20">
    <div className="absolute inset-0 -z-10">
      <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-r from-primary-400/20 to-indigo-400/20 blur-3xl" />
    </div>

    <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <span className="mb-4 inline-block rounded-full bg-primary-100 px-4 py-1.5 text-sm font-medium text-primary-700 dark:bg-primary-900/30 dark:text-primary-400">
          AI-Powered Investment Research
        </span>
        <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl dark:text-white">
          Research Companies with{' '}
          <span className="gradient-text">Intelligent AI</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
          Generate comprehensive investment reports, track stocks, manage your watchlist, and make informed decisions — all in one platform.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mx-auto mt-10 max-w-xl"
      >
        <SearchBar placeholder="Try searching Apple, AAPL, Tesla..." />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 flex flex-wrap items-center justify-center gap-4"
      >
        <Link to="/signup" className="btn-primary">
          Start Free <ArrowRight className="h-4 w-4" />
        </Link>
        <Link to="/login" className="btn-secondary">
          Sign In
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {features.map(({ icon: Icon, title, desc }, i) => (
          <motion.div
            key={title}
            whileHover={{ y: -4 }}
            className="card text-left transition-shadow hover:shadow-lg"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 dark:bg-primary-900/30">
              <Icon className="h-5 w-5 text-primary-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white">{title}</h3>
            <p className="mt-1 text-sm text-gray-500">{desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default HeroSection;

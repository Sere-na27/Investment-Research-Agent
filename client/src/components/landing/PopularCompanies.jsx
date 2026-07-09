import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { POPULAR_COMPANIES } from '../../utils/helpers';

const PopularCompanies = () => {
  const navigate = useNavigate();

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="mb-8 text-center text-2xl font-bold text-gray-900 dark:text-white">
          Popular Companies
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {POPULAR_COMPANIES.map((company, i) => (
            <motion.button
              key={company.ticker}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.02 }}
              onClick={() =>
                navigate('/research', { state: { query: company.name, ticker: company.ticker } })
              }
              className="card text-left transition hover:border-primary-300 hover:shadow-md dark:hover:border-primary-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">{company.ticker}</p>
                  <p className="text-sm text-gray-500">{company.name}</p>
                </div>
                <span className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                  {company.sector}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularCompanies;

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { stockService } from '../../services';
import { useDebounce } from '../../hooks/useDebounce';
import LoadingSpinner from '../ui/LoadingSpinner';

const SearchBar = ({ placeholder, onSelect, className = '' }) => {
  const [query, setQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { t } = useLanguage();
  const debouncedQuery = useDebounce(query, 300);
  const searchPlaceholder = placeholder || t('research.searchPlaceholder');

  const { data: results = [], isFetching } = useQuery({
    queryKey: ['stock-search', debouncedQuery],
    queryFn: () => stockService.search(debouncedQuery).then((r) => r.data.data),
    enabled: debouncedQuery.length >= 2,
    staleTime: 30000,
  });

  const goToResearch = (item) => {
    const payload = { query: item.description || item, ticker: item.symbol || '' };
    if (!isAuthenticated) {
      navigate('/signup', { state: payload });
      return;
    }
    if (onSelect) {
      onSelect(item);
    } else {
      navigate('/research', { state: payload });
    }
  };

  const handleSelect = (item) => {
    setQuery('');
    setShowResults(false);
    goToResearch(item);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setShowResults(false);
      goToResearch({ description: query, symbol: '' });
    }
  };

  return (
    <div className={`relative ${className}`}>
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowResults(true);
            }}
            onFocus={() => setShowResults(true)}
            onBlur={() => setTimeout(() => setShowResults(false), 200)}
            placeholder={searchPlaceholder}
            className="input-field pl-12 pr-12"
          />
          {isFetching && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              <LoadingSpinner size="sm" />
            </div>
          )}
        </div>
      </form>

      {showResults && results.length > 0 && (
        <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-900">
          {results.map((item) => (
            <button
              key={item.symbol}
              onClick={() => handleSelect(item)}
              className="flex w-full items-center justify-between px-4 py-3 text-left transition hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{item.description}</p>
                <p className="text-xs text-gray-500">{item.type}</p>
              </div>
              <span className="rounded-md bg-primary-50 px-2 py-1 text-xs font-semibold text-primary-700 dark:bg-primary-900/30 dark:text-primary-400">
                {item.symbol}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;

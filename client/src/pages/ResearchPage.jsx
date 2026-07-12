import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Brain, Search } from 'lucide-react';
import { toast } from 'sonner';
import PageTransition from '../components/ui/PageTransition';
import SearchBar from '../components/research/SearchBar';
import ResearchReport from '../components/research/ResearchReport';
import StockInfo from '../components/stock/StockInfo';
import StockChart from '../components/stock/StockChart';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import EmptyState from '../components/ui/EmptyState';
import { useLanguage } from '../context/LanguageContext';
import { researchService, stockService } from '../services';

const ResearchPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [researchData, setResearchData] = useState(null);
  const [loadingStep, setLoadingStep] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const searchTriggered = useRef(false);

  const loadingSteps = [
    t('research.step1'),
    t('research.step2'),
    t('research.step3'),
    t('research.step4'),
  ];

  const researchMutation = useMutation({
    mutationFn: (data) => researchService.create(data).then((r) => r.data.data),
    retry: false,
    onMutate: () => {
      setIsGenerating(true);
      setResearchData(null);
      if (id) navigate('/research', { replace: true });
    },
    onSuccess: (data) => {
      setResearchData(data);
      setIsGenerating(false);
      searchTriggered.current = false;
      navigate(`/research/${data._id}`, { replace: true });
      toast.success(t('research.success'));
    },
    onError: (err) => {
      setIsGenerating(false);
      searchTriggered.current = false;
      if (err.code === 'ECONNABORTED') {
        toast.error(t('research.timeout'));
      } else if (err.response?.status === 429) {
        toast.error(t('research.rateLimit'));
      } else {
        toast.error(err.response?.data?.message || t('research.failed'));
      }
    },
  });

  const { data: savedReport, isLoading: loadingSaved } = useQuery({
    queryKey: ['research', id],
    queryFn: () => researchService.getById(id).then((r) => r.data.data),
    enabled: !!id && !isGenerating,
    retry: 1,
  });

  useEffect(() => {
    if (savedReport && !isGenerating) {
      setResearchData(savedReport);
    }
  }, [savedReport, isGenerating]);

  useEffect(() => {
    if (location.state?.query && !searchTriggered.current && !isGenerating) {
      searchTriggered.current = true;
      researchMutation.mutate({
        query: location.state.query,
        ticker: location.state.ticker,
      });
      window.history.replaceState({}, '');
    }
  }, [location.state]);

  useEffect(() => {
    if (!isGenerating) {
      setLoadingStep(0);
      return;
    }
    const interval = setInterval(() => {
      setLoadingStep((s) => (s < loadingSteps.length - 1 ? s + 1 : s));
    }, 6000);
    return () => clearInterval(interval);
  }, [isGenerating, loadingSteps.length]);

  const { data: stockQuote } = useQuery({
    queryKey: ['quote', researchData?.ticker],
    queryFn: () => stockService.getQuote(researchData.ticker).then((r) => r.data.data),
    enabled: !!researchData?.ticker,
  });

  const handleSearch = ({ description, symbol }) => {
  console.log("Search Data:", {
    description,
    symbol,
  });

  if (isGenerating) return;

  searchTriggered.current = true;

  researchMutation.mutate({
    query: description,
    ticker: symbol,
  });
};
  const isFetchingSaved = loadingSaved && !researchData && !!id;
  const isLoading = isGenerating || isFetchingSaved;

  return (
    <PageTransition>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">{t('research.title')}</h1>
        <p className="text-sm text-gray-500">{t('research.subtitle')}</p>
      </div>

      <SearchBar onSelect={handleSearch} className="mb-8" />

      {isLoading && (
        <div className="flex flex-col items-center justify-center py-20">
          <LoadingSpinner size="lg" />
          <p className="mt-4 flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            <Brain className="h-4 w-4 animate-pulse text-primary-600" />
            {isGenerating ? loadingSteps[loadingStep] : t('research.loadingSaved')}
          </p>
          {isGenerating && (
            <p className="mt-2 text-xs text-gray-500">{t('research.eta')}</p>
          )}
        </div>
      )}
s
      {!isLoading && !researchData && (
        <EmptyState
          icon={Search}
          title={t('research.emptyTitle')}
          description={t('research.emptyDesc')}
        />
      )}

      {researchData && !isLoading && (
        <div className="space-y-8">
        {(stockQuote || researchData.stockData) && (
  <StockInfo data={stockQuote || researchData.stockData} />
)}
          {researchData.ticker && <StockChart symbol={researchData.ticker} />}
          <ResearchReport
            report={researchData.report}
            company={researchData.company}
            ticker={researchData.ticker}
            stockData={stockQuote || researchData.stockData}
          />
        </div>
      )}
    </PageTransition>
  );
};

export default ResearchPage;

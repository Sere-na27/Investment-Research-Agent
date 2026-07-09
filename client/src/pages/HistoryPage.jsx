import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Clock, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import PageTransition from '../components/ui/PageTransition';
import EmptyState from '../components/ui/EmptyState';
import { TableSkeleton } from '../components/ui/Skeleton';
import ErrorState from '../components/ui/ErrorState';
import { historyService } from '../services';

const HistoryPage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: history = [], isLoading, error, refetch } = useQuery({
    queryKey: ['history'],
    queryFn: () => historyService.getAll().then((r) => r.data.data),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => historyService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['history'] });
      queryClient.invalidateQueries({ queryKey: ['most-searched'] });
      toast.success('History item deleted');
    },
  });

  const clearMutation = useMutation({
    mutationFn: () => historyService.clear(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['history'] });
      queryClient.invalidateQueries({ queryKey: ['most-searched'] });
      toast.success('History cleared');
    },
  });

  return (
    <PageTransition>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Search History</h1>
          <p className="text-sm text-gray-500">Your recent company searches</p>
        </div>
        {history.length > 0 && (
          <button onClick={() => clearMutation.mutate()} className="btn-secondary text-sm text-red-600">
            Clear All
          </button>
        )}
      </div>

      {isLoading ? (
        <TableSkeleton />
      ) : error ? (
        <ErrorState message="Failed to load history" onRetry={refetch} />
      ) : history.length === 0 ? (
        <EmptyState
          icon={Clock}
          title="No search history"
          description="Your company searches will appear here."
        />
      ) : (
        <div className="space-y-2">
          {history.map((item) => (
            <div
              key={item._id}
              className="card flex items-center justify-between transition hover:shadow-sm"
            >
              <button
                onClick={() => navigate('/research', { state: { query: item.query, ticker: item.ticker } })}
                className="flex-1 text-left"
              >
                <p className="font-medium text-gray-900 dark:text-white">{item.query}</p>
                <p className="text-xs text-gray-500">
                  {item.ticker && `${item.ticker} · `}
                  {new Date(item.searchedAt).toLocaleString()}
                </p>
              </button>
              <button
                onClick={() => deleteMutation.mutate(item._id)}
                className="rounded-lg p-2 text-red-500 transition hover:bg-red-50 dark:hover:bg-red-900/20"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </PageTransition>
  );
};

export default HistoryPage;

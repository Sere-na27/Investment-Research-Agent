import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Star, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import PageTransition from '../components/ui/PageTransition';
import EmptyState from '../components/ui/EmptyState';
import { TableSkeleton } from '../components/ui/Skeleton';
import ErrorState from '../components/ui/ErrorState';
import { watchlistService } from '../services';

const WatchlistPage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: watchlist = [], isLoading, error, refetch } = useQuery({
    queryKey: ['watchlist'],
    queryFn: () => watchlistService.getAll().then((r) => r.data.data),
  });

  const removeMutation = useMutation({
    mutationFn: (id) => watchlistService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['watchlist'] });
      toast.success('Removed from watchlist');
    },
  });

  const favoriteMutation = useMutation({
    mutationFn: (id) => watchlistService.toggleFavorite(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['watchlist'] }),
  });

  return (
    <PageTransition>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Watchlist</h1>
        <p className="text-sm text-gray-500">Track your favorite companies</p>
      </div>

      {isLoading ? (
        <TableSkeleton />
      ) : error ? (
        <ErrorState message="Failed to load watchlist" onRetry={refetch} />
      ) : watchlist.length === 0 ? (
        <EmptyState
          icon={Star}
          title="No companies in watchlist"
          description="Add companies to your watchlist from research reports."
        />
      ) : (
        <div className="space-y-3">
          {watchlist.map((item) => (
            <div
              key={item._id}
              className="card flex items-center justify-between transition hover:shadow-md"
            >
              <button
                onClick={() => navigate('/research', { state: { query: item.companyName, ticker: item.ticker } })}
                className="flex-1 text-left"
              >
                <p className="font-semibold text-gray-900 dark:text-white">{item.companyName}</p>
                <p className="text-sm text-gray-500">{item.ticker}</p>
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => favoriteMutation.mutate(item._id)}
                  className={`rounded-lg p-2 transition hover:bg-gray-100 dark:hover:bg-gray-800 ${
                    item.isFavorite ? 'text-yellow-500' : 'text-gray-400'
                  }`}
                >
                  <Star className={`h-5 w-5 ${item.isFavorite ? 'fill-current' : ''}`} />
                </button>
                <button
                  onClick={() => removeMutation.mutate(item._id)}
                  className="rounded-lg p-2 text-red-500 transition hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </PageTransition>
  );
};

export default WatchlistPage;

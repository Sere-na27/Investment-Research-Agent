import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Bookmark, Download, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import PageTransition from '../components/ui/PageTransition';
import EmptyState from '../components/ui/EmptyState';
import { TableSkeleton } from '../components/ui/Skeleton';
import ErrorState from '../components/ui/ErrorState';
import { reportService } from '../services';
import { downloadReportPDF, getRatingColor } from '../utils/helpers';

const ReportsPage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: reports = [], isLoading, error, refetch } = useQuery({
    queryKey: ['reports'],
    queryFn: () => reportService.getAll().then((r) => r.data.data),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => reportService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports'] });
      toast.success('Report deleted');
    },
  });

  return (
    <PageTransition>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Saved Reports</h1>
        <p className="text-sm text-gray-500">Your saved investment research reports</p>
      </div>

      {isLoading ? (
        <TableSkeleton />
      ) : error ? (
        <ErrorState message="Failed to load reports" onRetry={refetch} />
      ) : reports.length === 0 ? (
        <EmptyState
          icon={Bookmark}
          title="No saved reports"
          description="Research reports are automatically saved when you generate them."
        />
      ) : (
        <div className="space-y-3">
          {reports.map((report) => (
            <div key={report._id} className="card flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={() => navigate(`/research/${report._id}`)}
                className="flex-1 text-left"
              >
                <p className="font-semibold text-gray-900 dark:text-white">{report.company}</p>
                <p className="text-sm text-gray-500">
                  {report.ticker} · {new Date(report.createdAt).toLocaleDateString()}
                </p>
              </button>
              <div className="flex items-center gap-2">
                {report.report?.investmentRecommendation?.rating && (
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${getRatingColor(report.report.investmentRecommendation.rating)}`}>
                    {report.report.investmentRecommendation.rating}
                  </span>
                )}
                <button
                  onClick={() => {
                    downloadReportPDF(report.report, report.company, report.ticker);
                    toast.success('PDF downloaded');
                  }}
                  className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <Download className="h-5 w-5" />
                </button>
                <button
                  onClick={() => deleteMutation.mutate(report._id)}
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

export default ReportsPage;

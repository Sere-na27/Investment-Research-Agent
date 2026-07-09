import { AlertCircle } from 'lucide-react';

const ErrorState = ({ message = 'Something went wrong', onRetry }) => (
  <div className="flex flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-900 dark:bg-red-900/20">
    <AlertCircle className="mb-3 h-10 w-10 text-red-500" />
    <p className="mb-4 text-sm text-red-700 dark:text-red-400">{message}</p>
    {onRetry && (
      <button onClick={onRetry} className="btn-secondary text-sm">
        Try Again
      </button>
    )}
  </div>
);

export default ErrorState;

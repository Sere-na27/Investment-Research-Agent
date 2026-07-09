import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import PageTransition from '../components/ui/PageTransition';

const ForgotPasswordPage = () => (
  <PageTransition className="w-full max-w-md">
    <div className="card text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/30">
        <Mail className="h-7 w-7 text-primary-600" />
      </div>
      <h1 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">Forgot Password</h1>
      <p className="mb-6 text-sm text-gray-500">
        Password reset functionality is coming soon. This UI is ready for backend integration with email services like Nodemailer or SendGrid.
      </p>
      <Link to="/login" className="btn-primary inline-flex">
        Back to Login
      </Link>
    </div>
  </PageTransition>
);

export default ForgotPasswordPage;

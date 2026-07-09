import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';

const AuthLayout = () => (
  <div className="min-h-screen bg-gradient-to-br from-gray-50 via-primary-50/30 to-indigo-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
    <Navbar />
    <div className="flex min-h-screen items-center justify-center px-4 pt-16">
      <Outlet />
    </div>
  </div>
);

export default AuthLayout;

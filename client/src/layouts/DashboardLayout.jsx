import { Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';

const DashboardLayout = () => (
  <div className="flex min-h-screen bg-gray-50 dark:bg-gray-950">
    <Sidebar />
    <main className="flex-1 overflow-auto">
      <div className="mx-auto max-w-7xl p-4 pt-16 lg:p-8 lg:pt-8">
        <Outlet />
      </div>
    </main>
  </div>
);

export default DashboardLayout;

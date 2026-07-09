import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Bookmark,
  Clock,
  Home,
  LogOut,
  Menu,
  Search,
  Settings,
  Star,
  TrendingUp,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/dashboard', labelKey: 'nav.dashboard', icon: Home },
    { to: '/research', labelKey: 'nav.research', icon: Search },
    { to: '/watchlist', labelKey: 'nav.watchlist', icon: Star },
    { to: '/reports', labelKey: 'nav.reports', icon: Bookmark },
    { to: '/history', labelKey: 'nav.history', icon: Clock },
    { to: '/profile', labelKey: 'nav.profile', icon: Settings },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const NavContent = () => (
    <>
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-indigo-500">
          <TrendingUp className="h-5 w-5 text-white" />
        </div>
        <div>
          <Link to="/dashboard" className="text-lg font-bold text-gray-900 dark:text-white">
            {t('common.appName')}
          </Link>
          <p className="text-xs text-gray-500">{t('common.appTagline')}</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map(({ to, labelKey, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400'
                  : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800'
              }`
            }
          >
            <Icon className="h-5 w-5" />
            {t(labelKey)}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto border-t border-gray-200 pt-4 dark:border-gray-800">
        <div className="mb-3 px-2">
          <p className="truncate text-sm font-medium text-gray-900 dark:text-white">{user?.name}</p>
          <p className="truncate text-xs text-gray-500">{user?.email}</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
        >
          <LogOut className="h-5 w-5" />
          {t('nav.logout')}
        </button>
      </div>
    </>
  );

  return (
    <>
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-4 z-40 rounded-lg bg-white p-2 shadow-md lg:hidden dark:bg-gray-900"
      >
        <Menu className="h-5 w-5" />
      </button>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <aside className="relative flex h-full w-72 flex-col bg-white p-6 dark:bg-gray-900">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute right-4 top-4 rounded-lg p-1 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <X className="h-5 w-5" />
            </button>
            <NavContent />
          </aside>
        </div>
      )}

      <aside className="hidden w-64 flex-shrink-0 flex-col border-r border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 lg:flex">
        <NavContent />
      </aside>
    </>
  );
};

export default Sidebar;

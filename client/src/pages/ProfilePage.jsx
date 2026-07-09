import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { Bell, Moon, Sun, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import PageTransition from '../components/ui/PageTransition';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { userService } from '../services';

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email'),
});

const LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Español' },
  { value: 'fr', label: 'Français' },
  { value: 'de', label: 'Deutsch' },
];

const ProfilePage = () => {
  const { user, updateUser, updatePreferences } = useAuth();
  const { t, language } = useLanguage();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user?.name || '', email: user?.email || '' },
  });

  const onSubmit = async (data) => {
    try {
      const { data: res } = await userService.updateProfile(data);
      updateUser(res.user);
      toast.success(t('profile.profileUpdated'));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    }
  };

  const handleThemeChange = async (theme) => {
    try {
      await updatePreferences({ theme });
      toast.success(t('profile.themeChanged', { theme: t(`profile.${theme}`) }));
    } catch {
      toast.error('Failed to update theme');
    }
  };

  const handleNotifications = async () => {
    try {
      await updatePreferences({ notifications: !user.preferences.notifications });
      toast.success('Notification preference updated');
    } catch {
      toast.error('Failed to update notifications');
    }
  };

  const handleLanguageChange = async (e) => {
    const newLang = e.target.value;
    try {
      await updatePreferences({ language: newLang });
      toast.success(t('profile.languageChanged'));
    } catch {
      toast.error('Failed to update language');
    }
  };

  return (
    <PageTransition>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">{t('profile.title')}</h1>
        <p className="text-sm text-gray-500">{t('profile.subtitle')}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card">
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/30">
              <User className="h-8 w-8 text-primary-600" />
            </div>
            <div>
              <p className="text-lg font-semibold">{user?.name}</p>
              <p className="text-sm text-gray-500">{user?.email}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium">{t('profile.name')}</label>
              <input {...register('name')} className="input-field" />
              {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">{t('profile.email')}</label>
              <input {...register('email')} type="email" className="input-field" />
              {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
            </div>
            <button type="submit" disabled={isSubmitting} className="btn-primary">
              {isSubmitting ? <LoadingSpinner size="sm" /> : t('profile.save')}
            </button>
          </form>
        </div>

        <div className="card">
          <h3 className="mb-6 text-lg font-semibold">{t('profile.preferences')}</h3>

          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border border-gray-200 p-4 dark:border-gray-700">
              <div className="flex items-center gap-3">
                {user?.preferences?.theme === 'dark' ? (
                  <Moon className="h-5 w-5 text-primary-600" />
                ) : (
                  <Sun className="h-5 w-5 text-primary-600" />
                )}
                <div>
                  <p className="font-medium">{t('profile.theme')}</p>
                  <p className="text-xs text-gray-500">{t('profile.themeDesc')}</p>
                </div>
              </div>
              <div className="flex rounded-lg border border-gray-200 p-0.5 dark:border-gray-700">
                <button
                  onClick={() => handleThemeChange('light')}
                  className={`rounded-md px-3 py-1 text-xs font-medium ${
                    user?.preferences?.theme === 'light' ? 'bg-primary-600 text-white' : ''
                  }`}
                >
                  {t('profile.light')}
                </button>
                <button
                  onClick={() => handleThemeChange('dark')}
                  className={`rounded-md px-3 py-1 text-xs font-medium ${
                    user?.preferences?.theme === 'dark' ? 'bg-primary-600 text-white' : ''
                  }`}
                >
                  {t('profile.dark')}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-gray-200 p-4 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-primary-600" />
                <div>
                  <p className="font-medium">{t('profile.notifications')}</p>
                  <p className="text-xs text-gray-500">{t('profile.notificationsDesc')}</p>
                </div>
              </div>
              <button
                onClick={handleNotifications}
                className={`relative h-6 w-11 rounded-full transition ${
                  user?.preferences?.notifications ? 'bg-primary-600' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition ${
                    user?.preferences?.notifications ? 'left-5' : 'left-0.5'
                  }`}
                />
              </button>
            </div>

            <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
              <p className="font-medium">{t('profile.language')}</p>
              <select
                value={language}
                onChange={handleLanguageChange}
                className="input-field mt-2"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.value} value={lang.value}>
                    {lang.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default ProfilePage;

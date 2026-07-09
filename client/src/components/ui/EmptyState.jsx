const EmptyState = ({ icon: Icon, title, description, action }) => (
  <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 p-12 text-center dark:border-gray-700">
    {Icon && <Icon className="mb-4 h-12 w-12 text-gray-400" />}
    <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
    <p className="mb-6 max-w-sm text-sm text-gray-500 dark:text-gray-400">{description}</p>
    {action}
  </div>
);

export default EmptyState;

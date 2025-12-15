interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumbs?: Array<{
    name: string;
    href?: string;
  }>;
}

export default function PageHeader({ title, description, breadcrumbs }: PageHeaderProps) {
  return (
    <div className="bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {breadcrumbs && (
          <nav className="mb-6">
            <ol className="flex items-center space-x-2 text-sm">
              {breadcrumbs.map((crumb, index) => (
                <li key={crumb.name} className="flex items-center">
                  {index > 0 && (
                    <span className="text-zinc-400 dark:text-zinc-600 mx-2">/</span>
                  )}
                  {crumb.href ? (
                    <a
                      href={crumb.href}
                      className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors duration-200"
                    >
                      {crumb.name}
                    </a>
                  ) : (
                    <span className="text-zinc-900 dark:text-zinc-100 font-medium">
                      {crumb.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        
        <div className="text-center">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
            {title}
          </h1>
          {description && (
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
import { useEffect, type ReactNode } from 'react';

interface PageProps {
  path: string;
  children: ReactNode;
}

/**
 * Minimal client-side router: swaps the rendered page based on
 * `path`, scrolls to top, and syncs the browser URL via history.
 * Routes: '/', '/about', '/projects', '/projects/:id', '/skills', '/contact'
 */
export default function Page({ path, children }: PageProps) {
  useEffect(() => {
    if (window.location.pathname !== path) {
      window.history.pushState(null, '', path);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [path]);

  return <main className="pt-16">{children}</main>;
}

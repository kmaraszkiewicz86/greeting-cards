type PageLoader = () => Promise<{ mount(container: HTMLElement): void }>;

const pages = new Map<string, PageLoader>([
  ['/christmas', () => import('./pages/christmas/christmas')],
]);

/**
 * Finds the page loader for a URL path, allowing a trailing slash.
 * @param pathname The path from the browser URL.
 * @returns The matching page loader, or undefined for unknown paths.
 */
export function getPageLoader(pathname: string) {
  const route = pathname.replace(/\/+$/u, '');
  return pages.get(route);
}

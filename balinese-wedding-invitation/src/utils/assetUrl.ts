/** Resolves a file inside `public/` against Vite's configured `BASE_URL` (works on root and subpath hosts like GitHub Pages). */
export function publicAssetUrl(path: string): string {
  const cleanPath = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${cleanPath}`;
}

/**
 * Добавляет basePath к путям статики (нужно для GitHub Pages в подпапке).
 */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function asset(path: string): string {
  if (!path || path.startsWith("http")) return path;
  return `${BASE}${path}`;
}

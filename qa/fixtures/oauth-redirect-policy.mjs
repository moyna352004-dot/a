export function isAllowedCallback(input, allowedCallbacks, safeNextPaths = new Set(['/dashboard', '/settings'])) {
  let url;
  try { url = new URL(input); } catch { return false; }
  if (url.protocol !== 'https:' || url.username || url.password || url.hash) return false;
  const callback = `${url.origin}${url.pathname}`;
  if (!allowedCallbacks.has(callback)) return false;
  const next = url.searchParams.get('next');
  if (next && (!next.startsWith('/') || next.startsWith('//') || !safeNextPaths.has(next))) return false;
  return true;
}

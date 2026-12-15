export function progressPercent(completed, total) {
  if (!Number.isFinite(completed) || !Number.isFinite(total) || completed < 0 || total < 0) {
    throw new RangeError('Progress counts must be finite, non-negative numbers.');
  }
  if (total === 0) return 0;
  return Math.min(100, Math.round((completed / total) * 100));
}

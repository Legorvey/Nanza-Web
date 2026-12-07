export function supportsPageTransition() {
  return typeof document !== 'undefined' && typeof document.startViewTransition === 'function';
}

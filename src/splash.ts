export const SPLASH_KEY = 'pubbel-splash-seen'

export function splashAlreadySeen() {
  if (new URLSearchParams(window.location.search).has('intro')) return false
  try { return sessionStorage.getItem(SPLASH_KEY) === '1' } catch { return false }
}

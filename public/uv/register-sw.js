/**
 * Ultraviolet Service Worker Registration
 * This script registers the UV service worker that handles proxy requests.
 * Include this in your HTML before using the proxy.
 */

(async function registerUVServiceWorker() {
  if (!navigator.serviceWorker) {
    console.warn('[UV] Service workers are not supported in this browser.');
    return;
  }

  try {
    const registration = await navigator.serviceWorker.register('/uv/uv.sw.js', {
      scope: '/uv/service/',
    });
    console.log('[UV] Service worker registered:', registration.scope);
  } catch (err) {
    console.error('[UV] Service worker registration failed:', err);
  }
})();

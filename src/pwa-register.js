// Registers the service worker (see scripts/pwa-plugin.mjs) in the published builds only.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(error => console.warn('Offline mode is unavailable:', error));
    });
}

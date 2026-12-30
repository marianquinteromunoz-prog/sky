import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

// PWA con actualización automática: al publicar una versión nueva, Sky la
// detecta sola, el service worker nuevo reemplaza la caché vieja y la app
// se recarga UNA vez. Sin borrar el icono, sin recargar a mano y sin tocar
// datos ni cuenta (solo se reemplazan archivos en caché).
// Solo en la versión publicada (build), nunca en desarrollo.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  // Si ya había un service worker controlando, un cambio de controlador
  // significa "llegó versión nueva": recargar una sola vez para usarla.
  // En la primera instalación no se recarga (no hay nada viejo que dejar).
  const hadController = Boolean(navigator.serviceWorker.controller);
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloading) return;
    reloading = true;
    window.location.reload();
  });

  window.addEventListener('load', () => {
    navigator.serviceWorker
      // updateViaCache 'none': el navegador siempre pregunta al servidor
      // si sw.js cambió, nunca usa una copia guardada.
      .register('/sw.js', { updateViaCache: 'none' })
      .then((registration) => {
        const activateWaiting = () => {
          if (registration.waiting && navigator.serviceWorker.controller) {
            registration.waiting.postMessage({ type: 'SKIP_WAITING' });
          }
        };
        activateWaiting();
        registration.addEventListener('updatefound', () => {
          const installing = registration.installing;
          if (!installing) return;
          installing.addEventListener('statechange', () => {
            if (installing.state === 'installed') activateWaiting();
          });
        });
        // Buscar versión nueva al abrir, al volver a la app y cada minuto
        // mientras esté abierta, sin que la usuaria haga nada.
        const checkForUpdate = () => registration.update().catch(() => {});
        checkForUpdate();
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') checkForUpdate();
        });
        window.addEventListener('focus', checkForUpdate);
        setInterval(checkForUpdate, 60 * 1000);
      })
      .catch(() => {});
  });
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => { 
      navigator.serviceWorker 
      .register('/sw.js')
    .then((registration) => {
      console.log('StreamList service worker registered:', registration.scope);
    })
    .catch((error) => {
      console.error('Service worker registration faailed:', error); 
    }0;
  });
}

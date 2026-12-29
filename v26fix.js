// v26fix.js — Fix installed-app sideways / stuck Rotate screen
// Load LAST: after v19pwa, v25upgrade
(function(){
  console.log('[v26] Fixing installed-app orientation');
  function isStandalone(){
    return window.matchMedia('(display-mode: standalone)').matches
        || window.matchMedia('(display-mode: fullscreen)').matches
        || window.navigator.standalone === true;
  }
  async function forceLandscape(){
    try { if (!document.fullscreenElement) await document.documentElement.requestFullscreen().catch(()=>{}); } catch(e){}
    try { if (screen.orientation && screen.orientation.lock) await screen.orientation.lock('landscape').catch(()=>{}); } catch(e){}
    const rot = document.getElementById('rotate');
    if (rot) rot.style.display = 'none';
    window.dispatchEvent(new Event('resize'));
    setTimeout(()=>window.dispatchEvent(new Event('resize')), 300);
    setTimeout(()=>window.dispatchEvent(new Event('resize')), 800);
  }
  if (isStandalone()) {
    window.addEventListener('load', () => {
      setTimeout(forceLandscape, 200);
      setTimeout(forceLandscape, 800);
    });
    ['pointerdown','touchstart','click'].forEach(ev => {
      document.addEventListener(ev, forceLandscape, { once: false });
    });
    if (screen.orientation) {
      screen.orientation.addEventListener('change', () => {
        setTimeout(forceLandscape, 200);
      });
    }
    setInterval(() => {
      const rot = document.getElementById('rotate');
      if (rot && isStandalone()) rot.style.display = 'none';
    }, 500);
  }
  window.addEventListener('orientationchange', () => {
    setTimeout(() => {
      if (window.innerWidth > window.innerHeight) {
        const rot = document.getElementById('rotate');
        if (rot) rot.style.display = 'none';
        window.dispatchEvent(new Event('resize'));
      }
    }, 300);
  });
})();

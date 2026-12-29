// v19pwa.js — FIXED: Tap to Play must work, don't block clicks
(function(){
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(()=>{});
    });
  }
  async function goLandscape(){
    try { if (!document.fullscreenElement) await document.documentElement.requestFullscreen().catch(()=>{}); } catch(e){}
    try { if (screen.orientation && screen.orientation.lock) await screen.orientation.lock('landscape').catch(()=>{}); } catch(e){}
    const rot = document.getElementById('rotate');
    if (rot && window.innerWidth > window.innerHeight) rot.style.display = 'none';
  }
  document.addEventListener('pointerdown', () => { goLandscape(); });
  document.addEventListener('touchstart', () => { goLandscape(); }, {passive:true});
  window.addEventListener('load', () => {
    if (window.innerHeight > window.innerWidth && window.matchMedia('(pointer:coarse)').matches) {
      const splash = document.getElementById('splash');
      if (splash && !document.getElementById('tapLandscapeBtn')) {
        const b = document.createElement('button');
        b.id = 'tapLandscapeBtn';
        b.textContent = 'Tap to Play in Landscape →';
        b.style.cssText = 'background:#ff6a00;color:#fff;border:0;padding:14px 28px;border-radius:999px;font-weight:900;font-size:15px;margin-top:8px';
        b.onclick = (e) => {
          e.stopPropagation();
          goLandscape();
          setTimeout(() => {
            const enter = document.getElementById('tapPlay');
            if (enter && enter.style.display !== 'none') enter.click();
          }, 400);
        };
        splash.appendChild(b);
      }
    }
  });
  let deferredPrompt = null;
  const installBtn = document.createElement('button');
  installBtn.textContent = '📲 Install Game';
  installBtn.style.cssText = 'position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:9999;background:#ff6a00;color:#fff;border:0;padding:12px 22px;border-radius:999px;font-weight:900;font-size:14px;box-shadow:0 8px 24px rgba(0,0,0,.5);display:none';
  document.body.appendChild(installBtn);
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.style.display = 'block';
  });
  installBtn.onclick = async () => {
    if (!deferredPrompt) {
      alert('To Install:\n\nAndroid Chrome: Tap ⋮ (top right) → Add to Home screen\n\niPhone Safari: Tap Share → Add to Home Screen');
      return;
    }
    deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') installBtn.style.display = 'none';
    deferredPrompt = null;
  };
  window.addEventListener('appinstalled', () => { installBtn.style.display = 'none'; });
  if (window.matchMedia('(display-mode: standalone)').matches || window.matchMedia('(display-mode: fullscreen)').matches) {
    installBtn.style.display = 'none';
  }
})();
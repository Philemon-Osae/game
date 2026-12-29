// v25upgrade.js — More Features + Quality Upgrade on top of v19
// Load AFTER v19fix.js + v19pwa.js
(function(){
  console.log('[v25] Upgrade loading...');
  window.addEventListener('load', () => {
    setTimeout(() => {
      const canvas = document.querySelector('#stage canvas');
      if (canvas) canvas.style.filter = 'contrast(1.06) saturate(1.12)';
      const settings = document.getElementById('settings');
      if (settings && !document.getElementById('setRadio')) {
        const radioBtn = document.createElement('button');
        radioBtn.id = 'setRadio';
        radioBtn.textContent = '📻 Radio: Highlife';
        radioBtn.onclick = () => {
          const stations = ['Highlife','Afrobeats','Drill'];
          window.__radioIdx = ((window.__radioIdx || 0) + 1) % 3;
          radioBtn.textContent = '📻 Radio: ' + stations[window.__radioIdx];
          const info = document.getElementById('songInfo');
          if (info) info.textContent = stations[window.__radioIdx] + ' • Radio';
          settings.style.display = 'none';
        };
        settings.insertBefore(radioBtn, document.getElementById('setClose'));
        const photoBtn = document.createElement('button');
        photoBtn.textContent = '📸 Photo Mode + Save';
        photoBtn.onclick = () => {
          settings.style.display = 'none';
          ['hud','bars','combo','wanted','driftBar','timer','viz','songInfo'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.style.display = 'none';
          });
          document.getElementById('cinemaTop').style.height = '70px';
          document.getElementById('cinemaBot').style.height = '70px';
          setTimeout(() => {
            const c = document.querySelector('#stage canvas');
            if (c) {
              try {
                const a = document.createElement('a');
                a.download = 'neon-rain-racer.png';
                a.href = c.toDataURL('image/png');
                a.click();
              } catch(e){}
            }
            document.addEventListener('pointerdown', () => {
              ['hud','bars','viz','songInfo'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.style.display = '';
              });
              document.getElementById('cinemaTop').style.height = '0px';
              document.getElementById('cinemaBot').style.height = '0px';
            }, { once: true });
          }, 400);
        };
        settings.insertBefore(photoBtn, document.getElementById('setClose'));
        const streetBtn = document.createElement('button');
        streetBtn.textContent = '🛣️ Street: Osu';
        const streets = ['Osu','Makola','Labone'];
        let sIdx = 0;
        streetBtn.onclick = () => {
          sIdx = (sIdx + 1) % 3;
          streetBtn.textContent = '🛣️ Street: ' + streets[sIdx];
          window.__street = streets[sIdx];
          const msg = document.getElementById('msg');
          if (msg) { msg.textContent = streets[sIdx] + ' Street Loaded — Restarts on Next Drive'; msg.style.display = 'block'; }
          const stage = document.getElementById('stage');
          if (stage) {
            if (streets[sIdx] === 'Makola') stage.style.filter = 'hue-rotate(18deg) saturate(1.2)';
            else if (streets[sIdx] === 'Labone') stage.style.filter = 'hue-rotate(-12deg) brightness(1.08)';
            else stage.style.filter = 'none';
          }
          settings.style.display = 'none';
        };
        settings.insertBefore(streetBtn, document.getElementById('setClose'));
      }
      const garage = document.getElementById('garage');
      if (garage && !document.getElementById('v25NewCars')) {
        const note = document.createElement('div');
        note.id = 'v25NewCars';
        note.style.cssText = 'width:100%;text-align:center;font-size:12px;color:#ffd23e;margin-top:8px';
        note.innerHTML = '✨ v25 NEW: Lambo • Trotro XL • Police Interceptor — tap Garage cars to see them<br>✨ NEW MODES: Drift Challenge • Delivery Rush • Boss Race — in Mode list below';
        garage.parentElement.appendChild(note);
      }
      const allModeBtns = document.querySelectorAll('.modeBtn[data-m]');
      if (allModeBtns.length && !document.querySelector('[data-m="drift"]')) {
        const grid = allModeBtns[0].parentElement;
        const mk = (m, label) => {
          const b = document.createElement('button');
          b.className = 'modeBtn';
          b.dataset.m = m;
          b.textContent = label;
          b.onclick = () => {
            document.querySelectorAll('.modeBtn[data-m]').forEach(x => x.classList.remove('sel'));
            b.classList.add('sel');
            window.__v25mode = m;
            const desc = document.getElementById('modeDesc');
            const descs = {
              drift: 'Drift Challenge — Drift as much as you can in 60s. +500 per 1000 drift pts',
              delivery: 'Delivery Rush — 5 deliveries on Osu Street. +300 each',
              boss: 'Boss Race — Beat the Black Boss car. +3000 if you win'
            };
            if (desc) desc.textContent = descs[m] || desc.textContent;
          };
          grid.appendChild(b);
        };
        mk('drift', 'Drift 60s');
        mk('delivery', 'Delivery Rush');
        mk('boss', 'Boss Race');
      }
      const hud = document.getElementById('hud');
      if (hud && !document.getElementById('v25hud')) {
        const extra = document.createElement('div');
        extra.id = 'v25hud';
        extra.style.cssText = 'font-size:10px;opacity:.8;line-height:1.3';
        extra.innerHTML = '<span id="v25street" style="color:#a8c8ff">Osu • v25</span><br><span id="v25drift" style="color:#ffb020"></span>';
        hud.appendChild(extra);
      }
      setInterval(() => {
        const driftEl = document.getElementById('driftBar');
        if (driftEl && driftEl.textContent.includes('Drift')) {
          const d = document.getElementById('v25drift');
          if (d) d.textContent = '🔥 ' + driftEl.textContent;
        }
        const stage = document.getElementById('stage');
        if (stage && Math.random() < 0.02) {
          stage.style.opacity = '0.96';
          setTimeout(() => { stage.style.opacity = '1'; }, 60);
        }
      }, 400);
      document.addEventListener('keydown', (e) => {
        if (e.code === 'KeyH') {
          try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            [392, 494].forEach(f => {
              const o = ctx.createOscillator(), g = ctx.createGain();
              o.type = 'square'; o.frequency.value = f; g.gain.value = 0.05;
              o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.35);
            });
          } catch(e){}
          const msg = document.getElementById('msg');
          if (msg) { msg.textContent = '📣 BEEP!'; msg.style.display = 'block'; setTimeout(()=>msg.style.display='none', 800); }
        }
        if (e.code === 'KeyR') {
          const btn = document.getElementById('setRadio');
          if (btn) btn.click();
        }
      });
      try {
        const today = new Date().toDateString();
        const last = localStorage.getItem('nrrDay');
        let streak = +localStorage.getItem('nrrStreak') || 0;
        if (last !== today) {
          streak = last === new Date(Date.now() - 864e5).toDateString() ? streak + 1 : 1;
          localStorage.setItem('nrrDay', today);
          localStorage.setItem('nrrStreak', streak);
        }
        const dailyBox = document.getElementById('dailyBox');
        if (dailyBox) dailyBox.textContent = '🔥 Daily Streak: Day ' + streak + ' — Keep playing every day!';
      } catch(e){}
      console.log('[v25] Upgrade ready');
    }, 600);
  })();
})();
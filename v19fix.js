// v19fix.js — patches v19 in place, once. Fixes 6 bugs + phone speed.
(function(){
  if (sessionStorage.getItem('v19patched') === '1') {
    sessionStorage.removeItem('v19patched');
    return;
  }
  if (!document.querySelector('title') || !document.querySelector('title').textContent.includes('v19')) return;

  fetch(window.location.href, { cache: 'no-store' })
    .then(r => r.text())
    .then(html => {
      let s = html;
      let fixes = [];
      if (s.includes('me.rotation.y=heading+Math.PI')) {
        s = s.split('me.rotation.y=heading+Math.PI').join('me.rotation.y=heading');
        fixes.push('player facing');
      }
      if (s.includes('cp.rotation.y=heading+Math.PI')) {
        s = s.split('cp.rotation.y=heading+Math.PI').join('cp.rotation.y=heading');
        fixes.push('police facing');
      }
      if (s.includes("if(show)paused=true;else if")) {
        s = s.replace("if(show)paused=true;else if", "if(show){/* overlay only, don't freeze game */}else if");
        fixes.push('rotate freeze');
      }
      if (s.includes('reflector.material.opacity=.38')) {
        s = s.replace('reflector.material.opacity=.38', 'reflector.material.opacity=.18');
        fixes.push('mirror opacity .38 -> .18');
      }
      if (s.includes('opacity:.14,blending:T.AdditiveBlending')) {
        s = s.replace('opacity:.14,blending:T.AdditiveBlending', 'opacity:.07,blending:T.AdditiveBlending');
        fixes.push('wet sheen');
      }
      if (s.includes('textureWidth:1024,textureHeight:1024')) {
        s = s.replace('textureWidth:1024,textureHeight:1024', 'textureWidth:512,textureHeight:512');
        fixes.push('mirror 1024 -> 512');
      }
      if (s.includes('o.position.set(px,0,pz-(u.d-dist))')) {
        s = s.split('o.position.set(px,0,pz-(u.d-dist))').join('o.position.set(px,0,pz+(u.d-dist))');
        fixes.push('rivals ahead/behind');
      }
      if (s.includes('const paint=new T.MeshPhysicalMaterial')) {
        s = s.replace('const paint=new T.MeshPhysicalMaterial', 'const paint=new T.MeshPhysicalMaterial;paint.userData={isPaint:true}');
        fixes.push('paint tag');
      }
      if (s.includes('if(ch.material&&ch.material.isMeshPhysicalMaterial)ch.material.color.setHex(c);')) {
        s = s.replace(
          'if(ch.material&&ch.material.isMeshPhysicalMaterial)ch.material.color.setHex(c);',
          'if(ch.material&&ch.material.userData&&ch.material.userData.isPaint)ch.material.color.setHex(c);'
        );
        fixes.push('paint only body');
      }
      if (s.includes('rg.attributes.position.needsUpdate=true;')) {
        s = s.replace(
          'rg.attributes.position.needsUpdate=true;',
          'rg.attributes.position.needsUpdate=true; rain.position.set(px,0,pz); rain.position.z = pz;'
        );
        fixes.push('rain follows player');
      }
      if (s.includes('if(pz>420)pz=-420;if(pz<-420)pz=420;')) {
        s = s.replace(
          'if(pz>420)pz=-420;if(pz<-420)pz=420;',
          'if(pz>420){pz=-420;cam.position.set(px,3.2,pz+7.2);} if(pz<-420){pz=420;cam.position.set(px,3.2,pz+7.2);} window.__looped=true;'
        );
        fixes.push('camera snap on loop');
      }
      if (s.includes('ren.setPixelRatio(Math.min(devicePixelRatio,1.6))')) {
        s = s.replace(
          'ren.setPixelRatio(Math.min(devicePixelRatio,1.6))',
          'ren.setPixelRatio(Math.min(devicePixelRatio, isTouch?1.25:1.6))'
        );
        fixes.push('pixelRatio phone cap');
      }
      if (s.includes('new T.UnrealBloomPass(new T.Vector2(1024,1024),1.35')) {
        s = s.replace(
          'new T.UnrealBloomPass(new T.Vector2(1024,1024),1.35',
          'new T.UnrealBloomPass(new T.Vector2(512,512),1.15'
        );
        fixes.push('bloom cheaper');
      }
      if (fixes.length === 0) return;
      console.log('[v19fix] Applied:', fixes.join(', '));
      sessionStorage.setItem('v19patched', '1');
      document.open();
      document.write(s);
      document.close();
    })
    .catch(e => console.warn('[v19fix] patch failed, running original', e));
})();
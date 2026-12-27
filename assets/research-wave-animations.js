(() => {
  'use strict';
  const assetBase = new URL('.', document.currentScript.src);
  const files = name => new URL(name, assetBase).href;
  const motions = [
    { key:'lump', short:'Lump soliton', title:'Localized lump soliton', detail:'A rational localized wave propagates in two spatial dimensions while preserving its profile. Independent, mathematically verified solution of the same reduced Boussinesq equation; not a reproduction of Figure 5.', credit:'Independent tau-function example' },
    { key:'breather', short:'Breather', title:'Periodic breather wave', detail:'Oscillatory wave structures travel through the (x, y)-plane, revealing spatially periodic localization. Recomputed from Eq. (21) of the 2021 preprint.', credit:'Eq. (21) · Fig. 3' },
    { key:'cross-stripe', short:'Soliton interaction', title:'Cross-stripe soliton interaction', detail:'Two propagating line solitons intersect, showing the evolution of their nonlinear interaction. Recomputed from Eq. (18) of the 2021 preprint.', credit:'Eq. (18) · Fig. 2' }
  ];
  const mount = () => {
    if(document.getElementById('research-wave-animations')) return;
    const hero = document.querySelector('.hero');
    const grid = hero && hero.querySelector('.hero-grid');
    if(!grid) return;
    const original = grid.querySelector('.hero-figure');
    const style = document.createElement('style');
    style.textContent = `
      .wave-motion-card { min-width:0; align-self:center; border:1px solid #d7e3e7; background:#fff; border-radius:9px; overflow:hidden; box-shadow:0 12px 34px rgba(16,42,61,.08); color:#102b43; }
      .wave-motion-card * {box-sizing:border-box}
      .wave-motion-head {padding:15px 17px 11px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;}
      .wave-motion-head h2 {font:700 14px/1.25 Arial,sans-serif;letter-spacing:.015em;margin:0;}
      .wave-motion-note {font:11px/1.4 Arial,sans-serif;color:#47717e;}
      .wave-motion-card video {display:block;width:100%;height:auto;aspect-ratio:16/9;background:#0b1d2b;object-fit:contain;}
      .wave-motion-tabs {display:flex;flex-wrap:wrap;gap:6px;padding:12px 15px 0;}
      .wave-motion-tabs button {appearance:none;border:1px solid #ccdce1;background:#f4f8f8;color:#173d4c;border-radius:4px;padding:8px 10px;cursor:pointer;font:600 11px/1.25 Arial,sans-serif;flex:1 1 auto;white-space:normal;}
      .wave-motion-tabs button[aria-pressed="true"] {background:#173d4c;border-color:#173d4c;color:#fff;}
      .wave-motion-tabs button:focus-visible,.wave-motion-card a:focus-visible {outline:2px solid #238c8a;outline-offset:3px;}
      .wave-motion-info {padding:15px 17px 18px}
      .wave-motion-info h3 {font:700 15px/1.25 Arial,sans-serif;margin:0 0 7px;color:#102b43}
      .wave-motion-info p {font:13px/1.55 Arial,sans-serif;margin:0 0 11px;color:#435c69}
      .wave-motion-cites {font:11px/1.55 Arial,sans-serif;color:#48616c;}
      .wave-motion-cites a {color:#076e72;text-decoration:underline;}
      .wave-motion-archive {padding:28px 0 40px;}
      .wave-motion-archive h2 {margin:0 0 16px;font-size:24px;}
      .wave-motion-archive .hero-figure {max-width:760px;margin:0 auto;}
      @media(max-width:760px){.wave-motion-card {width:100%;}.wave-motion-info{padding:12px 14px 16px;}}
    `;
    document.head.append(style);
    const card = document.createElement('article');
    card.id = 'research-wave-animations'; card.className = 'wave-motion-card';
    card.setAttribute('aria-label','Animated research visualizations');
    card.innerHTML = `
      <div class="wave-motion-head"><h2>Research in motion</h2><span class="wave-motion-note">3D surface + density view</span></div>
      <video muted loop controls playsinline preload="metadata" aria-label="Mathematical wave dynamics animation"></video>
      <div class="wave-motion-tabs" role="group" aria-label="Choose a wave animation"></div>
      <div class="wave-motion-info"><h3></h3><p class="wave-motion-detail"></p>
      <div class="wave-motion-cites"><em>Nonlinear Dynamics</em> (2022) · <a href="https://doi.org/10.1007/s11071-021-07077-9" target="_blank" rel="noopener noreferrer">Published paper</a> · <a href="https://doi.org/10.21203/rs.3.rs-666725/v1" target="_blank" rel="noopener noreferrer">Author preprint</a></div></div>
    `;
    if(original) {
      original.replaceWith(card);
      const archive = document.createElement('section');
      archive.className = 'wave-motion-archive';
      const container = document.createElement('div'); container.className = 'container';
      const heading = document.createElement('h2'); heading.textContent = 'Selected research figures';
      container.append(heading,original); archive.append(container); hero.after(archive);
    } else grid.append(card);
    const video=card.querySelector('video');video.muted=true;video.defaultMuted=true;
    const tabs=card.querySelector('.wave-motion-tabs');
    const title=card.querySelector('h3');
    const detail=card.querySelector('.wave-motion-detail');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const buttons=[];
    function choose(index, userInitiated) {
      const m=motions[index];
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
      video.pause();
      video.src=files(m.key+'-wave.mp4');
      video.poster=files(m.key+'-wave-poster.jpg');
      video.setAttribute('aria-label',m.title);
      title.textContent=m.title;
      detail.textContent=m.detail;
      video.load();
      if (userInitiated || !reduced) video.play().catch(()=>{});
    }
    motions.forEach((m,i)=>{
      const b=document.createElement('button');
      b.type='button';b.textContent=m.short;b.setAttribute('aria-pressed','false');
      b.addEventListener('click',()=>choose(i,true));
      buttons.push(b);tabs.append(b);
    });
    choose(0,false);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});
  else mount();
})();

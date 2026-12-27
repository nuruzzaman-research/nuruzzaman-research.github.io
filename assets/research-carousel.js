/* Research gallery for Md. Nuruzzaman. Original figures from the CC BY 4.0
   author preprint, DOI 10.21203/rs.3.rs-666725/v1; version of record linked below.
   No external libraries. Install by adding one deferred script tag to index.html. */
(function () {
  "use strict";
  const src = document.currentScript && document.currentScript.src;
  const figure = document.querySelector(".hero-figure");
  if (!src || !figure || figure.dataset.researchCarousel === "true") return;
  const slides = [
    {n:5, name:"Localized lump soliton", equation:"Eq. (25) · t = −5, 0, 5", detail:"A localized peak propagates across the plane. The surface and density views show its position changing over time.", alt:"Figure 5: three 3D surface plots and corresponding density views of a lump soliton at three times."},
    {n:3, name:"Periodic breather wave", equation:"Eq. (21) · t = −5, 0, 5", detail:"An oscillatory wave, periodic in x, travels in the y direction. Paired 3D and density plots show its evolution.", alt:"Figure 3: x-periodic breather wave at three times, shown as 3D surfaces and density plots."},
    {n:10, name:"Interactions between two breathers", equation:"Eq. (40) · t = 0", detail:"Two periodic breathers are compared in parallel and crossing configurations, revealing distinct spatial interaction patterns.", alt:"Figure 10: three configurations of interacting periodic breathers, each shown as a 3D surface and density plot."},
    {n:9, name:"Stripe solitons and a periodic breather", equation:"Eq. (40) · t = 0", detail:"Two stripe solitons interact with a periodic breather; the three configurations illustrate how orientation shapes the wave field.", alt:"Figure 9: three 3D and corresponding density plots of interactions between two stripe solitons and a periodic breather."},
    {n:12, name:"Lump and two-stripe soliton interaction", equation:"Eq. (43) · t = −40, −20, 0, 20, 40", detail:"Five snapshots track a localized lump through two stripe solitons, combining surface geometry with density visualizations.", alt:"Figure 12: five time snapshots of one lump interacting with two stripe solitons, with surface and density plots."}
  ];
  slides.forEach(s=>s.url=new URL("research-figure-"+String(s.n).padStart(2,"0")+".jpg",src).href);
  const paperTitle="Novel localized waves and their interaction solutions for a dimensionally reduced (2+1)-dimensional Boussinesq equation from N-soliton solutions";
  const journalDOI="https://doi.org/10.1007/s11071-021-07077-9";
  const preprintDOI="https://doi.org/10.21203/rs.3.rs-666725/v1";
  const original=figure.innerHTML;
  const style=document.createElement("style");
  style.textContent=`
    .research-carousel{min-width:0;background:#fff!important;display:flex;flex-direction:column;border-color:#d3e0e2!important;border-radius:3px;overflow:hidden}
    .research-carousel .rc-top{display:flex;justify-content:space-between;align-items:center;padding:13px 16px;background:#f2f7f7;border-bottom:1px solid #dbe5e6;gap:8px;color:#234e60;font-weight:700;font-size:11px;letter-spacing:.065em}
    .research-carousel .rc-stage{position:relative;display:grid;place-items:center;width:100%;aspect-ratio:1.44;background:#fff;border:0;padding:12px;cursor:zoom-in;overflow:hidden}
    .research-carousel .rc-stage img{display:block;width:100%;height:100%;max-height:none;object-fit:contain}
    .research-carousel .rc-stage:focus-visible{outline:3px solid #16777b;outline-offset:-4px}
    .research-carousel .rc-enlarge{position:absolute;right:10px;bottom:10px;display:inline-flex;gap:5px;align-items:center;padding:5px 9px;background:#fff;border:1px solid #d4e1e2;border-radius:3px;font-size:11px;color:#174a55;box-shadow:0 1px 5px #1234}
    .research-carousel .rc-caption{display:block!important;padding:14px 16px!important;border-top:1px solid #dbe5e6}
    .research-carousel .rc-heading{font-family:Georgia,'Times New Roman',serif;font-size:clamp(18px,2.1vw,23px);font-weight:500;line-height:1.2;letter-spacing:normal;margin:0 0 5px;color:#132b3b}
    .research-carousel .rc-equation{font-size:11px;color:#217177;font-weight:650;margin:0 0 7px;line-height:1.35}
    .research-carousel .rc-detail{font-size:13px;line-height:1.45;color:#425968;min-height:3.1em;margin:0}
    .research-carousel .rc-controls{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;padding:0 16px 12px}
    .research-carousel .rc-btn{font:600 12px/1.2 system-ui,sans-serif;display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:36px;padding:7px 10px;color:#1c4654;background:white;border:1px solid #cbdcde;border-radius:3px;white-space:nowrap}
    .research-carousel .rc-btn:hover{background:#eff6f6}
    .research-carousel .rc-btn:focus-visible,.research-carousel .rc-dot:focus-visible{outline:2px solid #16777b;outline-offset:2px}
    .research-carousel .rc-next{justify-self:end}
    .research-carousel .rc-dots{display:flex;gap:6px;justify-content:center;align-items:center;padding:0 10px 13px}
    .research-carousel .rc-dot{border:0;background:transparent;padding:5px;display:grid;place-items:center;cursor:pointer;min-width:20px;min-height:20px}
    .research-carousel .rc-dot::after{content:"";width:7px;height:7px;border:1px solid #648c92;border-radius:50%;background:white}
    .research-carousel .rc-dot[aria-current=true]::after{background:#16777b;border-color:#16777b}
    .research-carousel .rc-pub{padding:13px 16px 15px;background:#f2f7f7;border-top:1px solid #dbe5e6}
    .research-carousel .rc-journal{font-size:11.5px;color:#24616b;font-weight:700;margin-bottom:4px;line-height:1.35}
    .research-carousel .rc-paper{font-size:12.5px;line-height:1.35;font-weight:650;color:#173b4b;margin-bottom:7px}
    .research-carousel .rc-citation{font-size:10.5px;line-height:1.45;color:#536675;margin-bottom:8px}
    .research-carousel .rc-citation a{color:#176970;overflow-wrap:anywhere;text-decoration:underline;text-underline-offset:2px}
    .research-carousel .rc-link{display:inline-flex;gap:6px;align-items:center;border:1px solid #b2cecf;padding:6px 9px;font-size:12px;font-weight:650;color:#135b61;border-radius:3px;background:white;text-decoration:none}
    .research-carousel .rc-attribution{font-size:10px;line-height:1.4;color:#536675;margin-top:9px}
    .research-carousel .rc-attribution a{text-decoration:underline;text-underline-offset:2px;color:#176970}
    dialog.rc-dialog{margin:auto;border:1px solid #cbdcde;border-radius:6px;padding:14px;width:min(96vw,1200px);max-width:96vw;max-height:96dvh;overflow:auto;background:white;color:#132b3b;box-shadow:0 15px 70px #0004}
    dialog.rc-dialog::backdrop{background:#102b43dd}
    .rc-dialog .rc-modal-head{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-bottom:11px;font:600 14px/1.35 system-ui,sans-serif}
    .rc-dialog img{display:block;width:100%;height:auto;max-height:76dvh;object-fit:contain}
    .rc-dialog .rc-close{padding:8px 12px;background:#f3f7f7;color:#132b3b;border:1px solid #bdcecf;border-radius:4px;font:600 13px system-ui,sans-serif;cursor:pointer}
    .rc-dialog .rc-full-link{display:inline-block;margin-top:10px;color:#14676c;font:13px system-ui,sans-serif;text-decoration:underline}
    @media(max-width:420px){.research-carousel .rc-top{font-size:10px;padding:11px 12px}.research-carousel .rc-caption,.research-carousel .rc-pub{padding:12px!important}.research-carousel .rc-controls{padding:0 12px 10px}.research-carousel .rc-btn{font-size:11px;padding:7px 8px}}
  `;
  document.head.appendChild(style);
  figure.dataset.researchCarousel="true";
  figure.classList.add("research-carousel");
  figure.setAttribute("aria-label","Selected research figure gallery");
  figure.innerHTML=`
    <div class="rc-top"><span>SELECTED RESEARCH FIGURES</span><span class="rc-count" aria-live="off"></span></div>
    <button type="button" class="rc-stage" aria-label="Enlarge current research figure">
      <img alt="" decoding="async"><span class="rc-enlarge" aria-hidden="true">⤢ Enlarge</span>
    </button>
    <figcaption class="rc-caption">
      <h2 class="rc-heading"></h2>
      <p class="rc-equation"></p>
      <p class="rc-detail"></p>
    </figcaption>
    <div class="rc-controls">
      <button type="button" class="rc-btn rc-prev" aria-label="Previous figure">← Previous</button>
      <button type="button" class="rc-btn rc-toggle" aria-label="Pause slideshow">Ⅱ Pause</button>
      <button type="button" class="rc-btn rc-next" aria-label="Next figure">Next →</button>
    </div>
    <div class="rc-dots" role="group" aria-label="Select research figure"></div>
    <div class="rc-pub">
      <p class="rc-journal">Nonlinear Dynamics · 2022 · Vol. 107(3), 2717–2743</p>
      <p class="rc-paper"></p>
      <p class="rc-citation">D. Kumar, M. Nuruzzaman, G. C. Paul &amp; A. Hoque<br>DOI: <a class="rc-doi" target="_blank" rel="noopener noreferrer">10.1007/s11071-021-07077-9</a></p>
      <a class="rc-link" target="_blank" rel="noopener noreferrer">View published article ↗</a>
      <p class="rc-attribution">Images reproduced unchanged from the <a class="rc-source" target="_blank" rel="noopener noreferrer">author preprint (2021)</a> by Kumar et al., under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>. Figure and equation numbering follows the preprint.</p>
    </div>
  `;
  const find=q=>figure.querySelector(q);
  const count=find(".rc-count"),img=find(".rc-stage img"),heading=find(".rc-heading"),eq=find(".rc-equation"),detail=find(".rc-detail"),toggle=find(".rc-toggle"),stage=find(".rc-stage");
  find(".rc-paper").textContent=paperTitle;
  find(".rc-doi").href=journalDOI;find(".rc-link").href=journalDOI;find(".rc-source").href=preprintDOI;
  const buttons=slides.map((slide,i)=>{
    const b=document.createElement("button");
    b.type="button";b.className="rc-dot";b.setAttribute("aria-label","Show Figure "+slide.n+": "+slide.name);
    b.addEventListener("click",()=>{pause();show(i);});
    find(".rc-dots").appendChild(b);return b;
  });
  const dialog=document.createElement("dialog");dialog.className="rc-dialog";
  dialog.setAttribute("aria-label","Enlarged research figure");
  dialog.innerHTML='<div class="rc-modal-head"><span></span><button type="button" class="rc-close">Close ×</button></div><img alt=""><a class="rc-full-link" target="_blank" rel="noopener noreferrer">Open original-resolution image ↗</a>';
  document.body.appendChild(dialog);
  dialog.querySelector(".rc-close").addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});
  let index=0,timer=null,hover=false,focused=false,failed=false;
  const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
  let playing=!motion.matches;
  function syncButton(){
    toggle.textContent=playing?"Ⅱ Pause":"▶ Play";
    toggle.setAttribute("aria-label",playing?"Pause slideshow":"Play slideshow");
    count.setAttribute("aria-live",playing?"off":"polite");
  }
  function schedule(){
    clearTimeout(timer);
    if(!failed&&playing&&!hover&&!focused&&!document.hidden)
      timer=setTimeout(()=>{show(index+1);schedule();},7000);
  }
  function pause(){playing=false;syncButton();schedule();}
  function show(i){
    index=(i+slides.length)%slides.length;
    const s=slides[index];
    count.textContent=(index+1)+" / "+slides.length+" · FIG. "+s.n;
    img.alt=s.alt;img.src=s.url;
    heading.textContent=s.name;eq.textContent="Figure "+s.n+" · "+s.equation;detail.textContent=s.detail;
    stage.setAttribute("aria-label","Enlarge Figure "+s.n+": "+s.name);
    buttons.forEach((b,j)=>b.setAttribute("aria-current",j===index?"true":"false"));
    const next=new Image();next.src=slides[(index+1)%slides.length].url;
  }
  find(".rc-prev").addEventListener("click",()=>{pause();show(index-1);});
  find(".rc-next").addEventListener("click",()=>{pause();show(index+1);});
  toggle.addEventListener("click",()=>{playing=!playing;syncButton();schedule();});
  stage.addEventListener("click",()=>{
    pause();const s=slides[index];
    if(typeof dialog.showModal!=="function"){window.open(s.url,"_blank","noopener");return;}
    dialog.querySelector(".rc-modal-head span").textContent="Figure "+s.n+" — "+s.name;
    const big=dialog.querySelector("img");big.src=s.url;big.alt=s.alt;
    dialog.querySelector("a").href=s.url;dialog.showModal();
  });
  figure.addEventListener("mouseenter",()=>{hover=true;schedule();});
  figure.addEventListener("mouseleave",()=>{hover=false;schedule();});
  figure.addEventListener("focusin",()=>{focused=true;schedule();});
  figure.addEventListener("focusout",e=>{if(!figure.contains(e.relatedTarget)){focused=false;schedule();}});
  figure.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();pause();show(index+(e.key==="ArrowRight"?1:-1));}});
  document.addEventListener("visibilitychange",schedule);
  if(motion.addEventListener)motion.addEventListener("change",e=>{if(e.matches)pause();});
  img.addEventListener("error",()=>{
    failed=true;playing=false;clearTimeout(timer);figure.innerHTML=original;figure.classList.remove("research-carousel");figure.removeAttribute("data-research-carousel");
  },{once:true});
  show(0);syncButton();schedule();
}());

let previews={};
const previewsReady=(()=>{
 const tpl=document.getElementById('product-previews');
 if(tpl){try{previews=JSON.parse(tpl.content.textContent);return Promise.resolve()}catch{}}
 return fetch('/product-previews.json?v='+(document.documentElement.dataset.pv||'')).then(r=>r.ok?r.json():{}).then(d=>{if(d&&typeof d==='object')previews=d}).catch(()=>{});
})();
function conceptPhoto(code,label){
 const src=previews[code+'.jpg']||'/selection/'+code+'.jpg';
 return '<picture><source srcset="/selection/webp/'+code+'.webp" type="image/webp"><img class="concept" data-full="/selection/'+code+'.jpg" src="'+src+'" alt="'+label+'" width="640" height="800" loading="lazy" decoding="async"></picture>';
}
function track(event,params){
 try{
  if(typeof window.gtag==='function')window.gtag('event',event,params||{});
  if(Array.isArray(window.dataLayer))window.dataLayer.push({event,...(params||{})});
 }catch{}
}
(function(){
const T=window.T||{};
const picked = new Set();
const initial = new URL(location.href);
const inquiryCode = initial.searchParams.get('style');
const validCodes = Array.isArray(T.allCodes) ? T.allCodes : T.featured;
if(Array.isArray(validCodes) && validCodes.includes(inquiryCode)){
  picked.add(inquiryCode);
  initial.searchParams.delete('style');
  history.replaceState(null,'',initial.href);
}
const C=T.cats||{},TG=T.tags||{},TSN=T.ts||{};
const grid=document.getElementById('grid'),moreBtn=document.getElementById('more'),cnt=document.getElementById('cnt'),srch=document.getElementById('srch');
let P=[],cat='all',q='',shown=0;const STEP=10;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function hasCode(code){return P.some(row=>row[0]===code||(Array.isArray(row[6])&&row[6].some(s=>s[1]===code)))}
function card([code,img,k,t,z,b,sw]){
 const name=TSN[code]||C[k[0]]||code;
 const tags=t.map(x=>TG[x]).filter(Boolean).slice(0,2);
 const photo=conceptPhoto(code,esc(name));
 const href=T.root+'styles/'+code.toLowerCase()+'/';
 const image=T.featured.includes(code)?'<a class="ph" href="'+href+'" aria-label="'+esc(T.details+' '+code)+'">'+photo+'<span><svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24" style="vertical-align:-.125em;display:inline-block" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M5 5h14v14"/></svg></span></a>':'<div class="ph">'+photo+'</div>';
 const dots=Array.isArray(sw)&&sw.length>1?'<div class="swatches" role="group" aria-label="'+({es:'Colores',fr:'Coloris',pt:'Cores',ar:'الألوان','zh-Hans':'颜色','zh-Hant':'顏色'}[document.documentElement.lang]||'Colors')+'">'+sw.map(([hex,vc],i)=>'<button type="button" class="sw" data-code="'+esc(vc)+'" style="background:'+esc(hex)+'" aria-pressed="'+(i===0)+'" aria-label="'+esc(TSN[vc]||vc)+'" title="'+esc(TSN[vc]||vc)+'"></button>').join('')+'</div>':'';
 return '<article class="item">'+image+dots+'<div class="tx"><div class="row"><bdi>'+esc(code)+'</bdi><bdi>'+esc(z||'')+'</bdi></div><h3>'+esc(name)+'</h3>'+(tags.length?'<p>'+tags.map(esc).join(' · ')+'</p>':'')+'<button type="button" class="add" data-code="'+esc(code)+'" aria-pressed="'+picked.has(code)+'">'+esc(picked.has(code)?T.added:T.add)+'</button></div></article>';
}
function list(){const Q=q.trim().toLocaleLowerCase();return P.filter(([code,img,cats,tags,z,b,sw])=>(cat==='all'||cats.includes(cat))&&(!Q||[code,TSN[code],...cats.map(i=>C[i]),...tags.map(i=>TG[i]),...(Array.isArray(sw)?sw.flatMap(([,vc])=>[vc,TSN[vc]||""]):[])].join(' ').toLocaleLowerCase().includes(Q)))}
function draw(reset){const L=list();if(reset){shown=0;grid.innerHTML=''}
 const next=L.slice(shown,shown+STEP);grid.insertAdjacentHTML('beforeend',next.map(card).join(''));shown+=next.length;
 cnt.textContent=!L.length?T.empty:(T.count||'{n}').replace('{n}',L.length);moreBtn.parentElement.hidden=shown>=L.length}
function setCat(c){cat=c;document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.c===c));if(P.length)draw(true)}
moreBtn.addEventListener('click',()=>draw(false));
document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>setCat(b.dataset.c)));
document.querySelectorAll('a[data-c]').forEach(a=>a.addEventListener('click',()=>setCat(a.dataset.c)));
const filterFromUrl = new URL(location.href).searchParams.get('collection');
if (filterFromUrl && [...document.querySelectorAll('.filters button')].some(el=>el.dataset.c===filterFromUrl)) setCat(filterFromUrl);
let st;srch.addEventListener('input',()=>{clearTimeout(st);st=setTimeout(()=>{q=srch.value;draw(true)},150)});
// The embedded catalogue is versioned with the translated product names.
async function catalogue(){
 try{
   const rows=JSON.parse(document.getElementById('catalog-backup').content.textContent);
   if(Array.isArray(rows)&&rows.length)return rows;
 }catch{}
 const abort=new AbortController(), deadline=setTimeout(()=>abort.abort(),5000);
 try{
   const response=await fetch('/products.json?v='+(document.documentElement.dataset.pv||''),{signal:abort.signal});
   if(!response.ok)throw Error('Catalogue unavailable');
   return await response.json();
 }finally{clearTimeout(deadline)}
}
(function load(n){
 Promise.all([catalogue(),previewsReady]).then(([d])=>{if(!Array.isArray(d))throw new Error('Invalid catalogue');P=d.filter(p=>Array.isArray(p)&&typeof p[0]==='string'&&typeof p[1]==='string'&&/^[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*$/.test(p[1])&&Array.isArray(p[2])&&Array.isArray(p[3]));picked.forEach(code=>{if(!hasCode(code))picked.delete(code)});draw(true);drawPicked()}).catch(()=>{if(n<3)setTimeout(()=>load(n+1),800*(n+1));else cnt.textContent=''})})(0);
const box=document.getElementById('picked'),cta=document.getElementById('top-cta'),ctaTxt=cta.firstChild.textContent.trim();
function drawPicked(){
  try { sessionStorage.setItem('tuosen-styles',JSON.stringify([...picked])); } catch {}
  const locale = document.documentElement.lang.toLowerCase().split('-')[0];
  const greetings = {
    en:'Hello Yang, please provide a wholesale quote and estimated production lead time.',
    es:'Hola Yang, ¿podrías enviarme una cotización y confirmar el plazo de producción?',
    pt:'Olá Yang, pode informar o preço e o prazo de produção?',
    fr:'Bonjour Yang, pouvez-vous nous transmettre un devis et un délai de production ?',
    zh:document.documentElement.lang==='zh-Hant'?'Yang 您好，請提供以下款式的批量報價及預計交期。':'Yang 您好，请提供以下款式的批量报价和预计交期。',
    ar:'مرحبًا يانغ، هل يمكنك تقديم عرض سعر وتحديد مدة الإنتاج؟'
  };
  const message = [greetings[locale] || greetings.en, [...picked].join(', ')].filter(Boolean).join('\n');
  document.querySelectorAll('a[href^="https://wa.me/"]').forEach(a => {
    const link = new URL(a.href);
    link.searchParams.set('text', message);
    a.href = link.toString();
  });

  box.innerHTML=picked.size?'<span>'+esc(T.picked)+'</span>'+[...picked].map(c=>`<button type="button" data-code="${esc(c)}">${esc(c)} ×</button>`).join(''):'';
  cta.firstChild.textContent=picked.size?`${ctaTxt} (${picked.size})`:ctaTxt;
  document.querySelectorAll('.add').forEach(b=>{const on=picked.has(b.dataset.code);b.setAttribute('aria-pressed',on);b.textContent=on?T.added:T.add});
}
grid.addEventListener('click',e=>{
 const sw=e.target.closest('.sw');
 if(sw){
  const item=sw.closest('.item'),vc=sw.dataset.code;
  const img=item.querySelector('img.concept');
  const picSrc=item.querySelector('picture source');
  const title=TSN[vc]||vc;
  if(picSrc){picSrc.srcset='/selection/webp/'+vc+'.webp'}
  if(img){img.src=previews[vc+'.jpg']||'/selection/'+vc+'.jpg';img.dataset.full='/selection/'+vc+'.jpg';img.alt=title}
  const bdi=item.querySelector('.row bdi:first-child');if(bdi)bdi.textContent=vc;
  const h3=item.querySelector('h3');if(h3)h3.textContent=title;
  const add=item.querySelector('.add');
  if(add){add.dataset.code=vc;const on=picked.has(vc);add.setAttribute('aria-pressed',on);add.textContent=on?T.added:T.add}
  sw.parentElement.querySelectorAll('.sw').forEach(x=>x.setAttribute('aria-pressed',x===sw));
  return;
 }
 const b=e.target.closest('.add');if(!b)return;const c=b.dataset.code;picked.has(c)?picked.delete(c):picked.add(c);if(picked.has(c))track('style_select',{style_code:c});drawPicked();
});
box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;picked.delete(b.dataset.code);drawPicked()});
let remembered=[];
try { remembered=JSON.parse(sessionStorage.getItem('tuosen-styles') || '[]'); } catch {}
if(Array.isArray(remembered)) remembered.filter(c=>typeof c==='string'&&/^[a-zA-Z0-9_-]{1,32}$/.test(c)).forEach(c=>picked.add(c));
drawPicked();
addEventListener('pageshow', event => {
  if(!event.persisted)return;
  try{
    const old=JSON.parse(sessionStorage.getItem('tuosen-styles')||'[]');
    picked.clear();
    old.filter(c=>hasCode(c)).forEach(c=>picked.add(c));
    drawPicked();
  }catch{}
});
const form=document.getElementById('q'),sent=document.getElementById('sent');
const statusNode=(id,role)=>{let n=document.getElementById(id);if(!n){n=document.createElement('p');n.id=id;n.setAttribute('role',role);n.hidden=true;form.appendChild(n)}return n};
const formError=statusNode('form-error','alert'),fallback=statusNode('form-fallback','status');
const M=T.formMessages||{};
let sending=false;
function showError(key,contact=false){
  formError.textContent=M[key]||M.failed||'Unable to submit. Please try again.';
  formError.hidden=false;fallback.hidden=!contact;
}
['f-wa','f-mail'].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener('input',()=>{if(!formError.hidden&&fallback.hidden)formError.hidden=true})});
form.addEventListener('submit',async e=>{
  e.preventDefault();if(sending)return;
  sent.hidden=true;formError.hidden=true;fallback.hidden=true;
  const f=e.target;
  const v=id=>{const el=document.getElementById(id);return el?el.value.trim():''};
  const wa=v('f-wa'),mail=v('f-mail')||(wa.includes('@')?wa:'');
  if(!wa&&!mail){showError('needContact');const el=document.getElementById('f-wa');if(el)el.focus();return}
  if((wa.includes('@')&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(wa))||(!wa.includes('@')&&wa.length<3)){showError('badWa');const el=document.getElementById('f-wa');if(el)el.focus();return}
  if(!f.checkValidity()){f.reportValidity();return}
  const fl=[...document.getElementById('f-files').files];
  if(fl.length>5){showError('tooMany');return}
  if(fl.reduce((a,x)=>a+x.size,0)>10e6){showError('tooLarge');return}
  if(fl.some(x=>!/\.(jpe?g|png|pdf)$/i.test(x.name))){showError('badType');return}
  if(v('f-hp')){showError('failed',true);return}
  const submittedCodes=[...picked];
  const subj=('Inquiry from '+(v('f-co')||v('f-name')||wa)+(v('f-country')?' ('+v('f-country')+')':'')+(wa?' ['+wa+']':'')).replace(/[\r\n]/g,' ').slice(0,250);
  const tsInput=f.querySelector('input[name="cf-turnstile-response"]');
  const data={_subject:subj,_template:'box',name:v('f-name'),whatsapp:wa,country:v('f-country'),company:v('f-co'),product:v('f-prod'),quantity:v('f-qty'),styles:submittedCodes.join(', ')||'-',language:document.documentElement.lang,message:v('f-msg'),_honey:v('f-hp')};
  if(tsInput&&tsInput.value)data['cf-turnstile-response']=tsInput.value;
  if(mail){data._replyto=mail;data.email=mail}
  const buildReq=()=>{
    if(fl.length){const fd=new FormData();Object.entries(data).forEach(([k,x])=>fd.append(k,x));fl.forEach((x,i)=>fd.append('attachment'+(i?i+1:''),x));return {method:'POST',headers:{Accept:'application/json'},body:fd}}
    return {method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)};
  };
  const controller=new AbortController();
  sending=true;const controls=[...f.elements].filter(x=>!x.disabled);controls.forEach(x=>x.disabled=true);
  f.setAttribute('aria-busy','true');const timeout=setTimeout(()=>controller.abort(),20000);
  const targetEmail=T.email||'yang@tuosenapparel.com';
  async function postTo(url){
    const req=buildReq();req.signal=controller.signal;
    const r=await fetch(url,req);
    if(!r.ok)throw new Error('HTTP '+r.status);
    const d=await r.json();
    if(d.success!==true&&String(d.success)!=='true')throw new Error('Rejected');
    return d;
  }
  try{
    try{await postTo('/api/inquiry')}
    catch(apiErr){await postTo('https://formsubmit.co/ajax/'+encodeURIComponent(targetEmail))}
    track('inquiry_submit',{styles_count:submittedCodes.length,language:document.documentElement.lang});
    f.reset();submittedCodes.forEach(code=>picked.delete(code));drawPicked();sent.hidden=false;
  }catch(err){showError('failed',true)}
  finally{clearTimeout(timeout);sending=false;controls.forEach(x=>x.disabled=false);f.removeAttribute('aria-busy')}
});
const fv=document.getElementById('filmv'),fb=document.getElementById('filmbox');
const hero=document.querySelector('.hero video'),pause=document.querySelector('.hero-toggle');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const mediaBase=(T.mediaBase||'').replace(/\/+$/,'');
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-track]');
 if(el)track(el.dataset.track+'_click',{href:el.getAttribute('href')||''});
});
const net=navigator.connection;
const limited=net?.saveData || ['slow-2g','2g','3g'].includes(net?.effectiveType);
// Keep the inline image until the full poster is ready, even on a stalled network.
function loadPoster(video,path,priority){
  const image=new Image();
  image.fetchPriority=priority;
  image.onload=()=>{if(image.naturalWidth && video.paused && !video.currentTime)video.poster=path};
  image.src=path;
}
const updatePause=()=>{
  pause.setAttribute('aria-pressed',String(hero.paused));
};
hero.muted=true;
hero.onplay=hero.onpause=updatePause;updatePause();
// Progressive local fallback without blocked third-party mirrors: try HD first, then step down cleanly on slow networks.
function playback(el, sources, timeouts, failed){
  let attempt=0, timer, wanted=false;
  const clear=()=>clearTimeout(timer);
  function advance(){
    if(!wanted)return;
    clear();
    if(attempt+1>=sources.length){wanted=false;el.pause();el.removeAttribute('src');el.load();attempt=0;failed();return}
    attempt++;start();
  }
  function start(){
    wanted=true;
    const src=sources[attempt];
    if(el.getAttribute('src')!==src)el.src=src;
    clear();
    if(!el.currentTime){
      const ms=timeouts[attempt]||18000;
      timer=setTimeout(()=>advance(),ms);
    }
    el.play().catch(e=>{
      if(el.getAttribute('src')!==src||e.name==='AbortError'||!wanted)return;
      if(e.name==='NotAllowedError'){clear();wanted=false;failed()}
      else if(!el.error)advance();
    });
  }
  el.addEventListener('playing',clear);
  el.addEventListener('error',()=>{if(el.error)advance()});
  return {start,stop(){wanted=false;clear();el.pause()}};
}
const regular=mediaBase+'/video/hero.mp4';
const heroMid=mediaBase+'/video/hero-wide.mp4';
const lite=mediaBase+'/video/loop-lite.mp4?v=30';
const filmMain=mediaBase+'/film.mp4?v=6';
const tourLite=mediaBase+'/video/tour-lite.mp4?v=30';
const loop=playback(
  hero,
  limited?[lite]:[regular,heroMid,lite],
  limited?[18000]:[5500,8000,18000],
  updatePause
);
const tour=playback(
  fv,
  limited?[tourLite]:[filmMain,tourLite],
  limited?[25000]:[5500,25000],
  ()=>{fb.classList.remove('on');fv.controls=false}
);
if(!limited&&!reduced.matches)loop.start();
const heroPoster=matchMedia('(max-width:768px)').matches?'/img/hero-poster-m.webp':'/img/hero-poster.webp';
if(hero.paused||limited||reduced.matches)loadPoster(hero,heroPoster,'low');
else setTimeout(()=>{if(hero.readyState<2)loadPoster(hero,heroPoster,'low')},900);
let resumeLoop=false;
function syncBackground(){
  const visible=!document.hidden && hero.getBoundingClientRect().bottom>0;
  if(!visible&&!hero.paused){resumeLoop=true;loop.stop()}
  else if(visible&&resumeLoop&&fv.paused&&!reduced.matches){resumeLoop=false;loop.start()}
}
document.addEventListener('visibilitychange',syncBackground);
if('IntersectionObserver' in window)new IntersectionObserver(syncBackground).observe(hero);
pause.onclick=()=>{if(hero.paused){fv.pause();loop.start()}else loop.stop()};
fv.onplay=()=>{resumeLoop=false;loop.stop()};
fv.onplaying=()=>fb.classList.add('on');
const playTour=()=>{loop.stop();fv.controls=true;tour.start()};
document.getElementById('filmplay').addEventListener('click',playTour);
const floating=document.querySelector('.float');
const faqBlock=document.querySelector('#faq'),contactBlock=document.querySelector('#contact');
const pin=()=>{
  const inFAQ=innerWidth<=960 && faqBlock.getBoundingClientRect().top<innerHeight;
  const bounds = grid.getBoundingClientRect();
  const coversCatalog = bounds.top < innerHeight && bounds.bottom > innerHeight-92;
  floating.hidden=coversCatalog||scrollY<250||inFAQ||contactBlock.getBoundingClientRect().top<innerHeight*.85;
};
addEventListener('resize',pin,{passive:true});
addEventListener('scroll',pin,{passive:true});pin();
})();

(() => {
 const panel = document.getElementById('registry');
 if (!panel || !panel.showModal) return;
 const link = document.querySelector('.registry-link');
 link.addEventListener('click', event => {
   if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
   event.preventDefault();
   panel.showModal();
 });
 if(location.hash==='#film' && new URL(location.href).searchParams.get('document')==='registration')panel.showModal();
 panel.querySelector('button').addEventListener('click', () => panel.close());
 panel.addEventListener('click', event => {
   if (event.target !== panel) return;
   const box = panel.getBoundingClientRect();
   if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) panel.close();
 });
})();

(() => {
  const lb = document.getElementById('ws-lightbox');
  const cards = [...document.querySelectorAll('#facility .ws-card[data-ws-src]')];
  if (!lb || !lb.showModal || !cards.length) return;
  const img = document.getElementById('ws-lb-img');
  const cap = document.getElementById('ws-lb-cap');
  const cnt = document.getElementById('ws-lb-cnt');
  let cur = 0;
  function show(idx) {
    cur = (idx + cards.length) % cards.length;
    const c = cards[cur];
    img.src = c.dataset.wsSrc || '';
    img.alt = c.dataset.wsCaption || '';
    cap.textContent = c.dataset.wsCaption || '';
    cnt.textContent = `${String(cur + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
  }
  function openAt(idx) { show(idx); if (!lb.open) lb.showModal(); }
  cards.forEach((c, i) => {
    c.addEventListener('click', () => openAt(i));
    c.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openAt(i); }
    });
  });
  lb.querySelector('.ws-lb-close').addEventListener('click', () => lb.close());
  lb.querySelector('.ws-lb-prev').addEventListener('click', () => show(cur - 1));
  lb.querySelector('.ws-lb-next').addEventListener('click', () => show(cur + 1));
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(cur - 1);
    else if (e.key === 'ArrowRight') show(cur + 1);
  });
})();

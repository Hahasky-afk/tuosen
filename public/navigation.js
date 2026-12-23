(() => {
  const bar = document.querySelector('.top');
  if(!bar)return;
  const toggle = bar.querySelector('.hamb');
  const language = bar.querySelector('.lang');
  function menu(open) {
    bar.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (open && language) language.open = false;
  }
  toggle.onclick = () => menu(!bar.classList.contains('open'));
  document.addEventListener('click', event => {
    if (!event.target.closest('.hamb')) menu(false);
    if (language && !language.contains(event.target)) language.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (bar.classList.contains('open')) toggle.focus();
      menu(false);
      if (language) language.open = false;
    }
  });
  bar.querySelectorAll('.lang a').forEach(link => link.addEventListener('click', () => {
    try { localStorage.setItem('lang', link.hreflang); } catch {}
  }));
})();

(() => {
  const picker = document.getElementById('f-files');
  const list = document.getElementById('attachments');
  if (!picker || !list) return;
  function renderFiles() {
    list.replaceChildren();
    list.hidden = !picker.files.length;
    Array.from(picker.files).forEach((file, index) => {
      const row = document.createElement('div');
      const name = document.createElement('bdi');
      name.textContent = file.name;
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = '×';
      remove.setAttribute('aria-label',list.dataset.remove + ' ' + file.name);
      remove.onclick = () => {
        const keep = new DataTransfer();
        Array.from(picker.files).forEach((f,i) => { if(i !== index) keep.items.add(f); });
        picker.files = keep.files;
        renderFiles();
        (list.querySelector('button') || picker).focus();
      };
      row.append(name, remove);
      list.append(row);
    });
  }
  picker.addEventListener('change',renderFiles);
  picker.form.addEventListener('reset',() => queueMicrotask(renderFiles));
})();

(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target;
      const finish = () => el.classList.remove('enter');
      if (!el.matches(':focus-within')) {
        el.classList.add('enter');
        el.addEventListener('animationend', finish, {once:true});
        el.addEventListener('focusin', finish, {once:true});
      }
      observer.unobserve(entry.target);
    }
  }, {rootMargin:'0px 0px -4% 0px'});
  document.querySelectorAll('.stats>div,.hd,.tile,#film .duo>*,.services article,#quality .duo>*,.steps>*,.faqg>*,.cg>*,.sheet>*').forEach(node => observer.observe(node));
})();

// Public product pictures only. A failed or stalled thumbnail must not leave a blank product card.
(()=>{
 const base='https://cdn.jsdelivr.net/gh/Hahasky-afk/tuosen@f0fcac55971d540b6bda04e51c341cdc49c9d5fb';
 // Only swap the embedded preview once a full-size image has loaded.
 const jobs=new WeakMap();
 function upgrade(img){
   if(img.parentElement && img.parentElement.tagName==='PICTURE' && img.parentElement.querySelector('source[type="image/webp"]'))return;
   const url=new URL(img.dataset.full,location.href);
   if(url.origin!==location.origin||!/^\/selection\/[\w-]+\.jpg$/.test(url.pathname))return;
   const job={};
   jobs.set(img,job);
   const current=()=>jobs.get(img)===job&&img.isConnected;
   let backup=false,done=false,timer;
   function mirror(){
     if(backup||done||!current())return;
     backup=true;
     request(base+url.pathname);
   }
   function request(src){
     const photo=new Image();
     photo.referrerPolicy='no-referrer';
     photo.onload=()=>{
       if(done||!current()||!photo.naturalWidth)return;
       done=true;
       clearTimeout(timer);
       const preview=img.src;
       img.onerror=()=>{img.onerror=null;if(current())img.src=preview};
       img.referrerPolicy='no-referrer';
       img.src=src;
     };
     photo.onerror=mirror;
     photo.src=src;
   }
   request(url.href);
   timer=setTimeout(mirror,4500);
 }
 const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{
   for(const entry of entries)if(entry.isIntersecting){
     observer.unobserve(entry.target);
     upgrade(entry.target);
   }
 },{rootMargin:'400px'}):null;
 function watch(img){
   jobs.delete(img);
   img.onerror=null;
   if(observer)observer.observe(img);else upgrade(img);
 }
 function scan(node,removed=false){
   if(node.nodeType!==1)return;
   const visit=removed?img=>observer?.unobserve(img):watch;
   if(node.matches('img[data-full]'))visit(node);
   node.querySelectorAll('img[data-full]').forEach(visit);
 }
 new MutationObserver(changes=>changes.forEach(c=>{
   if(c.type==='attributes')watch(c.target);
   else{
     c.removedNodes.forEach(node=>scan(node,true));
     c.addedNodes.forEach(node=>scan(node));
   }
 })).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-full']});
 scan(document.body);
})();

document.addEventListener("click", e=>{if(e.target.closest("a[href=\"#cases\"]")){const d=document.querySelector("#cases details");if(d)d.open=true}});

// A picture that is not there yet leaves no gap. Its note goes too when none of them loads.
(()=>{
 const pics=[...document.querySelectorAll('img[data-opt]')],note=document.querySelector('[data-opt-note]');
 const gone=i=>{i.hidden=true;if(note)note.hidden=pics.every(p=>p.hidden)};
 for(const i of pics){i.addEventListener('error',()=>gone(i));if(i.complete&&i.currentSrc&&!i.naturalWidth)gone(i)}
})();

// Google Analytics loads only after Accept, and only on the live site. The choice is kept in this browser.
(()=>{
 const ID='G-446GF59343',KEY='ts-consent',LIVE=location.hostname==='www.tuosenapparel.com';
 const read=()=>{try{return localStorage.getItem(KEY)}catch{return null}};
 const words={
  en:['We use Google Analytics to see which pages are visited. It loads only if you accept.','Accept','Decline','Privacy','Cookies'],
  es:['Usamos Google Analytics para ver qué páginas se visitan. Solo se carga si acepta.','Aceptar','Rechazar','Privacidad','Cookies'],
  pt:['Usamos o Google Analytics para ver quais páginas são visitadas. Ele só é carregado se você aceitar.','Aceitar','Recusar','Privacidade','Cookies'],
  fr:['Nous utilisons Google Analytics pour voir quelles pages sont visitées. Il ne se charge que si vous acceptez.','Accepter','Refuser','Confidentialité','Cookies'],
  ar:['نستخدم Google Analytics لمعرفة الصفحات التي تتم زيارتها. لا يتم تحميله إلا إذا وافقت.','موافق','رفض','الخصوصية','ملفات تعريف الارتباط'],
  'zh-Hans':['我们用 Google Analytics 了解哪些页面被访问。只有您同意后才会加载。','同意','拒绝','隐私','Cookie'],
  'zh-Hant':['我們用 Google Analytics 了解哪些頁面被瀏覽。只有您同意後才會載入。','同意','拒絕','隱私','Cookie']
 };
 const lang=document.documentElement.lang,w=words[lang]||words[{'zh-CN':'zh-Hans','zh-TW':'zh-Hant'}[lang]]||words[lang.split('-')[0]]||words.en;
 function load(){
  if(!LIVE||window.gtag)return;
  window['ga-disable-'+ID]=false;
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){window.dataLayer.push(arguments)};
  gtag('js',new Date());gtag('config',ID);
  const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.append(s);
 }
 function stop(){
  window['ga-disable-'+ID]=true;
  for(const c of document.cookie.split('; ')){const n=c.split('=')[0];if(/^_ga/.test(n))for(const d of ['','; domain=.tuosenapparel.com'])document.cookie=n+'=; Max-Age=0; path=/'+d}
 }
 const now=()=>{const n=document.getElementById('consent-now'),v=read();if(n)n.textContent=v==='yes'?'Your choice now: accepted.':v==='no'?'Your choice now: declined.':'You have not chosen yet, so it is off.'};
 function set(v){
  const had=read();
  try{localStorage.setItem(KEY,v)}catch{}
  document.querySelector('.cookie')?.remove();now();
  if(v==='yes')load();else{stop();if(had==='yes'&&window.gtag)location.reload()}
 }
 function ask(focus){
  document.querySelector('.cookie')?.remove();
  const box=document.createElement('section'),p=document.createElement('p'),a=document.createElement('a'),row=document.createElement('div');
  box.className='cookie';box.setAttribute('aria-label',w[4]);
  a.href='/privacy/';a.textContent=w[3];p.append(w[0]+' ',a);
  for(const [t,v] of [[w[2],'no'],[w[1],'yes']]){const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>set(v);row.append(b)}
  box.append(p,row);document.querySelector('.skip')?.after(box);if(!box.isConnected)document.body.prepend(box);
  if(focus)row.firstChild.focus();
 }
 document.addEventListener('click',e=>{if(e.target.closest('[data-consent-open]'))ask(true)});
 now();
 const v=read();
 if(v==='yes')load();else if(v!=='no')ask();
})();

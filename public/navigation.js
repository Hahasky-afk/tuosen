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

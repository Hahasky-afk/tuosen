(() => {
  const bar = document.querySelector('.top');
  if(!bar)return;
  const toggle = bar.querySelector('.hamb');
  const language = bar.querySelector('.lang');
  function menu(open) {
    bar.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (open) language.open = false;
  }
  toggle.onclick = () => menu(!bar.classList.contains('open'));
  document.addEventListener('click', event => {
    if (!event.target.closest('.hamb')) menu(false);
    if (!language.contains(event.target)) language.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (bar.classList.contains('open')) toggle.focus();
      menu(false);
      language.open = false;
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
 const timers=new WeakMap();
 let previews;
 function monitor(img){
   clearTimeout(timers.get(img));
   const url=new URL(img.src,location.href);
   if(!/^\/selection\/[\w-]+\.jpg$/.test(url.pathname)||url.origin!==location.origin)return;
   const src=img.src;
   const fallback=async()=>{
     if(img.src!==src||img.naturalWidth)return;
     const remote=base+url.pathname;
     img.referrerPolicy='no-referrer';
     img.src=remote;
     previews??=fetch('/img/previews.json').then(r=>r.json()).catch(()=>({}));
     const small=(await previews)[url.pathname.split('/').pop()];
     if(!small||img.src!==remote)return;
     img.style.background='white url("'+small+'") center/contain no-repeat';
     const finish=()=>{
       if(img.src!==remote)return;
       if(!img.naturalWidth)img.src=small;
       img.style.background='';
     };
     if(img.complete)finish();
     else {img.addEventListener('error',finish,{once:true});img.addEventListener('load',finish,{once:true})}
   };
   if(img.complete){if(!img.naturalWidth)fallback();return}
   const start=()=>timers.set(img,setTimeout(fallback,5500));
   if(img.loading!=='lazy'||!('IntersectionObserver' in window))start();
   else {
     const observer=new IntersectionObserver(rows=>{
       if(rows.some(r=>r.isIntersecting)){observer.disconnect();if(img.src===src)start()}
     });
     observer.observe(img);
   }
 }
 document.addEventListener('error',e=>{if(e.target instanceof HTMLImageElement)monitor(e.target)},true);
 document.addEventListener('load',e=>{if(e.target instanceof HTMLImageElement)clearTimeout(timers.get(e.target))},true);
 const scan=node=>{if(node.nodeType!==1)return;if(node.matches('img.concept'))monitor(node);node.querySelectorAll('img.concept').forEach(monitor)};
 new MutationObserver(changes=>changes.forEach(c=>{
   if(c.type==='attributes'&&c.target.matches('img.concept')){c.target.style.background='';monitor(c.target)}
   else c.addedNodes.forEach(scan)
 })).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});
 scan(document.body);
})();

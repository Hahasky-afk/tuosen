// Quiet entrance for sections below the fold. Without this script everything is simply visible.
(()=>{
 if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const groups=['#film .duo>*','#record h2','.services>*','.ws-head>*','.ws-grid>*','#process h2','.steps>*','#quality .duo>*','#faq>*','#contact .intro','.office','#q','.cs>*','.ld-w figure'];
 const io=new IntersectionObserver(list=>{for(const e of list)if(e.isIntersecting){io.unobserve(e.target);e.target.classList.add('in');e.target.addEventListener('transitionend',()=>e.target.classList.remove('rv','in'),{once:true})}},{rootMargin:'0px 0px -8% 0px'});
 for(const g of groups)[...document.querySelectorAll(g)].forEach((el,i)=>{
  if(el.getBoundingClientRect().top<innerHeight)return;
  el.style.setProperty('--d',Math.min(i%3,2)*70+'ms');el.classList.add('rv');io.observe(el);
 });
})();

// P0 UX Patch (2026-12-23): Inquiry draft persistence across back/reload & /catalog/ state restore
(()=>{
 const DRAFT_KEY='ts_quote_draft_v2';
 const CAT_KEY='ts_catalog_state_v2';
 const form=document.querySelector('#q, form[action*="formsubmit"], #contact form');
 if(form){
  const save=()=>{
   const d={};
   form.querySelectorAll('input,textarea,select').forEach(el=>{
    const k=el.name||el.id; if(!k)return;
    if(el.type==='checkbox'||el.type==='radio'){if(el.checked)d[k]=el.value;}
    else d[k]=el.value;
   });
   try{localStorage.setItem(DRAFT_KEY,JSON.stringify({ts:Date.now(),d}));}catch{}
  };
  const restore=()=>{
   try{
    const raw=JSON.parse(localStorage.getItem(DRAFT_KEY)||'null');
    if(!raw||!raw.d||Date.now()-raw.ts>7*86400000)return;
    form.querySelectorAll('input,textarea,select').forEach(el=>{
     const k=el.name||el.id; if(!k||!(k in raw.d))return;
     if(el.type==='checkbox'||el.type==='radio'){el.checked=(el.value===raw.d[k]);}
     else if(!el.value||el.tagName==='TEXTAREA'){el.value=raw.d[k];}
    });
   }catch{}
  };
  restore();
  window.addEventListener('pageshow',restore);
  form.addEventListener('input',save);
  form.addEventListener('change',save);
  form.addEventListener('submit',()=>{try{localStorage.removeItem(DRAFT_KEY);}catch{}});
 }
 if(location.pathname.includes('/catalog')){
  const si=document.querySelector('input[type="search"],#q-search,#search,input[placeholder*="Search"]');
  const saveC=()=>{try{sessionStorage.setItem(CAT_KEY,JSON.stringify({q:si?si.value:'',y:window.scrollY}));}catch{}};
  const restC=()=>{
   try{
    const st=JSON.parse(sessionStorage.getItem(CAT_KEY)||'null'); if(!st)return;
    if(si&&st.q&&si.value!==st.q){si.value=st.q;si.dispatchEvent(new Event('input',{bubbles:true}));}
    if(typeof st.y==='number'&&st.y>0)requestAnimationFrame(()=>window.scrollTo(0,st.y));
   }catch{}
  };
  window.addEventListener('pagehide',saveC);
  window.addEventListener('pageshow',restC);
 }
})();

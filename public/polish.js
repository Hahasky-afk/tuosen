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

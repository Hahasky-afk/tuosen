// The parent's canonical URL stays unchanged. Only a known variant of this style is accepted.
(() => {
  const sheet = document.querySelector('.sheet[data-parent]');
  const parent = sheet?.dataset.parent;
  let code = parent;
  if (sheet) {
    const choices = new Map(JSON.parse(sheet.dataset.options));
    const img = sheet.querySelector('img.concept');
    const src = sheet.querySelector('source');
    const title = sheet.querySelector('h1');
    const label = sheet.querySelector('.k');
    const description = sheet.querySelector('article > p');
    const base = {title: title.textContent, label: label.textContent, note: description.textContent,
      src: img.getAttribute('src'), srcset: src.getAttribute('srcset'), doc: document.title};
    const quotes = [...document.querySelectorAll('a[href*="#quote="],a[href^="https://wa.me/"]')]
      .map(a=>[a,a.getAttribute('href')]);
    function render() {
      const legacy=window.tsAliases?.[location.hash.match(/^#variant=(TS-\d+)$/)?.[1]];
      if(legacy&&legacy[0]===parent){let u=new URL(location.href);u.hash='';u.searchParams.set('shade',legacy[1]);history.replaceState(null,'',u)}
      const candidate = location.hash.slice('#variant='.length);
      code = location.hash.startsWith('#variant=') && choices.has(candidate) ? candidate : parent;
      const changed = code !== parent;
      const hash = changed ? 'variant='+code : '';
      label.textContent = base.label.replace(parent,code);
      img.alt = title.textContent = changed ? choices.get(code) : base.title;
      document.title = changed ? title.textContent+' · '+code+' | Tuosen Apparel' : base.doc;
      description.textContent = changed ? sheet.dataset.note : base.note;
      src.srcset = changed ? '/'+'selection/webp/'+code+'.webp' : base.srcset;
      img.dataset.full = img.src = changed ? '/'+'selection/'+code+'.jpg' : base.src;
      for(const [a,href] of quotes){
        const u=new URL(href.replaceAll(parent,code),location.href);
        if(u.hostname==='wa.me'){
          u.searchParams.set('text',(a.dataset.basic||u.searchParams.get('text')||'').replace(/TS-\d+/,code));
        }else u.searchParams.delete('shade');
        a.href=u.href;
      }
      document.querySelectorAll('.lang a').forEach(a=>{const u=new URL(a.href);u.hash=hash;u.searchParams.delete('shade');a.href=u.href});
      if (sheet.dataset.studio) {
        sheet.dataset.studio = code;
        sheet.dispatchEvent(new Event('studiochange'));
      }

    }
    render();
    addEventListener('hashchange', render);
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-track],a[href*="#quote="]');
    if(!a || typeof window.gtag!=='function') return;
    const name = a.dataset.track && a.dataset.track !== 'quote' ? a.dataset.track+'_click' : 'quote_start';
    window.gtag('event',name,{page_type:sheet?'style':'collection',
      style_code:code || a.hash.match(/^#quote=([A-Z0-9-]+)$/)?.[1] || '',
      language:document.documentElement.lang});
  });
})();

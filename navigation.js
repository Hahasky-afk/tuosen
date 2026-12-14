(() => {
  const bar = document.querySelector('.top');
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

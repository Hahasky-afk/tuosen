(() => {
  const script = document.currentScript;
  const codes = new Set(script.dataset.codes.split(' '));
  const sources = JSON.parse(script.dataset.images || '{}');
  const labels = ({zh:['上一张','下一张'],es:['Anterior','Siguiente'],pt:['Anterior','Próxima'],
    fr:['Précédente','Suivante'],ar:['السابقة','التالية']})[document.documentElement.lang.split('-')[0]] || ['Previous','Next'];

  function setup(card) {
    const anchor = card.querySelector('a.ph');
    const picture = card.querySelector('picture');
    const target = anchor || picture;
    const frame = document.createElement('div');
    frame.className = 'studio-frame';
    target.before(frame);
    frame.append(target);
    const photo = document.createElement('img');
    photo.className = 'studio-photo';
    photo.loading = anchor ? 'lazy' : 'eager';
    (anchor || frame).append(photo);
    const counter = document.createElement('output');
    frame.append(counter);
    const flat = document.createElement('img');
    flat.className = 'studio-photo studio-flat';
    flat.alt = '';
    photo.after(flat);
    let code, index = 0, timer;
    function resetHover() {
      clearTimeout(timer);
      timer = undefined;
      frame.classList.remove('show-flat');
      counter.textContent = '0' + (index + 1) + ' / 06';
    }
    frame.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'mouse' || index !== 0 || !codes.has(code) ||
          !matchMedia('(hover:hover)').matches) return;
      const file = code + '-04';
      const src = sources[file] || '/studio/' + file + '.webp';
      if (flat.getAttribute('src') !== src) flat.src = src;
      const pending = timer = setTimeout(async () => {
        try { await flat.decode(); } catch { return; }
        if (timer !== pending || !frame.matches(':hover')) return;
        frame.classList.add('show-flat');
        counter.textContent = '04 / 06';
      }, 110);
    });
    frame.addEventListener('pointerleave', resetHover);
    frame.addEventListener('pointercancel', resetHover);

    function step(offset) {
      show((frame.classList.contains('show-flat') ? 3 : index) + offset);
    }
    function show(i) {
      index = (i + 6) % 6;
      resetHover();
      const file = code + '-0' + (index + 1);
      photo.alt = picture.querySelector('img').alt + ' · ' + (index + 1) + '/6';
      photo.dataset.view = file;
      photo.src = sources[file] || '/studio/' + file + '.webp';
    }
    function refresh() {
      resetHover();
      code = card.querySelector('.add')?.dataset.code || card.querySelector('[data-style-code]')?.textContent;
      frame.classList.toggle('active', codes.has(code));
      if (codes.has(code)) show(0);
    }
    refresh();
    card.addEventListener('studiochange',refresh);
    [-1,1].forEach((dir,i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('aria-label',labels[i]);
      btn.onclick = () => step(dir);
      frame.append(btn);
    });
    frame.addEventListener('keydown', e => {
      if (!frame.classList.contains('active') || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      step((e.key === 'ArrowRight' ? 1 : -1));
    });
    let start;
    frame.addEventListener('touchstart', e => {
      start = e.touches.length === 1 && frame.classList.contains('active') ? e.touches[0] : null;
    }, {passive:true});
    frame.addEventListener('touchend', e => {
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      if (Math.abs(dx) > Math.max(38, Math.abs(e.changedTouches[0].clientY - start.clientY)*1.4)) {
        e.preventDefault();
        step((dx < 0 ? 1 : -1));
      }
      start = null;
    }, {passive:false});
  }
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('#grid .item, .sheet').forEach(card => {
      if ([...card.querySelectorAll('.sw,.add')].some(el=>codes.has(el.dataset.code)) ||
          codes.has(card.querySelector('[data-style-code]')?.textContent)) setup(card);
    });
    document.addEventListener('click',e => {
      e.target.closest('.sw')?.closest('.item')?.dispatchEvent(new Event('studiochange'));
    });
  });
})();

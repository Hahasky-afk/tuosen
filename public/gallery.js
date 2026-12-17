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
    let code, index;
    function show(i) {
      index = (i + 6) % 6;
      const file = code + '-0' + (index + 1);
      photo.alt = picture.querySelector('img').alt + ' · ' + (index + 1) + '/6';
      photo.dataset.view = file;
      photo.src = sources[file] || '/studio/' + file + '.webp';
      counter.textContent = '0' + (index + 1) + ' / 06';
    }
    function refresh() {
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
      btn.textContent = i ? '›' : '‹';
      btn.onclick = () => show(index + dir);
      frame.append(btn);
    });
    frame.addEventListener('keydown', e => {
      if (!frame.classList.contains('active') || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      show(index + (e.key === 'ArrowRight' ? 1 : -1));
    });
    frame.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const box = frame.getBoundingClientRect();
      photo.style.transformOrigin = ((e.clientX-box.left-photo.offsetLeft)/photo.offsetWidth*100) + '% ' + ((e.clientY-box.top-photo.offsetTop)/photo.offsetHeight*100) + '%';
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
        show(index + (dx < 0 ? 1 : -1));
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

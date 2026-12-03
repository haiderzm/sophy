(function () {
  const buttons = () => `
    <button type="button" data-act="play">▶ Play</button>
    <button type="button" data-act="pause">⏸ Pause</button>
    <button type="button" data-act="reset">↺ Reset</button>`;

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }

  const observer = new IntersectionObserver(entries => entries.forEach(e => {
    const v = e.target;
    v.dataset.visible = e.isIntersecting ? '1' : '';
    if (e.isIntersecting && !v.closest('.vc-row').dataset.paused) v.play().catch(() => {});
    else v.pause();
  }), { rootMargin: '150px' });

  function makeRow(item) {
    const row = el('div', 'vc-row');
    if (item.title) row.append(el('h4', '', item.title));
    row.append(el('p', 'vc-prompt', '“' + item.prompt + '”'));
    const bar = el('div', 'vc-controls');
    bar.innerHTML = buttons();
    row.append(bar);

    const grid = el('div', 'vc-grid');
    item.videos.forEach(([label, src]) => {
      const fig = el('figure', label.includes('ours') ? 'vc-tile ours' : 'vc-tile');
      const v = document.createElement('video');
      v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'metadata';
      v.addEventListener('error', () => v.replaceWith(el('div', 'vc-missing', 'Video not found: ' + src)));
      v.src = src;
      fig.append(v, el('figcaption', '', label));
      grid.append(fig);
      observer.observe(v);
    });
    row.append(grid);
    return row;
  }

  function act(row, action) {
    if (action === 'pause') row.dataset.paused = '1';
    if (action === 'play') row.dataset.paused = '';
    row.querySelectorAll('video').forEach(v => {
      if (action === 'pause') v.pause();
      if (action === 'reset') v.currentTime = 0;
      if (!row.dataset.paused && v.dataset.visible) v.play().catch(() => {});
    });
  }


  document.querySelectorAll('[data-show], [data-set]').forEach(box => {
    VIDEO_DATA
      .filter(d => box.dataset.show ? d.main === box.dataset.show : d.set === box.dataset.set)
      .forEach(d => box.append(makeRow(d)));
  });

  const all = document.querySelector('.vc-all');
  if (all) all.innerHTML = buttons().replace(/(Play|Pause|Reset)/g, '$1 all');

  document.addEventListener('click', e => {
    const button = e.target.closest('button[data-act]');
    if (!button) return;
    const row = button.closest('.vc-row');
    (row ? [row] : document.querySelectorAll('.vc-row')).forEach(r => act(r, button.dataset.act));
  });
})();

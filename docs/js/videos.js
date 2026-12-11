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

  // All videos of a row are played as one group: they start together, are kept
  // aligned to the first video, and restart together once every video has ended.
  const vids = row => [...row.querySelectorAll('video')];
  const DRIFT = 0.1; // seconds a video may lag/lead the first video before it is re-aligned

  function playRow(row) {
    if (row.dataset.paused || !row.dataset.visible) return;
    vids(row).forEach(v => { if (!v.ended) v.play().catch(() => {}); });
  }

  function restartRow(row) {
    vids(row).forEach(v => { v.currentTime = 0; });
    playRow(row);
  }

  function sync(row) {
    const [lead, ...rest] = vids(row);
    if (!lead || lead.paused || lead.seeking) return;
    rest.forEach(v => {
      if (v.ended || v.seeking || lead.currentTime >= v.duration) return;
      if (Math.abs(v.currentTime - lead.currentTime) > DRIFT) v.currentTime = lead.currentTime;
    });
  }

  // Watch the whole row, so all its videos start at the same moment.
  const observer = new IntersectionObserver(entries => entries.forEach(e => {
    const row = e.target;
    row.dataset.visible = e.isIntersecting ? '1' : '';
    if (e.isIntersecting) playRow(row);
    else vids(row).forEach(v => v.pause());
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
      v.muted = true; v.loop = false; v.playsInline = true; v.preload = 'metadata';
      v.addEventListener('error', () => v.replaceWith(el('div', 'vc-missing', 'Video not found: ' + src)));
      v.addEventListener('ended', () => { if (vids(row).every(x => x.ended)) restartRow(row); });
      v.addEventListener('timeupdate', () => { if (v === vids(row)[0]) sync(row); });
      v.src = src;
      fig.append(v, el('figcaption', '', label));
      grid.append(fig);
    });
    row.append(grid);
    observer.observe(row);
    return row;
  }

  function act(row, action) {
    if (action === 'pause') { row.dataset.paused = '1'; vids(row).forEach(v => v.pause()); }
    if (action === 'play') { row.dataset.paused = ''; playRow(row); }
    if (action === 'reset') restartRow(row);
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

// メニュー開閉
const btn = document.querySelector('.nav-toggle'), nav = document.getElementById('nav');
btn.addEventListener('click', () => {
  const open = btn.getAttribute('aria-expanded') !== 'true';
  btn.setAttribute('aria-expanded', open);
  nav.classList.toggle('open', open);
});

// メールアドレスは HTML に直接書かず、表示時に組み立てる（自動収集よけ）
document.querySelectorAll('.mail').forEach(el => {
  const a = document.createElement('a'), addr = el.dataset.u + '@' + el.dataset.h;
  const q = ['subject', 'body'].filter(k => el.dataset[k])
    .map(k => k + '=' + encodeURIComponent(el.dataset[k].replace(/\n/g, '\r\n')));
  a.href = 'mailto:' + addr + (q.length ? '?' + q.join('&') : '');
  a.textContent = addr;
  el.replaceChildren(a);
});

// 系譜図は現在(右端)が見える位置から始める
document.querySelectorAll('.lineage .scroll').forEach(el => { el.scrollLeft = el.scrollWidth; });

// 写真の拡大表示
const links = [...document.querySelectorAll('.gallery a')];
if (links.length) {
  const dlg = document.createElement('dialog');
  dlg.className = 'viewer';
  dlg.setAttribute('aria-label', '写真');
  dlg.innerHTML = '<img alt=""><div><button type="button" data-d="-1">前へ</button><span></span><button type="button" data-d="1">次へ</button><button type="button" data-close>閉じる</button></div>';
  document.body.append(dlg);
  const img = dlg.querySelector('img'), count = dlg.querySelector('span');
  let i = 0;
  const show = n => {
    i = (n + links.length) % links.length;
    img.src = links[i].href;
    img.alt = links[i].querySelector('img').alt;
    count.textContent = `${i + 1} / ${links.length}`;
  };
  links.forEach((a, n) => a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); show(n); dlg.showModal();
  }));
  dlg.addEventListener('click', e => {
    if (e.target.dataset.d) show(i + Number(e.target.dataset.d));
    else if (e.target === dlg || 'close' in e.target.dataset) dlg.close();
  });
  dlg.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
}

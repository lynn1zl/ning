/* 니니닝 시리즈 메뉴: 로고 옆 이름을 누르면 시리즈 사이트로 오가는 목록 (모든 페이지 공용) */
(() => {
  const me = document.currentScript;
  const base = new URL('.', me ? me.src : location.href).href; // 시리즈 맨 위 폴더 (…/ning/)
  const SITES = [
    { path: '', name: '발췌기 니니닝!', sub: '글을 말풍선 이미지로', color: '#3182f6', icon: '<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4 3v-3H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/>' },
    { path: 'main/', name: '메인트 니니닝!', sub: '자기소개를 한 장으로', color: '#f27b2f', icon: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c1.2-3.6 4-5.2 7-5.2s5.8 1.6 7 5.2"/>' },
    { path: 'look/', name: '외관표 니니닝!', sub: '캐릭터 외관 정리', color: '#12b886', icon: '<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><circle cx="12" cy="10" r="3"/><path d="M8 17c.8-1.8 2.2-2.6 4-2.6s3.2.8 4 2.6"/>' },
    { path: 'story/', name: '서사 니니닝!', sub: '페어 서사표', color: '#e64980', icon: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>' },
    { path: 'frame/', name: '취향표 니니닝!', sub: '최애 이미지 프레임', color: '#7950f2', icon: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><path d="M16.5 19.5s-3-1.9-3-4.2a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 2.3-3 4.2-3 4.2z"/>' },
  ];
  const here = location.href.split(/[?#]/)[0].replace(/index\.html$/, '');
  const cur = SITES.slice().sort((a, b) => b.path.length - a.path.length).find((s) => here.startsWith(base + s.path)) || SITES[0];

  const css = `
  .ns-brand { position: relative; }
  .ns-trigger { display: inline-flex; align-items: center; gap: inherit; margin: 0; padding: 4px 8px 4px 4px; border: 0; border-radius: 12px; background: none; color: inherit; font: inherit; cursor: pointer; }
  .ns-trigger:hover, .ns-trigger[aria-expanded="true"] { background: var(--fill, rgba(0,0,0,.05)); }
  .ns-caret { width: 16px; height: 16px; color: var(--text-3, #8b95a1); transition: transform .15s; flex: none; }
  .ns-trigger[aria-expanded="true"] .ns-caret { transform: rotate(180deg); }
  .ns-menu { position: absolute; left: 0; top: calc(100% + 8px); z-index: 60; width: 280px; max-width: calc(100vw - 24px); padding: 8px; border-radius: 16px;
    background: var(--surface, #fff); color: var(--text, #191f28); box-shadow: var(--shadow-pop, 0 12px 36px rgba(0,0,0,.16), 0 0 0 1px rgba(0,0,0,.05)); }
  .ns-menu[hidden] { display: none; }
  .ns-head { margin: 4px 10px 8px; font-size: 12px; font-weight: 700; color: var(--text-3, #8b95a1); letter-spacing: .02em; }
  .ns-item { display: flex; align-items: center; gap: 12px; padding: 9px 10px; border-radius: 12px; color: inherit; text-decoration: none; }
  .ns-item:hover { background: var(--fill, rgba(0,0,0,.05)); }
  .ns-item[aria-current="page"] { background: var(--fill, rgba(0,0,0,.05)); }
  .ns-ic { flex: none; display: grid; place-items: center; width: 34px; height: 34px; border-radius: 10px; }
  .ns-ic svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }
  .ns-txt { min-width: 0; display: flex; flex-direction: column; gap: 1px; }
  .ns-txt b { font-size: 14px; font-weight: 700; line-height: 1.35; }
  .ns-txt small { font-size: 12px; color: var(--text-3, #8b95a1); line-height: 1.4; }
  .ns-here { margin-left: auto; flex: none; font-size: 11px; font-weight: 700; color: var(--accent, #3182f6); }
  .ns-inmenu[hidden] { display: none; }
  .ns-inmenu .ns-head { margin: 6px 10px 4px; }
  @media (max-width: 900px) { .ns-menu { position: fixed; left: 12px; right: 12px; width: auto; max-width: none; top: calc(var(--appbar-h, 56px) + 8px); } }
  `;
  const svg = (p) => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  const hex2rgba = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };

  function mount() {
    const brand = document.querySelector('.appbar .brand');
    if (!brand || brand.querySelector('.ns-trigger')) return;
    const style = document.createElement('style'); style.textContent = css; document.head.append(style);
    brand.classList.add('ns-brand');
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'ns-trigger';
    btn.setAttribute('aria-haspopup', 'true'); btn.setAttribute('aria-expanded', 'false');
    btn.title = '니니닝 시리즈';
    while (brand.firstChild) btn.append(brand.firstChild);
    btn.insertAdjacentHTML('beforeend', '<svg class="ns-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg>');
    const menu = document.createElement('div');
    menu.className = 'ns-menu'; menu.hidden = true;
    menu.innerHTML = '<p class="ns-head">니니닝 시리즈</p>' + SITES.map((s) => `
      <a class="ns-item" href="${base + s.path}"${s === cur ? ' aria-current="page"' : ''}>
        <span class="ns-ic" style="background:${hex2rgba(s.color, 0.12)};color:${s.color}">${svg(s.icon)}</span>
        <span class="ns-txt"><b>${s.name}</b><small>${s.sub}</small></span>${s === cur ? '<span class="ns-here">지금</span>' : ''}
      </a>`).join('');
    brand.append(btn, menu);
    const set = (open) => { menu.hidden = !open; btn.setAttribute('aria-expanded', String(open)); };
    btn.addEventListener('click', () => set(menu.hidden));
    document.addEventListener('pointerdown', (e) => { if (!menu.hidden && !brand.contains(e.target)) set(false); }, true);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) set(false); });
    // 좁은 화면에서 로고가 숨겨지는 사이트: ⋯ 메뉴 맨 위에 같은 목록을
    const more = document.getElementById('menu') || document.getElementById('pop-more');
    const moreBtn = document.getElementById('btn-more');
    if (more && moreBtn) {
      const block = document.createElement('div');
      block.className = 'ns-inmenu'; block.hidden = true;
      block.innerHTML = menu.innerHTML + '<div class="menu-sep"></div>';
      more.prepend(block);
      moreBtn.addEventListener('click', () => { block.hidden = !!brand.offsetParent; }, true);
    }
  }
  // 공지 메뉴: 발췌기에는 이미 있음 · 다른 사이트에는 같은 모양으로 넣음
  const NOTICE_CSS = `
  .ns-nwrap { position: relative; }
  .ns-nbtn { height: 36px; padding: 0 12px; font-size: 13.5px; gap: 6px; }
  .ns-nbtn svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }
  @media (max-width: 900px) { .ns-nbtn { width: 36px; padding: 0; justify-content: center; } .ns-nbtn span { display: none; } }
  .ns-nmenu { right: 0; left: auto; width: 320px; }
  .ns-nmenu .ns-item { align-items: flex-start; padding: 11px 10px; }
  .ns-nmenu .ns-ic { width: 36px; height: 36px; border-radius: 11px; }
  .ns-nmenu .ns-txt small { font-size: 12.5px; line-height: 1.5; word-break: keep-all; }
  .ns-nmenu .ns-static { cursor: default; } .ns-nmenu .ns-static:hover { background: none; }
  .ns-new { font-style: normal; margin-left: 4px; padding: 1px 6px; border-radius: 999px; background: #f04452; color: #fff; font-size: 10px; font-weight: 800; vertical-align: 2px; }
  .ns-at { color: var(--accent, #3182f6); }
  .ns-nwrap[hidden] { display: none; }
  .ns-nmenu-in .ns-item { align-items: flex-start; }
  .ns-nmenu-in .ns-txt small { word-break: keep-all; }
  @media (max-width: 900px) { .ns-nmenu { left: 12px; right: 12px; width: auto; } }
  `;
  const NOTICE = [
    { color: '#f27b2f', icon: '<circle cx="9" cy="8.5" r="3"/><path d="M3.5 19c.8-3 3-4.6 5.5-4.6s4.7 1.6 5.5 4.6"/><path d="M15.6 5.9a3 3 0 0 1 0 5.2M17.4 14.7c1.6.7 2.7 2.1 3.1 4.3"/>', title: '<span class="ns-at">@lynn1zl</span> 2차 지인까지 공유 OK!', sub: '탐라 외부 배포는 삼가 주시고, 지인 분들끼리만 봐주세요.' },
    { href: 'https://open.kakao.com/me/ninining', ext: true, color: '#c79400', icon: '<path d="M12 4.5c4.7 0 8 2.9 8 6.6s-3.3 6.6-8 6.6c-.9 0-1.8-.1-2.6-.3L5.5 19.5l.9-3.4C4.9 14.9 4 13.1 4 11.1c0-3.7 3.3-6.6 8-6.6z"/>', title: '사용 문의 · 오류 제보', sub: '오픈채팅으로 편하게 알려 주세요' },
  ];
  function mountNotice() {
    if (document.getElementById('btn-notice')) return; // 발췌기
    const more = document.getElementById('btn-more');
    const anchor = more && more.closest('.menu-wrap, .pop-wrap');
    if (!anchor) return;
    const style = document.createElement('style'); style.textContent = NOTICE_CSS; document.head.append(style);
    const wrap = document.createElement('div'); wrap.className = 'ns-nwrap';
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'btn btn-soft ns-nbtn'; btn.title = '공지 · 문의';
    btn.setAttribute('aria-haspopup', 'true'); btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10.2v3.6a1 1 0 0 0 1 1h2.2L13 18.5V5.5L7.2 9.2H5a1 1 0 0 0-1 1z"/><path d="M16.2 9.3a3.6 3.6 0 0 1 0 5.4M18.6 6.8a7.2 7.2 0 0 1 0 10.4"/></svg><span>공지</span>';
    const menu = document.createElement('div'); menu.className = 'ns-menu ns-nmenu'; menu.hidden = true;
    menu.innerHTML = '<p class="ns-head">공지</p>' + NOTICE.map((n) => {
      const inner = `<span class="ns-ic" style="background:${hex2rgba(n.color, 0.12)};color:${n.color}">${svg(n.icon)}</span><span class="ns-txt"><b>${n.title}</b><small>${n.sub}</small></span>`;
      return n.href ? `<a class="ns-item" href="${n.href}"${n.ext ? ' target="_blank" rel="noopener"' : ''}>${inner}</a>` : `<div class="ns-item ns-static">${inner}</div>`;
    }).join('');
    wrap.append(btn, menu);
    anchor.before(wrap);
    const set = (open) => { menu.hidden = !open; btn.setAttribute('aria-expanded', String(open)); };
    btn.addEventListener('click', () => set(menu.hidden));
    document.addEventListener('pointerdown', (e) => { if (!menu.hidden && !wrap.contains(e.target)) set(false); }, true);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) set(false); });
    // 상단바 자리가 모자라면(좁은 화면) 공지 버튼을 숨기고 ⋯ 메뉴 맨 아래에 같은 내용을
    const moreMenu = document.getElementById('menu') || document.getElementById('pop-more');
    const bar = wrap.closest('.appbar');
    if (!moreMenu || !bar) return;
    const block = document.createElement('div');
    block.className = 'ns-inmenu ns-nmenu-in'; block.hidden = true;
    block.innerHTML = '<div class="menu-sep"></div>' + menu.innerHTML;
    moreMenu.append(block);
    const fit = () => {
      wrap.hidden = false; block.hidden = true;
      if (bar.scrollWidth > bar.clientWidth + 1) { wrap.hidden = true; block.hidden = false; set(false); }
    };
    fit();
    addEventListener('resize', fit);
    if (document.fonts) document.fonts.ready.then(fit);
  }
  const start = () => { mount(); mountNotice(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

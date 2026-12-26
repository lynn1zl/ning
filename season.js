/* 니니닝 시리즈 계절 콘셉트 (네 사이트 공용 · <head>에서 바로 실행)
   - 2027년 2월 말까지: 붉은 양의 해 · 파스텔 핑크 양 얼굴 로고 + Happy New Year
   - 2027년 3월부터: 원래 파란 토끼로 (이 파일은 아무것도 안 함)
   미리 보기: 주소 끝에 ?season=sheep · ?season=off */
(() => {
  const root = document.documentElement;
  const q = /[?&]season=(sheep|pink|off)\b/.exec(location.search);
  const now = new Date();
  const ym = now.getFullYear() * 100 + now.getMonth() + 1;
  let season = q ? q[1] : ym <= 202702 ? 'sheep' : 'off';
  if (!q && root.classList.contains('xmas')) season = 'off';
  if (season === 'off') return;
  root.classList.add('ns-pink', `ns-${season}`);

  const css = `
  html.ns-pink { --accent: #ec6f9f; --accent-press: #d9588a; --accent-soft: #fdeef4; }
  @media (prefers-color-scheme: dark) { html.ns-pink { --accent: #ff8fba; --accent-press: #ff76ab; --accent-soft: rgba(255, 143, 186, .15); } }
  html.ns-pink .brand-mark { background: linear-gradient(145deg, #ffc4da, #f594bd) !important; color: #fff; }
  html.ns-sheep .brand-mark svg { width: 26px; height: 26px; }
  /* 로고 옆 인사 (넓은 화면에서만) */
  html.ns-sheep .brand::after { content: 'Happy New Year'; margin-left: 2px; transform: rotate(-4deg) translateY(1px); font: 400 20px/1 'Chewy', 'Comic Sans MS', cursive; letter-spacing: .01em; color: var(--accent); white-space: nowrap; pointer-events: none; }
  @media (max-width: 1100px) { html.ns-sheep .brand::after { display: none; } }
  `;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.append(style);
  if (season === 'sheep' && matchMedia('(min-width: 1101px)').matches) {
    const f = document.createElement('link');
    f.rel = 'stylesheet'; f.href = 'https://fonts.googleapis.com/css2?family=Chewy&display=swap';
    document.head.append(f);
  }

  const BUNNY = '<ellipse cx="8.4" cy="7.2" rx="2.4" ry="5.6" transform="rotate(-12 8.4 7.2)"/><ellipse cx="15.6" cy="7.2" rx="2.4" ry="5.6" transform="rotate(12 15.6 7.2)"/><ellipse cx="12" cy="15.4" rx="7" ry="6.3"/><circle cx="9.4" cy="14.8" r="1" fill="#ec6f9f"/><circle cx="14.6" cy="14.8" r="1" fill="#ec6f9f"/>';
  const SHEEP = '<ellipse cx="4.7" cy="12.4" rx="3" ry="1.55" transform="rotate(-24 4.7 12.4)" fill="#ffc6dc"/><ellipse cx="19.3" cy="12.4" rx="3" ry="1.55" transform="rotate(24 19.3 12.4)" fill="#ffc6dc"/>'
    + '<ellipse cx="12" cy="14.3" rx="5.3" ry="6" fill="#ffedf4"/>'
    + '<g fill="#fff"><circle cx="8.1" cy="8.9" r="2.9"/><circle cx="12" cy="7.1" r="3.3"/><circle cx="15.9" cy="8.9" r="2.9"/><circle cx="9.9" cy="10.6" r="2.1"/><circle cx="14.1" cy="10.6" r="2.1"/><circle cx="12" cy="10.9" r="2"/></g>'
    + '<circle cx="9.8" cy="14.7" r=".95" fill="#b23a6b"/><circle cx="14.2" cy="14.7" r=".95" fill="#b23a6b"/>'
    + '<circle cx="8.3" cy="16.7" r="1.05" fill="#ffb3cf"/><circle cx="15.7" cy="16.7" r="1.05" fill="#ffb3cf"/>'
    + '<path d="M11.1 17.5q.9.8 1.8 0" fill="none" stroke="#b23a6b" stroke-width=".8" stroke-linecap="round"/>';
  const inner = season === 'sheep' ? SHEEP : BUNNY;
  const box = season === 'sheep' ? '1.3 3.3 21.4 19.4' : '0 0 24 24';
  const mark = `<svg viewBox="${box}" fill="#fff" aria-hidden="true">${inner}</svg>`;

  // 탭 아이콘도 같은 모양으로
  const iconBox = season === 'sheep' ? '-1.7 0.3 27.4 25.4' : '-2 -2 28 28';
  const favicon = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${iconBox}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc4da"/><stop offset="1" stop-color="#f594bd"/></linearGradient></defs><rect x="${iconBox.split(' ')[0]}" y="${iconBox.split(' ')[1]}" width="${iconBox.split(' ')[2]}" height="${iconBox.split(' ')[3]}" rx="${season === 'sheep' ? 6.8 : 7}" fill="url(#g)"/><g fill="#fff">${inner}</g></svg>`)}`;
  const setIcons = () => document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]').forEach((l) => { l.href = favicon; });
  setIcons();

  // 로고: 각 사이트가 그린 뒤에 바꿈
  const paint = () => { setIcons(); document.querySelectorAll('.brand-mark').forEach((el) => { el.innerHTML = mark; }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', paint); else paint();
  window.addEventListener('load', paint);
})();

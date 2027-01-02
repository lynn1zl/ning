'use strict';
(() => {
/* =========================================================
   아이콘 (니니닝! 시리즈 공통)
   ========================================================= */
const ICONS = {
  person: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c1.2-3.6 4-5.2 7-5.2s5.8 1.6 7 5.2"/>',
  note: '<rect x="4.5" y="3.5" width="15" height="17" rx="2.5"/><path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4"/>',
  image: '<rect x="4" y="5" width="16" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="m5 17 4.5-4.5 3 3L15 13l4 4"/>',
  layers: '<path d="m12 4 8 4-8 4-8-4 8-4Z"/><path d="m4 12 8 4 8-4M4 16l8 4 8-4"/>',
  type: '<path d="M4 7V5h16v2M12 5v14M9 19h6"/>',
  palette: '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.8 1.8-1.7 0-1.2-1-1.6-1-2.6 0-1 .8-1.7 1.8-1.7h2.2a3.7 3.7 0 0 0 3.7-3.7C20.5 6.6 16.7 3.5 12 3.5Z"/><circle cx="7.6" cy="11.3" r="1.1"/><circle cx="10.4" cy="7.6" r="1.1"/><circle cx="14.8" cy="7.8" r="1.1"/>',
  more: '<circle cx="5.5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="18.5" cy="12" r="1.3" fill="currentColor"/>',
  download: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  frame: '<path d="M8 4H5a1 1 0 0 0-1 1v3M16 4h3a1 1 0 0 1 1 1v3M8 20H5a1 1 0 0 1-1-1v-3M16 20h3a1 1 0 0 0 1-1v-3"/>',
  sticker: '<path d="M15.5 20H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v8.5z"/><path d="M20 15.5h-3a1.5 1.5 0 0 0-1.5 1.5v3"/>',
  trash: '<path d="M5 7h14M10 4h4M7 7l1 12.5a1.5 1.5 0 0 0 1.5 1.5h5a1.5 1.5 0 0 0 1.5-1.5L17 7"/>',
  grip: '<circle cx="9" cy="6" r="1.3" fill="currentColor"/><circle cx="15" cy="6" r="1.3" fill="currentColor"/><circle cx="9" cy="12" r="1.3" fill="currentColor"/><circle cx="15" cy="12" r="1.3" fill="currentColor"/><circle cx="9" cy="18" r="1.3" fill="currentColor"/><circle cx="15" cy="18" r="1.3" fill="currentColor"/>',
  up: '<path d="m6 15 6-6 6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  redo: '<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>',
};
const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const BUNNY = '<ellipse cx="8.4" cy="7.2" rx="2.4" ry="5.6" transform="rotate(-12 8.4 7.2)"/><ellipse cx="15.6" cy="7.2" rx="2.4" ry="5.6" transform="rotate(12 15.6 7.2)"/><ellipse cx="12" cy="15.4" rx="7" ry="6.3"/>';
const BRAND = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${BUNNY}<circle cx="9.4" cy="14.8" r="1" fill="#3182f6"/><circle cx="14.6" cy="14.8" r="1" fill="#3182f6"/></svg>`;

Object.assign(ICONS, {
  grid: '<rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="M4 12h16M12 4v16"/>',
  gujeol: '<path d="M9.2 4h5.6L20 9.2v5.6L14.8 20H9.2L4 14.8V9.2z"/><path d="M4 4l5.2 5.2M20 4l-5.2 5.2M4 20l5.2-5.2M20 20l-5.2-5.2"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  swap: '<path d="M7 7h11l-3-3M17 17H6l3 3"/>',
});

/* =========================================================
   기본값
   ========================================================= */
const BASE_W = 1200; // 카드 가로 픽셀 (세로는 프레임에 맞춰 늘어남)
const MAX_CELLS = 64;
const CELL_RATIOS = [['11', '1:1', 1], ['34', '3:4', 3 / 4], ['45', '4:5', 4 / 5], ['23', '2:3', 2 / 3], ['43', '4:3', 4 / 3], ['169', '16:9', 16 / 9]];
// 색 테마 [이름, 바탕, 칸 사이 선, 빈 칸, 글자]
const THEMES = [
  ['화이트', '#ffffff', '#ffffff', '#eceef2', '#191f28'],
  ['클라우드', '#f2f4f6', '#f2f4f6', '#ffffff', '#191f28'],
  ['크림', '#fbf6ec', '#fbf6ec', '#efe6d4', '#4a3b2a'],
  ['벚꽃', '#fff0f4', '#ffffff', '#ffdce6', '#8a3152'],
  ['라벤더', '#f3efff', '#ffffff', '#e3dafd', '#4b3a8c'],
  ['민트', '#ecfaf5', '#ffffff', '#d3f2e7', '#1f5e4a'],
  ['하늘', '#ebf4ff', '#ffffff', '#d4e6fd', '#1c3f73'],
  ['블랙', '#111114', '#111114', '#26262c', '#f2f4f6'],
  ['필름', '#1c1c20', '#f2f4f6', '#2e2e35', '#f2f4f6'],
];
const PATTERNS = [['none', '없음'], ['dots', '도트'], ['grid', '모눈'], ['check', '체크'], ['stripe', '사선'], ['heart', '하트'], ['star', '별']];
const FONTS = [
  ['고딕 · 돋움', [['Pretendard', '', '프리텐다드'], ['Paperlogy', 'https://cdn.jsdelivr.net/gh/fonts-archive/Paperlogy@d73efc3cd471a7faf198f39b1783b14da13dd7c4/subsets/Paperlogy-dynamic-subset.css', '페이퍼로지'], ['Noto Sans KR', 'Noto+Sans+KR:wght@400;500;700;900', '본고딕 (Noto Sans KR)'], ['Gothic A1', 'Gothic+A1:wght@400;600;800', '고딕 A1'], ['Gowun Dodum', 'Gowun+Dodum', '고운돋움'], ['Nanum Gothic', 'Nanum+Gothic:wght@400;700;800', '나눔고딕'], ['Orbit', 'Orbit', '오르빗']]],
  ['명조 · 바탕', [['Nanum Myeongjo', 'Nanum+Myeongjo:wght@400;700;800', '나눔명조'], ['Noto Serif KR', 'Noto+Serif+KR:wght@400;600;700', '본명조 (Noto Serif KR)'], ['Gowun Batang', 'Gowun+Batang:wght@400;700', '고운바탕'], ['Hahmlet', 'Hahmlet:wght@400;600;800', '함렛'], ['Song Myung', 'Song+Myung', '송명']]],
  ['디스플레이', [['Black Han Sans', 'Black+Han+Sans', '검은고딕'], ['Do Hyeon', 'Do+Hyeon', '도현'], ['Jua', 'Jua', '주아'], ['Dongle', 'Dongle:wght@400;700', '동글'], ['Chewy', 'Chewy', 'Chewy (영문)'], ['Bebas Neue', 'Bebas+Neue', 'Bebas Neue (영문)']]],
  ['손글씨', [['Gaegu', 'Gaegu:wght@400;700', '개구'], ['Hi Melody', 'Hi+Melody', '하이멜로디'], ['Nanum Pen Script', 'Nanum+Pen+Script', '나눔손글씨 펜'], ['Poor Story', 'Poor+Story', '푸어스토리'], ['Yeon Sung', 'Yeon+Sung', '연성']]],
];
const FONT_PARAM = {};
FONTS.forEach(([, l]) => l.forEach(([f, p]) => { FONT_PARAM[f] = p; }));

const uid = () => Math.random().toString(36).slice(2, 10);
const blankCell = () => ({ img: null, x: 50, y: 50, z: 1, label: '', genre: '', flip: false, br: 100, con: 100, sat: 100, op: 100 });
const ADJ = [['br', '밝기', 40, 160], ['con', '대비', 40, 160], ['sat', '채도', 0, 200], ['op', '투명도', 0, 100]];
function defaults() {
  return {
    v: 1,
    frame: { kind: 'grid', preset: '3x3', cols: 3, rows: 3, ratio: '11', feature: false },
    cells: Array.from({ length: 9 }, blankCell),
    title: { show: true, text: '', sub: '', pos: 'top', align: 'center', size: 56, font: 'Pretendard' },
    label: { show: 'below', size: 100, font: 'Pretendard', num: false },
    style: { theme: 0, bg: '#ffffff', gapColor: '#ffffff', empty: '#eceef2', ink: '#191f28', gap: 12, pad: 56, outer: false, outerW: 0, radius: 0,
      pattern: 'none', patFg: '#e5e8eb', patSize: 36 },
    centerHint: '최애존',
    stickers: [],
    scale: 2,
  };
}
function merge(def, src) {
  if (!src || typeof src !== 'object' || Array.isArray(def)) return src ?? def;
  const out = { ...def };
  for (const k of Object.keys(src)) out[k] = (def[k] && typeof def[k] === 'object' && !Array.isArray(def[k])) ? merge(def[k], src[k]) : src[k];
  return out;
}
function normalize(o) {
  const d = merge(defaults(), o || {});
  if (!Array.isArray(d.cells)) d.cells = [];
  d.cells = d.cells.map((c) => ({ ...blankCell(), ...(c || {}) }));
  // 예전 '바깥 테두리' 켜기 → 테두리 두께
  if (d.style.outer && !d.style.outerW) { d.style.outerW = d.style.gap || 12; }
  d.style.outer = false;
  return d;
}

/* =========================================================
   공용
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const getPath = (o, p) => p.split('.').reduce((a, k) => (a == null ? undefined : a[k]), o);
function setPath(o, p, v) { const ks = p.split('.'); const last = ks.pop(); ks.reduce((a, k) => a[k], o)[last] = v; }
const isMobile = () => matchMedia('(max-width: 900px)').matches;
const svgURI = (s) => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
function hexRGB(hex) { const n = parseInt(hex.replace('#', '').padEnd(6, '0').slice(0, 6), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function lum(hex) { return hexRGB(hex).map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0); }
const rgba = (hex, a) => `rgba(${hexRGB(hex).join(',')},${a})`;
const tint = (hex, t) => `rgb(${hexRGB(hex).map((c) => Math.round(c + (255 - c) * t)).join(',')})`;

/* =========================================================
   저장소 (이 브라우저의 IndexedDB에만 저장)
   ========================================================= */
let dbP = null;
function db() {
  if (!dbP) dbP = new Promise((res, rej) => {
    const r = indexedDB.open('frame-niniing', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
  return dbP;
}
async function dbGet(k) { const d = await db(); return new Promise((res, rej) => { const q = d.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); }
async function dbSet(k, v) { const d = await db(); return new Promise((res, rej) => { const t = d.transaction('kv', 'readwrite'); t.objectStore('kv').put(v, k); t.oncomplete = () => res(); t.onerror = () => rej(t.error); }); }

let state = defaults();
let IMG = {};          // 이미지 id → dataURL (상태와 따로 보관해서 되돌리기가 가벼움)
let loaded = false;

/* 이미지: 저장은 dataURL, 화면에는 blob URL */
const urlMap = {};
function imgURL(id) {
  if (!id || !IMG[id]) return '';
  if (!urlMap[id]) {
    try {
      const [h, b] = IMG[id].split(',');
      const mime = h.match(/:(.*?);/)[1];
      const bin = atob(b), arr = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      urlMap[id] = URL.createObjectURL(new Blob([arr], { type: mime }));
    } catch (e) { urlMap[id] = IMG[id]; }
  }
  return urlMap[id];
}
function readImage(file, max = 1800) {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onerror = rej;
    fr.onload = () => {
      const img = new Image();
      img.onerror = rej;
      img.onload = () => {
        const s = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        const keepAlpha = /png|webp|gif/.test(file.type);
        res(c.toDataURL(keepAlpha ? 'image/png' : 'image/jpeg', 0.92));
      };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  });
}
async function addImage(file, max) { const id = uid(); IMG[id] = await readImage(file, max); return id; }
function usedImages() {
  const ids = new Set([...state.cells.map((c) => c.img), ...(state.stickers || []).map((x) => x.img)].filter(Boolean));
  return Object.fromEntries(Object.entries(IMG).filter(([k]) => ids.has(k)));
}

/* 글꼴: 고를 때만 불러옴 */
const loadedFonts = new Set(['Pretendard']);
function ensureFont(f) {
  if (!f || loadedFonts.has(f) || !FONT_PARAM[f]) return;
  loadedFonts.add(f);
  const l = document.createElement('link');
  l.rel = 'stylesheet'; l.crossOrigin = 'anonymous';
  l.href = /^https:/.test(FONT_PARAM[f]) ? FONT_PARAM[f] : `https://fonts.googleapis.com/css2?family=${FONT_PARAM[f]}&display=swap`;
  l.onload = () => document.fonts && document.fonts.ready.then(() => render());
  document.head.appendChild(l);
}
const stack = (f) => `'${f}', 'Pretendard', -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif`;
/* 바탕 무늬 */
function patternSVG(kind, fg, s) {
  const h = s / 2;
  const shapes = {
    dots: `<circle cx='${h}' cy='${h}' r='${s * .1}' fill='${fg}'/>`,
    grid: `<path d='M${s} 0V${s}M0 ${s}H${s}' stroke='${fg}' stroke-width='${Math.max(1, s * .03)}' fill='none'/>`,
    check: `<rect width='${h}' height='${h}' fill='${fg}'/><rect x='${h}' y='${h}' width='${h}' height='${h}' fill='${fg}'/>`,
    stripe: `<path d='M-${h} ${h}L${h} -${h}M0 ${s}L${s} 0M${h} ${s + h}L${s + h} ${h}' stroke='${fg}' stroke-width='${s * .16}'/>`,
    heart: `<path transform='translate(${h} ${h * 1.05}) scale(${s / 64})' d='M0 8C-3-1-14-3-14 6C-14 12-6 17 0 21C6 17 14 12 14 6C14-3 3-1 0 8Z' fill='${fg}'/>`,
    star: `<path transform='translate(${h} ${h}) scale(${s / 64})' d='M0-14L3.6-4.6L14-4.3L5.8 1.9L8.6 12L0 6.2L-8.6 12L-5.8 1.9L-14-4.3L-3.6-4.6Z' fill='${fg}'/>`,
    wave: `<path d='M0 ${h}Q${s / 4} ${h - s * .18} ${h} ${h}T${s} ${h}' stroke='${fg}' stroke-width='${s * .06}' fill='none' stroke-linecap='round'/>`,
    plus: `<path d='M${h} ${h - s * .14}V${h + s * .14}M${h - s * .14} ${h}H${h + s * .14}' stroke='${fg}' stroke-width='${s * .06}' stroke-linecap='round'/>`,
  };
  return `<svg xmlns='http://www.w3.org/2000/svg' width='${s}' height='${s}' viewBox='0 0 ${s} ${s}'>${shapes[kind] || ''}</svg>`;
}
/* =========================================================
   프레임 모양
   ========================================================= */
const cellCount = (f = state.frame) => (f.kind === 'gujeol' ? 9 : Math.max(1, f.cols * f.rows - (f.feature && f.cols >= 2 && f.rows >= 2 ? 3 : 0)));
const cellAt = (i) => { while (state.cells.length <= i) state.cells.push(blankCell()); return state.cells[i]; };
const ratioOf = (id) => (CELL_RATIOS.find((r) => r[0] === id) || CELL_RATIOS[0])[2];
// 구절판: 가운데 팔각형 + 둘레 8칸 (0 = 가운데, 1부터 왼쪽 위에서 시계 방향). 좌표는 한 변 100 기준
const GJ_A = 27, GJ_B = 40, GJ_E = 30;
const GJ = (() => {
  const a = GJ_A, b = GJ_B, e = GJ_E, A = 100 - a, B = 100 - b, E = 100 - e;
  return [
    { name: '가운데', pts: [[b, a], [B, a], [A, b], [A, B], [B, A], [b, A], [a, B], [a, b]] },
    { name: '왼쪽 위', pts: [[0, 0], [e, 0], [b, a], [a, b], [0, e]] },
    { name: '위', pts: [[e, 0], [E, 0], [B, a], [b, a]] },
    { name: '오른쪽 위', pts: [[E, 0], [100, 0], [100, e], [A, b], [B, a]] },
    { name: '오른쪽', pts: [[100, e], [100, E], [A, B], [A, b]] },
    { name: '오른쪽 아래', pts: [[100, E], [100, 100], [E, 100], [B, A], [A, B]] },
    { name: '아래', pts: [[E, 100], [e, 100], [b, A], [B, A]] },
    { name: '왼쪽 아래', pts: [[e, 100], [0, 100], [0, E], [a, B], [b, A]] },
    { name: '왼쪽', pts: [[0, E], [0, e], [a, b], [a, B]] },
  ].map((c) => {
    const xs = c.pts.map((p) => p[0]), ys = c.pts.map((p) => p[1]);
    const l = Math.min(...xs), t = Math.min(...ys), r = Math.max(...xs), bt = Math.max(...ys);
    // 이름표 자리: 꼭짓점 평균 (무게중심에 가깝게)
    const cx = xs.reduce((s, v) => s + v, 0) / xs.length, cy = ys.reduce((s, v) => s + v, 0) / ys.length;
    return { ...c, l, t, w: r - l, h: bt - t, cx, cy, clip: `polygon(${c.pts.map(([x, y]) => `${((x - l) / (r - l) * 100).toFixed(3)}% ${((y - t) / (bt - t) * 100).toFixed(3)}%`).join(',')})` };
  });
})();
// 이름표 글: 장르(작게) + 이름
const hasLb = (c) => !!((c.genre || '').trim() || (c.label || '').trim());
const lbHTML = (c) => `${(c.genre || '').trim() ? `<small class="lb-g">${esc(c.genre)}</small>` : ''}${(c.label || '').trim() ? `<span class="lb-n">${esc(c.label)}</span>` : ''}`;
// 구절판 이름표 자리: 얼굴을 가리지 않게 칸의 바깥쪽 가장자리에 [x, y, 가로 기준, 세로 기준, 최대 폭] (%)
const GJ_LB = [[50, 100 - GJ_A - 3, -50, -100, 40], [13, 13, -50, -50, 24], [50, 3.5, -50, 0, 34], [87, 13, -50, -50, 24], [96.5, 50, -100, -50, 24],
  [87, 87, -50, -50, 24], [50, 96.5, -50, -100, 34], [13, 87, -50, -50, 24], [3.5, 50, 0, -50, 24]];
const cellName = (i) => (state.frame.kind === 'gujeol' ? GJ[i].name : `${i + 1}번`);

const card = $('#card');
const PIC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6v12M6 12h12"/></svg>';
const picHTML = (u, x, y, z, c = {}) => {
  const f = [(c.br ?? 100) !== 100 ? `brightness(${c.br}%)` : '', (c.con ?? 100) !== 100 ? `contrast(${c.con}%)` : '', (c.sat ?? 100) !== 100 ? `saturate(${c.sat}%)` : ''].filter(Boolean).join(' ');
  return `<img class="pic" src="${u}" alt="" draggable="false" style="object-position:${x}% ${y}%;transform-origin:${x}% ${y}%;transform:scale(${c.flip ? -(z || 1) : (z || 1)}, ${z || 1})${f ? `;filter:${f}` : ''}${(c.op ?? 100) !== 100 ? `;opacity:${c.op / 100}` : ''}">`;
};
function dims() { return { W: card.offsetWidth || BASE_W, H: card.offsetHeight || BASE_W }; }

function cellInner(i, fs) {
  const c = cellAt(i), u = imgURL(c.img);
  const num = state.label.num ? `<span class="c-num">${i + 1}</span>` : '';
  const hintTxt = state.frame.kind === 'gujeol' && i === 0 && state.centerHint ? `<b>${esc(state.centerHint)}</b>` : '';
  return (u ? `<div class="im" data-img="c${i}">${picHTML(u, c.x, c.y, c.z, c)}</div>`
    : `<div class="empty" data-pick="c${i}"><span class="ph-hint">${hintTxt}${PIC}</span></div>`) + num;
}
const grip = (i) => `<span class="c-grip stk-ui" data-grip="${i}" title="끌어서 다른 칸과 자리 바꾸기">${icon('grip')}</span>`;

function render() {
  const f = state.frame, st = state.style, T = state.title, L = state.label;
  ensureFont(T.font); ensureFont(L.font);
  const W = BASE_W, pad = st.pad, gap = st.gap, inner = W - pad * 2;
  card.removeAttribute('style');
  card.style.width = W + 'px';
  const bg = st.pattern !== 'none' ? `${svgURI(patternSVG(st.pattern, st.patFg, st.patSize))} 0 0/${st.patSize}px ${st.patSize}px, ${st.bg}` : st.bg;
  const sub = rgba(st.ink, .55);
  Object.entries({ '--bg': st.bg, '--ink': st.ink, '--sub': sub, '--empty': st.empty, '--gapc': st.gapColor, '--gap': gap + 'px', '--pad': pad + 'px',
    '--rad': st.radius + 'px', '--fT': stack(T.font), '--fL': stack(L.font), '--tsz': T.size + 'px', '--talign': T.align,
    '--hint': lum(st.empty) > .5 ? 'rgba(0,0,0,.28)' : 'rgba(255,255,255,.4)' }).forEach(([k, v]) => card.style.setProperty(k, v));
  card.className = `k-${f.kind} lb-${L.show}${st.outerW > 0 ? ' outer' : ''}`;
  card.style.setProperty('--ow', (st.outerW || 0) + 'px');

  const n = cellCount();
  const hasTitle = T.show && (T.text.trim() || T.sub.trim());
  const head = hasTitle ? `<header class="ttl" data-go="text">${T.text.trim() ? `<h1>${esc(T.text)}</h1>` : ''}${T.sub.trim() ? `<p>${esc(T.sub)}</p>` : ''}</header>` : '';
  let body = '';
  if (f.kind === 'gujeol') {
    const S = inner - (st.outer ? 0 : 0);
    const lfs = Math.round(S * 0.03 * L.size / 100);
    const sw = (gap / S * 100).toFixed(3);
    const lines = `<svg class="gj-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <polygon points="${GJ[0].pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${st.gapColor}" stroke-width="${sw}" stroke-linejoin="round"/>
      ${[[GJ_E, 0, GJ_B, GJ_A], [100 - GJ_E, 0, 100 - GJ_B, GJ_A], [100, GJ_E, 100 - GJ_A, GJ_B], [100, 100 - GJ_E, 100 - GJ_A, 100 - GJ_B], [100 - GJ_E, 100, 100 - GJ_B, 100 - GJ_A], [GJ_E, 100, GJ_B, 100 - GJ_A], [0, 100 - GJ_E, GJ_A, 100 - GJ_B], [0, GJ_E, GJ_A, GJ_B]]
        .map(([a, b, c, d]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${st.gapColor}" stroke-width="${sw}"/>`).join('')}
      ${st.outerW > 0 ? `<rect x="0" y="0" width="100" height="100" fill="none" stroke="${st.gapColor}" stroke-width="${(st.outerW / S * 200).toFixed(3)}"/>` : ''}
    </svg>`;
    body = `<div class="gj" style="width:${S}px;height:${S}px">${GJ.map((g, i) => `<div class="cell gj-c" data-drop="c${i}" data-i="${i}" style="left:${g.l}%;top:${g.t}%;width:${g.w}%;height:${g.h}%;clip-path:${g.clip};-webkit-clip-path:${g.clip}">${cellInner(i)}</div>`).join('')}
      ${lines}
      ${L.show !== 'none' ? GJ.map((g, i) => { const c = cellAt(i); if (!hasLb(c)) return ''; const [x, y, ax, ay, mw] = GJ_LB[i]; return `<span class="gj-lb ${L.show === 'over' && c.img ? 'on-img' : 'tag'}" style="left:${x}%;top:${y}%;--ax:${ax}%;--ay:${ay}%;max-width:${mw}%;font-size:${lfs}px">${lbHTML(c)}</span>`; }).join('') : ''}
      ${GJ.map((g, i) => (cellAt(i).img || n > 1 ? `<span class="gj-grip" style="left:${g.cx}%;top:${i === 0 ? GJ_A + 8 : g.cy}%">${grip(i)}</span>` : '')).join('')}
    </div>`;
  } else {
    const feat = f.feature && f.cols >= 2 && f.rows >= 2;
    const cw = (inner - (st.outerW || 0) * 2 - gap * (f.cols - 1)) / f.cols;
    const lfs = Math.max(13, Math.round(Math.min(cw * 0.1, 40) * L.size / 100));
    const r = ratioOf(f.ratio);
    let cells = '';
    const anyLabel = state.cells.slice(0, n).some(hasLb);
    const anyGenre = state.cells.slice(0, n).some((c) => (c.genre || '').trim()) && state.cells.slice(0, n).some((c) => (c.label || '').trim());
    for (let i = 0; i < n; i++) {
      const c = cellAt(i), big = feat && i === 0;
      const lb = L.show !== 'none' && hasLb(c) ? `<figcaption style="font-size:${big ? lfs * 1.3 : lfs}px">${L.show === 'below' && anyGenre && !(c.genre || '').trim() ? '<small class="lb-g nil">&nbsp;</small>' : ''}${lbHTML(c)}</figcaption>` : (L.show === 'below' && anyLabel ? `<figcaption class="nil" style="font-size:${lfs}px">&nbsp;</figcaption>` : '');
      cells += `<figure class="cell${big ? ' big' : ''}" data-drop="c${i}" data-i="${i}"><div class="box"${big ? '' : ` style="aspect-ratio:${r}"`}>${cellInner(i)}${n > 1 ? grip(i) : ''}</div>${lb}</figure>`;
    }
    body = `<div class="grid" style="grid-template-columns:repeat(${f.cols},minmax(0,1fr));${L.show !== 'below' || st.outerW > 0 ? `background:${st.gapColor}` : ''}">${cells}</div>`;
  }
  const frameBox = `<div class="frm">${body}</div>`;
  card.innerHTML = `<div class="bg" style="background:${bg.replace(/"/g, '&quot;')}"></div><div class="content">${T.pos === 'bottom' ? frameBox + head : head + frameBox}</div>`;
  if (typeof renderStickers === 'function') renderStickers();
  cswapPaint();
  fit();
}

/* =========================================================
   화면 맞춤 · 확대
   ========================================================= */
const stage = $('#stage'), stageInner = $('#stage-inner'), scaler = $('#scaler');
let zoom = 'fit';
function fit() {
  const w = card.offsetWidth, h = card.offsetHeight;
  if (!w) return;
  const pad = isMobile() ? 32 : 72;
  const s = zoom === 'fit' ? Math.min(1, (stage.clientWidth - pad) / w, (stage.clientHeight - pad - (isMobile() ? 40 : 70)) / h) : zoom;
  scaler.style.transform = `scale(${s})`;
  stageInner.style.width = (w * s) + 'px';
  stageInner.style.height = (h * s) + 'px';
  $('#zoom-val').textContent = Math.round(s * 100) + '%';
}
$('#hud').addEventListener('click', (e) => {
  const b = e.target.closest('[data-zoom]'); if (!b) return;
  const cur = parseFloat($('#zoom-val').textContent) / 100;
  const steps = [.25, .33, .5, .67, .75, .9, 1, 1.25, 1.5];
  if (b.dataset.zoom === 'fit') zoom = 'fit';
  if (b.dataset.zoom === 'in') zoom = steps.find((s) => s > cur + .005) || 1.5;
  if (b.dataset.zoom === 'out') zoom = [...steps].reverse().find((s) => s < cur - .005) || .25;
  fit();
});
new ResizeObserver(() => fit()).observe(stage);
/* =========================================================
   설정 패널
   ========================================================= */
const UI = {
  head: (t) => `<div class="pane-head"><h2>${t}</h2></div>`, // 탭 제목만 (설명 문구 없이)
  secSw: (k, label) => `<input type="checkbox" class="switch sec-sw" data-k="${k}" aria-label="${label}" title="${label}">`,
  textSw: (label, k, sk, ph = '') => `<div class="row stack sw-field" data-sw="${sk}"><div class="row-top"><span class="row-label">${label}</span><input type="checkbox" class="switch sm" data-k="${sk}" aria-label="${label} 보이기" title="카드에 보이기"></div><input class="input" type="text" data-k="${k}" placeholder="${esc(ph)}" autocapitalize="off" spellcheck="false"></div>`,
  areaSw: (label, k, sk, rows = 2, ph = '') => `<div class="row stack sw-field" data-sw="${sk}"><div class="row-top"><span class="row-label">${label}</span><input type="checkbox" class="switch sm" data-k="${sk}" aria-label="${label} 보이기" title="카드에 보이기"></div><textarea class="input" rows="${rows}" data-k="${k}" placeholder="${esc(ph)}"></textarea></div>`,
  sec: (title, body, foot = '', right = '') => `<div class="section-title"><span>${title}</span>${right}</div><div class="section">${body}</div>`, // 섹션 아래 설명은 넣지 않음
  text: (label, k, ph = '') => `<div class="row stack"><span class="row-label">${label}</span><input class="input" type="text" data-k="${k}" placeholder="${esc(ph)}"></div>`,
  area: (label, k, rows = 4, ph = '') => `<div class="row stack">${label ? `<span class="row-label">${label}</span>` : ''}<textarea class="input" rows="${rows}" data-k="${k}" placeholder="${esc(ph)}"></textarea></div>`,
  slider: (label, k, min, max, step = 1, unit = '') => `<div class="row stack"><div class="row-top"><span class="row-label">${label}</span><span class="val" data-unit="${unit}"></span></div><input type="range" class="slider" min="${min}" max="${max}" step="${step}" data-k="${k}" aria-label="${label}"></div>`,
  sw: (label, k, sub = '') => `<label class="row"><span class="row-label">${label}${sub ? `<small>${sub}</small>` : ''}</span><input type="checkbox" class="switch" data-k="${k}"></label>`,
  seg: (label, k, opts, num = false) => `<div class="row"><span class="row-label">${label}</span><div class="seg" data-seg="${k}"${num ? ' data-num' : ''}>${opts.map(([v, t]) => `<button type="button" data-v="${v}">${t}</button>`).join('')}</div></div>`,
  color: (label, k) => `<div class="row"><span class="row-label">${label}</span><label class="color-btn"><span class="swatch"><i></i></span><span class="hex"></span><input type="color" data-k="${k}" aria-label="${label}"></label></div>`,
  font: (label, k, sub) => `<div class="row stack"><span class="row-label">${label}<small>${sub}</small></span><select class="select wide" data-k="${k}">${FONTS.map(([gname, l]) => `<optgroup label="${gname}">${l.map(([f, , n]) => `<option value="${f}">${n}</option>`).join('')}</optgroup>`).join('')}</select></div>`,
};
const PANES = [
  { id: 'frame', icon: 'grid', label: '프레임', html: () => `${UI.head('프레임')}
    <div class="section-title"><span>① 종류</span></div><div class="section"><div class="kind-tiles" id="kind-tiles"></div></div>
    <div id="grid-opts">
      <div class="section-title"><span>② 칸 개수</span><b class="sec-val" id="gp-val"></b></div>
      <div class="section"><div class="gp-wrap"><div class="gp" id="gp" role="grid" aria-label="칸 개수 고르기"></div></div><p class="pane-note">가로 · 세로로 원하는 만큼 눌러서 골라요.</p></div>
      <div class="section-title"><span>③ 배치</span></div><div class="section"><div class="tiles lay-tiles" id="lay-tiles"></div></div>
      <div class="section-title"><span>④ 칸 모양</span></div><div class="section"><div class="tiles ratio-tiles" id="ratio-tiles"></div></div>
    </div>
    <div id="gj-opts">${UI.sec('② 가운데 안내 글자', UI.text('', 'centerHint', '최애존') + '<p class="pane-note">빈 칸일 때만 보이고, 이미지로 저장할 때는 빠져요.</p>')}</div>
    ${UI.sec('여백 · 간격', UI.slider('바깥 여백', 'style.pad', 0, 200, 2, 'px') + UI.slider('칸 사이 간격', 'style.gap', 0, 60, 1, 'px') + UI.slider('테두리 두께', 'style.outerW', 0, 60, 1, 'px') + UI.slider('모서리 둥글기', 'style.radius', 0, 60, 1, 'px') + '<p class="pane-note">간격 · 테두리 색은 ‘색’ 탭의 ‘칸 사이 선’에서 바꿔요.</p>')}
    ${UI.sec('저장 화질', UI.seg('배율', 'scale', [['1', '1×'], ['2', '2×'], ['3', '3×']], true))}` },
  { id: 'photos', icon: 'image', label: '사진', html: () => `${UI.head('사진')}
    <div class="picks" style="padding:2px 2px 12px"><button type="button" class="chip" data-act="multi"><span data-icon="plus"></span>여러 장 한 번에 넣기</button><button type="button" class="chip" data-act="c-clear"><span data-icon="trash"></span>사진 모두 지우기</button></div>
    <div class="section-title"><span id="c-count"></span></div><div class="section" id="c-list"></div>` },
  { id: 'text', icon: 'type', label: '글자', html: () => `${UI.head('글자')}
    ${UI.sec('제목', UI.text('제목', 'title.text', '예) 나의 최애들') + UI.text('부제목', 'title.sub', '예) @아이디 · 2027') + UI.seg('위치', 'title.pos', [['top', '위'], ['bottom', '아래']]) + UI.seg('정렬', 'title.align', [['left', '왼쪽'], ['center', '가운데'], ['right', '오른쪽']]) + UI.slider('크기', 'title.size', 24, 120, 1, 'px') + UI.font('제목 글꼴', 'title.font', '제목 · 부제목'), '', UI.secSw('title.show', '제목 보이기'))}
    ${UI.sec('이름표', UI.seg('표시', 'label.show', [['below', '사진 아래'], ['over', '사진 위'], ['none', '숨김']]) + UI.slider('크기', 'label.size', 50, 200, 1, '%') + UI.sw('칸 번호', 'label.num', '칸 왼쪽 위에 1, 2, 3… 순위 번호를 넣어요') + UI.font('이름표 글꼴', 'label.font', '사진마다 적는 장르 · 이름') + '<p class="pane-note">장르와 이름은 ‘사진’ 탭에서 칸마다 적어요.</p>')}` },
  { id: 'color', icon: 'palette', label: '색', html: () => `${UI.head('색')}
    <div class="section-title"><span>테마</span></div><div class="section"><div class="tiles th-tiles" id="th-tiles"></div></div>
    ${UI.sec('색', UI.color('바탕', 'style.bg') + UI.color('칸 사이 선 · 테두리', 'style.gapColor') + UI.color('빈 칸', 'style.empty') + UI.color('글자', 'style.ink'))}
    <div class="section-title"><span>바탕 무늬</span></div><div class="section"><div class="tiles pats" id="pat-tiles"></div><div id="pat-opts">${UI.color('무늬 색', 'style.patFg')}${UI.slider('무늬 크기', 'style.patSize', 16, 96, 2, 'px')}</div></div>
` },
  { id: 'deco', icon: 'sticker', label: '스티커', html: () => `${UI.head('스티커')}
    <div class="section-title"><span>기본 스티커</span></div><div class="section"><div class="stk-lib" id="stk-lib"></div></div>
    <div class="section-title"><span>올린 스티커</span></div><div class="section" id="stk-list"></div>
    <div class="picks" style="padding:10px 2px 0"><button type="button" class="chip" data-act="stk-add"><span data-icon="plus"></span>사진으로 스티커 만들기</button></div>` },
];

const panelScroll = $('#panel-scroll'), rail = $('#rail'), app = $('#app');
panelScroll.innerHTML = PANES.map((p) => `<section class="pane" data-pane="${p.id}">${p.html()}</section>`).join('');
rail.innerHTML = PANES.map((p) => `<button type="button" class="rail-item" data-pane="${p.id}">${icon(p.icon)}<span>${p.label}</span></button>`).join('');
$('.brand-mark').innerHTML = BRAND;
$('#btn-more').innerHTML = icon('more');
$('[data-zoom="out"]').innerHTML = icon('minus');
$('[data-zoom="in"]').innerHTML = icon('plus');
const paintIcons = (root = document) => $$('[data-icon]', root).forEach((el) => { if (!el.firstChild) el.innerHTML = icon(el.dataset.icon); });
paintIcons();

let curPane = 'frame';
function setPane(id, user) {
  if (user && isMobile()) {
    if (curPane === id && app.classList.contains('sheet-open')) { app.classList.remove('sheet-open'); return; }
    app.classList.add('sheet-open');
  }
  if (curPane !== id) panelScroll.scrollTop = 0;
  curPane = id;
  $$('.rail-item').forEach((b) => b.classList.toggle('on', b.dataset.pane === id));
  $$('.pane').forEach((p) => p.classList.toggle('on', p.dataset.pane === id));
  setTimeout(fit, 340);
}
rail.addEventListener('click', (e) => { const b = e.target.closest('.rail-item'); if (b) setPane(b.dataset.pane, true); });
$('#sheet-handle').addEventListener('click', () => { app.classList.remove('sheet-open'); setTimeout(fit, 340); });
card.addEventListener('click', (e) => {
  if (dragged) { dragged = false; return; }
  if (e.target.closest('.c-grip')) return;
  const im = e.target.closest('[data-img], [data-pick]');
  if (im) { openPickMenu(im.dataset.img || im.dataset.pick, im); return; }
  const go = e.target.closest('[data-go]'); if (go) setPane(go.dataset.go, true);
});

/* ---------- 미리보기에서 사진 맞추기: 끌면 위치, 휠은 확대 ---------- */
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const cellIdx = (t) => +String(t).slice(1);
function syncImgInputs(t) {
  const i = cellIdx(t), c = cellAt(i);
  const el = $(`#panel [data-k="cells.${i}.z"]`); if (el) syncControl(el);
  const th = $$('#c-list .gthumb')[i]; if (th) th.style.backgroundPosition = `${c.x}% ${c.y}%`;
}
let drag = null, dragged = false;
card.addEventListener('pointerdown', (e) => {
  if (e.target.closest('.c-grip')) return;
  const el = e.target.closest('[data-img]'); if (!el || e.button !== 0) return;
  const c = cellAt(cellIdx(el.dataset.img));
  const r = el.getBoundingClientRect();
  drag = { t: el.dataset.img, c, sx: e.clientX, sy: e.clientY, x0: c.x, y0: c.y, w: r.width, h: r.height, moved: false };
  e.preventDefault();
});
addEventListener('pointermove', (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
  if (!drag.moved && Math.hypot(dx, dy) < 4) return;
  drag.moved = true; card.style.cursor = 'grabbing';
  const z = drag.c.z || 1;
  drag.c.x = Math.round(clamp(drag.x0 - (drag.c.flip ? -dx : dx) / drag.w * 100 / z * 1.6, 0, 100));
  drag.c.y = Math.round(clamp(drag.y0 - dy / drag.h * 100 / z * 1.6, 0, 100));
  schedule();
});
addEventListener('pointerup', () => {
  if (!drag) return;
  if (drag.moved) { dragged = true; syncImgInputs(drag.t); setTimeout(() => { dragged = false; }, 0); }
  card.style.cursor = ''; drag = null;
});
card.addEventListener('wheel', (e) => {
  const el = e.target.closest('[data-img]'); if (!el) return;
  e.preventDefault();
  const c = cellAt(cellIdx(el.dataset.img));
  c.z = +clamp((c.z || 1) * Math.exp(-e.deltaY * .0015), 1, 4).toFixed(2);
  syncImgInputs(el.dataset.img); schedule();
}, { passive: false });

/* ---------- 칸 자리 바꾸기: ⠿ 손잡이를 끌어 다른 칸 위에 놓기 ---------- */
var cswap = null;
function cswapPaint() {
  if (!cswap) return;
  $$('.cell', card).forEach((x) => { const i = +x.dataset.i; x.classList.toggle('swap-from', i === cswap.from); x.classList.toggle('swap-to', i === cswap.to && cswap.to !== cswap.from); });
}
card.addEventListener('pointerdown', (e) => {
  const gp = e.target.closest('.c-grip'); if (!gp) return;
  e.preventDefault(); e.stopPropagation();
  const from = +gp.dataset.grip, c0 = cellAt(from), u0 = imgURL(c0.img);
  const ghost = document.createElement('div');
  ghost.className = 'g-ghost';
  ghost.innerHTML = `<b>${state.frame.kind === 'gujeol' ? '' : from + 1}</b>${esc([c0.genre, c0.label].filter((x) => (x || '').trim()).join(' · '))}`;
  if (u0) ghost.style.backgroundImage = `url("${u0}")`;
  Object.assign(ghost.style, { left: `${e.clientX}px`, top: `${e.clientY}px` });
  document.body.append(ghost);
  cswap = { from, ghost, to: null };
  cswapPaint();
}, true);
addEventListener('pointermove', (e) => {
  if (!cswap) return;
  cswap.ghost.style.left = `${e.clientX}px`; cswap.ghost.style.top = `${e.clientY}px`;
  // 구절판은 칸이 서로 겹친 사각형이라, 모양(clip-path) 안에 든 칸을 찾음
  const hits = document.elementsFromPoint(e.clientX, e.clientY).map((x) => x.closest && x.closest('#card .cell')).filter(Boolean);
  const tgt = state.frame.kind === 'gujeol' ? gjHit(e.clientX, e.clientY) : (hits[0] ? +hits[0].dataset.i : null);
  cswap.to = tgt;
  cswapPaint();
});
function gjHit(x, y) {
  const box = $('.gj', card); if (!box) return null;
  const r = box.getBoundingClientRect();
  const px = (x - r.left) / r.width * 100, py = (y - r.top) / r.height * 100;
  const inside = (pts) => { let o = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) o = !o; } return o; };
  const k = GJ.findIndex((g) => inside(g.pts));
  return k < 0 ? null : k;
}
const cswapEnd = () => {
  if (!cswap) return;
  const { from, to, ghost } = cswap; cswap = null;
  ghost.remove();
  $$('.cell', card).forEach((x) => x.classList.remove('swap-from', 'swap-to'));
  if (to == null || to < 0 || to === from) return;
  const a = cellAt(from), b = cellAt(to);
  state.cells[from] = b; state.cells[to] = a;
  renderCells(); schedule();
  toast(`${cellName(from)} 칸과 ${cellName(to)} 칸을 바꿨어요`);
};
addEventListener('pointerup', cswapEnd);
addEventListener('pointercancel', cswapEnd);
/* ---------- 목록 ---------- */
const adjOpen = new Set();
document.addEventListener('toggle', (e) => { const d = e.target; if (d.classList && d.classList.contains('adj')) { if (d.open) adjOpen.add(+d.dataset.i); else adjOpen.delete(+d.dataset.i); } }, true);
function renderCells() {
  const n = cellCount();
  $('#c-count').textContent = `사진 ${state.cells.slice(0, n).filter((c) => c.img).length} / ${n}`;
  $('#c-list').innerHTML = Array.from({ length: n }, (_, i) => {
    const c = cellAt(i), u = imgURL(c.img);
    return `<div class="gitem" data-drop-row="c${i}">
      <button type="button" class="gthumb" data-pick="c${i}" style="${u ? `background-image:url(&quot;${u}&quot;);background-position:${c.x}% ${c.y}%` : ''}" aria-label="${cellName(i)} 칸 사진 넣기">${u ? '' : icon('image')}</button>
      <div class="gfields">
        <div class="ghead"><span class="gnum">${cellName(i)}${state.frame.kind === 'gujeol' && i === 0 ? ' · 최애' : ''}</span>${u ? `<span class="lbtns"><button type="button" class="icon-btn sm${c.flip ? ' on' : ''}" data-act="c-flip" data-i="${i}" aria-label="좌우 반전" title="좌우 반전">${icon('swap')}</button><button type="button" class="icon-btn sm danger" data-act="c-del" data-i="${i}" aria-label="사진 지우기">${icon('trash')}</button></span>` : ''}</div>
        <div class="lb-in"><input class="input sm" type="text" data-k="cells.${i}.genre" placeholder="장르 (선택)" aria-label="장르"><input class="input sm" type="text" data-k="cells.${i}.label" placeholder="이름 (선택)" aria-label="이름"></div>
        ${u ? `<div class="gpos"><span>확대</span><input type="range" class="slider" min="1" max="4" step="0.01" data-k="cells.${i}.z" aria-label="확대"></div>
        <details class="adj" data-i="${i}"${adjOpen.has(i) ? ' open' : ''}><summary>사진 보정${ADJ.some(([k]) => (c[k] ?? 100) !== 100) ? '<i class="adj-dot"></i>' : ''}</summary>
          <div class="gpos">${ADJ.map(([k, n, mn, mx]) => `<span>${n}</span><input type="range" class="slider" min="${mn}" max="${mx}" step="1" data-k="cells.${i}.${k}" aria-label="${n}">`).join('')}</div>
          <button type="button" class="link-btn adj-reset" data-act="adj-reset" data-i="${i}">처음대로</button></details>` : ''}
      </div></div>`;
  }).join('');
  syncIn($('#c-list'));
}
const GP_MAX = 8;
const gjSVG = () => `<svg viewBox="0 0 100 100" aria-hidden="true">${GJ.map((g, i) => `<polygon points="${g.pts.map((q) => q.join(',')).join(' ')}"${i === 0 ? ' class="c0"' : ''}/>`).join('')}</svg>`;
function gridPV(c, r, feat, ar = 1) {
  const cells = [];
  for (let y = 0; y < r; y++) for (let x = 0; x < c; x++) {
    if (feat && ((x === 1 && y === 0) || (x === 0 && y === 1) || (x === 1 && y === 1))) continue;
    const big = feat && x === 0 && y === 0;
    cells.push(`<i class="${big ? 'c0' : ''}" style="grid-column:${x + 1} / span ${big ? 2 : 1};grid-row:${y + 1} / span ${big ? 2 : 1}"></i>`);
  }
  return `<span class="fr-g" style="grid-template-columns:repeat(${c},1fr);grid-template-rows:repeat(${r},1fr);aspect-ratio:${c * ar}/${r}">${cells.join('')}</span>`;
}
function renderFrame() {
  const f = state.frame, isG = f.kind === 'grid';
  $('#kind-tiles').innerHTML = [
    ['grid', '바둑판', '칸 수를 마음대로', `<span class="fr-pv">${gridPV(3, 3, false)}</span>`],
    ['gujeol', '구절판', '가운데 최애 + 둘레 8칸', `<span class="fr-pv">${gjSVG()}</span>`],
  ].map(([k, n, sub, pv]) => `<button type="button" class="kind-tile${f.kind === k ? ' on' : ''}" data-act="kind" data-k="${k}" aria-pressed="${f.kind === k}">${pv}<span class="kt-txt"><b>${n}</b><small>${sub}</small></span></button>`).join('');
  $('#grid-opts').hidden = !isG;
  $('#gj-opts').hidden = isG;
  if (isG) {
    let h = '';
    for (let r = 1; r <= GP_MAX; r++) for (let c = 1; c <= GP_MAX; c++) h += `<button type="button" class="gp-c${c <= f.cols && r <= f.rows ? ' on' : ''}" data-act="gp" data-c="${c}" data-r="${r}" aria-label="${c} × ${r}"></button>`;
    $('#gp').innerHTML = h;
    $('#gp-val').textContent = `가로 ${f.cols} × 세로 ${f.rows} · ${cellCount()}칸`;
    const canFeat = f.cols >= 2 && f.rows >= 2;
    if (!canFeat && f.feature) f.feature = false;
    $('#lay-tiles').innerHTML = [[false, '모두 같게'], [true, '첫 칸 크게']].map(([v, n]) => `<button type="button" class="tile${!!f.feature === v ? ' on' : ''}" data-act="feat" data-v="${v}"${v && !canFeat ? ' disabled title="가로 · 세로가 2칸 이상일 때 쓸 수 있어요"' : ''}><span class="fr-pv">${gridPV(Math.max(f.cols, v ? 2 : 1), Math.max(f.rows, v ? 2 : 1), v && canFeat)}</span><span>${n}</span></button>`).join('');
    $('#ratio-tiles').innerHTML = CELL_RATIOS.map(([id, n, ar]) => { const w = ar >= 1 ? 30 : Math.round(30 * ar), hh = ar >= 1 ? Math.round(30 / ar) : 30; return `<button type="button" class="tile${f.ratio === id ? ' on' : ''}" data-act="ratio" data-v="${id}"><span class="fr-pv"><i class="rt" style="width:${w}px;height:${hh}px"></i></span><span>${n}</span></button>`; }).join('');
  }
  syncIn($('#gj-opts'));
}
// 칸 개수 고르기: 마우스를 올리면 고를 범위를 미리 보여 줌
document.addEventListener('pointerover', (e) => {
  const b = e.target.closest && e.target.closest('.gp-c'); const gp = $('#gp'); if (!gp) return;
  if (!b) { if (!gp.matches(':hover')) { gp.classList.remove('hov'); gp.querySelectorAll('.hv').forEach((x) => x.classList.remove('hv')); $('#gp-val').textContent = `가로 ${state.frame.cols} × 세로 ${state.frame.rows} · ${cellCount()}칸`; } return; }
  const c = +b.dataset.c, r = +b.dataset.r;
  gp.classList.add('hov');
  gp.querySelectorAll('.gp-c').forEach((x) => x.classList.toggle('hv', +x.dataset.c <= c && +x.dataset.r <= r));
  $('#gp-val').textContent = `가로 ${c} × 세로 ${r} · ${c * r}칸`;
});
function renderColor() {
  const st = state.style;
  $('#th-tiles').innerHTML = THEMES.map(([n, bg, gp, em, ink], i) => `<button type="button" class="tile${st.theme === i ? ' on' : ''}" data-act="theme" data-t="${i}"><span class="th-pv" style="background:${bg}"><i style="background:${em};outline:2px solid ${gp}"></i><i style="background:${em};outline:2px solid ${gp}"></i><i style="background:${em};outline:2px solid ${gp}"></i><b style="background:${ink}"></b></span><span>${n}</span></button>`).join('');
  $('#pat-tiles').innerHTML = PATTERNS.map(([p, n]) => `<button type="button" class="tile${st.pattern === p ? ' on' : ''}" data-act="pattern" data-p="${p}"><span class="pat-pv" style="background:${p === 'none' ? st.bg : `${svgURI(patternSVG(p, st.patFg, 16))} 0 0/16px 16px, ${st.bg}`}"></span><span>${n}</span></button>`).join('');
  $('#pat-opts').hidden = st.pattern === 'none';
}

/* ---------- 값 ↔ 입력 칸 ---------- */
function showVal(el) {
  const v = parseFloat(el.value), out = el.closest('.row')?.querySelector('.val');
  el.style.setProperty('--p', ((v - parseFloat(el.min)) / (parseFloat(el.max) - parseFloat(el.min)) * 100) + '%');
  if (!out) return;
  const u = out.dataset.unit;
  out.textContent = u === '×' ? v.toFixed(2) + '×' : u === 'em' ? (v > 0 ? '+' : '') + v.toFixed(3) + 'em' : v + u;
}
function syncControl(el) {
  const v = getPath(state, el.dataset.k);
  if (el.type === 'checkbox') el.checked = !!v;
  else el.value = v ?? '';
  if (el.type === 'range') showVal(el);
  if (el.type === 'color') { const b = el.closest('.color-btn'); if (b) { $('.swatch i', b).style.background = el.value; $('.hex', b).textContent = el.value.toUpperCase(); } }
}
function syncSeg(seg) {
  const v = String(getPath(state, seg.dataset.seg));
  $$('button', seg).forEach((b) => b.classList.toggle('on', b.dataset.v === v));
}
function syncIn(root) { $$('[data-k]', root).forEach(syncControl); $$('[data-seg]', root).forEach(syncSeg); }
function fillForm() {
  syncIn($('#panel'));
  renderFrame(); renderCells(); renderColor();
  if (typeof renderStickerLib === 'function') renderStickerLib();
  setPane(curPane, false);
}

/* ---------- 되돌리기 ---------- */
let past = [], future = [], cur = '', histT = 0;
const snap = () => JSON.stringify(state);
function markHistory() {
  clearTimeout(histT);
  histT = setTimeout(() => {
    const s = snap(); if (s === cur) return;
    past.push(cur); if (past.length > 80) past.shift();
    future = []; cur = s; histBtns();
  }, 350);
}
function histBtns() { $('#btn-undo').disabled = !past.length; $('#btn-redo').disabled = !future.length; }
function restore(s) { cur = s; state = normalize(JSON.parse(s)); fillForm(); render(); histBtns(); clearTimeout(saveT); saveT = setTimeout(persist, 600); }
function undo() { clearTimeout(histT); const s = snap(); if (s !== cur) { past.push(cur); cur = s; } if (!past.length) return; future.push(cur); restore(past.pop()); }
function redo() { if (!future.length) return; past.push(cur); restore(future.pop()); }
$('#btn-undo').addEventListener('click', undo);
$('#btn-redo').addEventListener('click', redo);

/* ---------- 고칠 때마다 다시 그리기 + 자동 저장 ---------- */
let raf = 0, saveT = 0;
function schedule() {
  if (!raf) raf = requestAnimationFrame(() => { raf = 0; render(); });
  markHistory();
  clearTimeout(saveT);
  saveT = setTimeout(persist, 600);
}
function persist() {
  if (!loaded) return;
  dbSet('state', { state: JSON.parse(snap()), images: usedImages() }).catch(() => toast('자동 저장에 실패했어요. ‘작업 전체 내보내기’로 보관해 주세요'));
}
const panel = $('#panel');
panel.addEventListener('input', (e) => {
  const t = e.target;
  if (!t.dataset.k) return;
  let v = t.type === 'checkbox' ? t.checked : t.type === 'range' ? parseFloat(t.value) : t.value;
  setPath(state, t.dataset.k, v);
  if (t.type === 'range' || t.type === 'color') syncControl(t);
  const k = t.dataset.k;
  if (/^style\.(bg|gapColor|empty|ink)$/.test(k)) state.style.theme = -1;
  schedule();
});
panel.addEventListener('change', (e) => {
  const k = e.target.dataset.k || '';
  if (/^style\./.test(k)) renderColor();
});
panel.addEventListener('click', (e) => {
  const segBtn = e.target.closest('[data-seg] button');
  if (segBtn) {
    const seg = segBtn.parentElement; let v = segBtn.dataset.v;
    if ('num' in seg.dataset) v = +v; else if ('bool' in seg.dataset) v = v === 'true';
    setPath(state, seg.dataset.seg, v);
    syncSeg(seg);
    schedule(); return;
  }
  const pick = e.target.closest('[data-pick]');
  if (pick) { openPickMenu(pick.dataset.pick, pick); return; }
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act;
  if (a === 'kind') { state.frame.kind = b.dataset.k; renderFrame(); renderCells(); }
  else if (a === 'gp') { Object.assign(state.frame, { cols: +b.dataset.c, rows: +b.dataset.r }); renderFrame(); renderCells(); }
  else if (a === 'feat') { state.frame.feature = b.dataset.v === 'true'; renderFrame(); renderCells(); }
  else if (a === 'ratio') { state.frame.ratio = b.dataset.v; renderFrame(); }
  else if (a === 'adj-reset') { const c = cellAt(+b.dataset.i); Object.assign(c, { br: 100, con: 100, sat: 100, op: 100 }); syncIn(b.closest('.adj')); }
  else if (a === 'theme') {
    const t = THEMES[+b.dataset.t];
    Object.assign(state.style, { theme: +b.dataset.t, bg: t[1], gapColor: t[2], empty: t[3], ink: t[4] });
    syncIn($('#panel')); renderColor();
  } else if (a === 'pattern') { state.style.pattern = b.dataset.p; renderColor(); }
  else if (a === 'c-del') { cellAt(+b.dataset.i).img = null; renderCells(); }
  else if (a === 'c-flip') { const c = cellAt(+b.dataset.i); c.flip = !c.flip; renderCells(); }
  else if (a === 'c-clear') {
    if (!state.cells.some((c) => c.img)) { toast('지울 사진이 없어요'); return; }
    ask('사진을 모두 지울까요?', '장르 · 이름은 그대로 두고 사진만 지워요. 되돌리기로 살릴 수 있어요.', '모두 지우기', true).then((ok) => { if (!ok) return; state.cells.forEach((c) => { c.img = null; }); renderCells(); schedule(); toast('사진을 모두 지웠어요'); });
    return;
  }
  else if (a === 'multi') { pickImage('c-new'); return; }
  else return;
  schedule();
});

/* =========================================================
   이미지 넣기: 고르기 · 끌어다 놓기 · 붙여넣기 · 링크
   ========================================================= */
const fileImg = $('#file-img');
let pickTarget = '';
function pickImage(target) { pickTarget = target; fileImg.multiple = true; fileImg.value = ''; fileImg.click(); }
fileImg.addEventListener('change', () => { const fs = [...fileImg.files]; if (fs.length) putImages(pickTarget, fs); });

/* 칸을 누르면: 파일에서 고르기 · 링크로 넣기 · 지우기 */
const pickMenu = $('#pickmenu');
let pickMenuTarget = '';
const hasImage = (t) => t !== 'c-new' && !!cellAt(cellIdx(t)).img;
function openPickMenu(target, anchor) {
  pickMenuTarget = target;
  const has = hasImage(target);
  pickMenu.innerHTML = `<button type="button" data-pm="file">${icon('image')}<span>${has ? '다른 파일로 바꾸기' : '파일에서 고르기'}<small>여러 장을 고르면 다음 빈 칸에 차례로 들어가요</small></span></button>
    <button type="button" data-pm="link">${icon('link')}<span>링크로 넣기</span></button>
    ${has ? `<button type="button" data-pm="flip">${icon('swap')}<span>좌우 반전</span></button><button type="button" data-pm="adj">${icon('palette')}<span>사진 보정<small>밝기 · 대비 · 채도 · 투명도</small></span></button><div class="menu-sep"></div><button type="button" data-pm="del" class="danger">${icon('trash')}<span>사진 지우기</span></button>` : ''}`;
  pickMenu.hidden = false;
  const r = anchor.getBoundingClientRect(), mw = pickMenu.offsetWidth, mh = pickMenu.offsetHeight;
  let left = r.left + r.width / 2 - mw / 2, top = r.top + r.height / 2 - 20;
  if (top + mh > innerHeight - 8) top = Math.max(8, innerHeight - mh - 8);
  left = Math.max(8, Math.min(left, innerWidth - mw - 8));
  pickMenu.style.left = Math.round(left) + 'px'; pickMenu.style.top = Math.round(Math.max(8, top)) + 'px';
  pickMenu.querySelector('button').focus();
}
function closePickMenu() { pickMenu.hidden = true; }
pickMenu.addEventListener('click', (e) => {
  const b = e.target.closest('[data-pm]'); if (!b) return;
  const t = pickMenuTarget; closePickMenu();
  if (b.dataset.pm === 'file') pickImage(t);
  else if (b.dataset.pm === 'link') imageFromLink(t);
  else if (b.dataset.pm === 'flip') { const c = cellAt(cellIdx(t)); c.flip = !c.flip; renderCells(); schedule(); }
  else if (b.dataset.pm === 'adj') {
    const i = cellIdx(t); adjOpen.add(i);
    if (!isMobile() || !app.classList.contains('sheet-open') || curPane !== 'photos') setPane('photos', true);
    if (curPane !== 'photos') setPane('photos', false);
    renderCells();
    setTimeout(() => { const d = $(`#c-list .adj[data-i="${i}"]`); if (d) d.closest('.gitem').scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 360);
  }
  else { cellAt(cellIdx(t)).img = null; renderCells(); schedule(); }
});
document.addEventListener('pointerdown', (e) => { if (!pickMenu.hidden && !e.target.closest('#pickmenu')) closePickMenu(); }, true);
panelScroll.addEventListener('scroll', closePickMenu, { passive: true });
async function putImages(target, files) {
  files = files.filter((f) => f.type.startsWith('image/'));
  if (!files.length) return;
  try {
    const n = cellCount();
    let j = target === 'c-new' ? state.cells.slice(0, n).findIndex((c) => !c.img) : cellIdx(target);
    if (j < 0) { toast('빈 칸이 없어요. 칸을 늘리거나 사진을 지워 주세요'); return; }
    let first = target !== 'c-new', put = 0;
    for (const f of files) {
      if (!first) while (j < n && cellAt(j).img) j++;
      first = false;
      if (j >= n) { toast('빈 칸이 모자라서 일부만 넣었어요'); break; }
      const c = cellAt(j);
      c.img = await addImage(f, 1600);
      Object.assign(c, { x: 50, y: 50, z: 1 });
      j++; put++;
    }
    renderCells();
    schedule();
  } catch (err) { toast('이 이미지는 열 수 없어요. JPG나 PNG로 다시 시도해 주세요'); }
}

/* 링크로 넣기: 이미지 주소를 이미지 태그로 불러와 파일로 바꿈 */
async function imageFromLink(target) {
  const url = await askText('링크로 이미지 넣기', '이미지 주소를 붙여넣어 주세요. 이미지에서 오른쪽 클릭 → ‘이미지 주소 복사’로 가져올 수 있어요.', 'https://');
  if (url) loadImageURL(target, url.trim());
}
function viaImgTag(url) {
  return new Promise((res, rej) => {
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.referrerPolicy = 'no-referrer';
    im.onload = () => {
      try {
        const c = document.createElement('canvas');
        c.width = im.naturalWidth; c.height = im.naturalHeight;
        c.getContext('2d').drawImage(im, 0, 0);
        c.toBlob((b) => (b ? res(new File([b], 'link.png', { type: 'image/png' })) : rej()), 'image/png');
      } catch (e) { rej(e); }
    };
    im.onerror = rej;
    im.src = url;
  });
}
async function loadImageURL(target, url) {
  if (!/^https?:\/\//i.test(url)) { toast('http로 시작하는 이미지 주소를 넣어 주세요'); return; }
  toast('이미지를 가져오는 중…');
  let file = null;
  try { file = await viaImgTag(url); } catch (e) { /* 막힌 주소 */ }
  if (!file) { toast('이 주소는 사이트가 막아 둬서 가져올 수 없어요. 이미지를 저장해서 넣어 주세요'); return; }
  await putImages(target, [file]);
  toast('이미지를 넣었어요');
}
const linkTarget = () => 'c-new';
function dropTargetOf(e) {
  let r = e.target.closest && (e.target.closest('[data-drop-row]') || e.target.closest('#card [data-drop]'));
  if (state.frame.kind === 'gujeol' && e.target.closest && e.target.closest('#card .gj')) { const k = gjHit(e.clientX, e.clientY); if (k != null) r = $(`.gj-c[data-i="${k}"]`, card); }
  if (!r) return null;
  return { el: r, target: r.dataset.dropRow || r.dataset.drop };
}
const dragKinds = (e) => [...e.dataTransfer.types];
document.addEventListener('dragover', (e) => {
  if (!dragKinds(e).some((t) => t === 'Files' || t === 'text/uri-list')) return;
  e.preventDefault();
  $$('.drop-on').forEach((x) => x.classList.remove('drop-on'));
  const d = dropTargetOf(e); if (d) (d.el.querySelector('.thumb, .gthumb, .box') || d.el).classList.add('drop-on');
});
document.addEventListener('dragleave', (e) => { if (!e.relatedTarget) $$('.drop-on').forEach((x) => x.classList.remove('drop-on')); });
document.addEventListener('drop', (e) => {
  if (!dragKinds(e).some((t) => t === 'Files' || t === 'text/uri-list')) return;
  e.preventDefault();
  $$('.drop-on').forEach((x) => x.classList.remove('drop-on'));
  const d = dropTargetOf(e);
  const files = [...e.dataTransfer.files];
  if (!files.length) { const u = (e.dataTransfer.getData('text/uri-list') || '').split('\n').find((x) => /^https?:/i.test(x.trim())); if (u) loadImageURL(d ? d.target : linkTarget(), u.trim()); return; }
  if (d) putImages(d.target, files);
  else if (curPane === 'deco' && typeof addStickers === 'function') addStickers(files);
  else putImages('c-new', files);
});
document.addEventListener('paste', (e) => {
  if (e.target.closest && e.target.closest('input, textarea')) return;
  const files = [...(e.clipboardData?.files || [])].filter((f) => f.type.startsWith('image/'));
  if (!files.length) {
    const txt = (e.clipboardData?.getData('text') || '').trim();
    if (/^https?:\/\/\S+$/i.test(txt)) { e.preventDefault(); loadImageURL(linkTarget(), txt); }
    return;
  }
  e.preventDefault();
  if (curPane === 'deco' && typeof addStickers === 'function') { addStickers(files); return; }
  putImages('c-new', files);
});

/* =========================================================
   이미지로 저장 · 복사
   ========================================================= */
let exporterP = null;
function loadExporter() {
  if (typeof htmlToImage !== 'undefined') return Promise.resolve(true);
  if (!exporterP) {
    exporterP = new Promise((res) => {
      const sc = document.createElement('script');
      sc.src = 'lib/html-to-image.js';
      sc.onload = () => res(typeof htmlToImage !== 'undefined');
      sc.onerror = () => { exporterP = null; res(false); };
      document.head.append(sc);
    });
  }
  return exporterP;
}
(window.requestIdleCallback || ((f) => setTimeout(f, 1500)))(() => loadExporter(), { timeout: 4000 });

/* 쓰인 글꼴 중에서 카드에 실제로 있는 글자가 든 조각만 이미지에 넣음 */
const fontData = new Map();
function rangeHit(ur, codes) {
  if (!ur) return true;
  return ur.split(',').some((part) => {
    const m = part.trim().replace(/^U\+/i, '');
    let a, b;
    if (m.includes('?')) { a = parseInt(m.replace(/\?/g, '0'), 16); b = parseInt(m.replace(/\?/g, 'F'), 16); }
    else if (m.includes('-')) [a, b] = m.split('-').map((x) => parseInt(x, 16));
    else a = b = parseInt(m, 16);
    for (const c of codes) if (c >= a && c <= b) return true;
    return false;
  });
}
const toDataURL = (blob) => new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = rej; fr.readAsDataURL(blob); });
async function buildFontCSS() {
  const used = new Set([state.title.font, state.label.font, 'Pretendard']);
  const codes = new Set();
  for (const ch of card.textContent) codes.add(ch.codePointAt(0));
  const out = [], jobs = [];
  for (const sh of document.styleSheets) {
    if (!sh.href || !/fonts\.googleapis|pretendard|fonts-archive/.test(sh.href)) continue;
    let rules; try { rules = sh.cssRules; } catch (e) { continue; }
    for (const r of rules) {
      if (!(r instanceof CSSFontFaceRule)) continue;
      const fam = r.style.getPropertyValue('font-family').replace(/['"]/g, '').trim();
      if (!used.has(fam)) continue;
      if (!rangeHit(r.style.getPropertyValue('unicode-range'), codes)) continue;
      const m = r.style.getPropertyValue('src').match(/url\(["']?([^"')]+)["']?\)/);
      if (!m) continue;
      const url = new URL(m[1], sh.href).href;
      jobs.push((async () => {
        try {
          if (!fontData.has(url)) fontData.set(url, await fetch(url).then((x) => x.blob()).then(toDataURL));
          out.push(r.cssText.replace(m[0], `url(${fontData.get(url)})`));
        } catch (e) { /* 못 받은 글꼴은 건너뜀 */ }
      })());
    }
  }
  await Promise.all(jobs);
  return out.join('\n');
}
const isSafari = /^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent);
async function renderBlob() {
  if (!(await loadExporter())) throw new Error('exporter');
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  await document.fonts.ready;
  const opts = {
    pixelRatio: state.scale || 2,
    width: card.offsetWidth, height: card.offsetHeight,
    style: { transform: 'none', margin: '0' },
    fontEmbedCSS: await buildFontCSS(),
    cacheBust: false,
    filter: (n) => !(n.classList && (n.classList.contains('ph-hint') || n.classList.contains('stk-ui'))), // 빈 칸 안내 · 스티커 손잡이는 빼고 저장
  };
  card.classList.add('exporting');
  try {
    if (isSafari) await htmlToImage.toBlob(card, opts); // Safari 첫 렌더에서 이미지가 빠지는 문제 방지
    return await htmlToImage.toBlob(card, opts);
  } finally { card.classList.remove('exporting'); }
}
function fileBase() {
  const d = new Date();
  const date = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const title = (state.title.text.trim() || '이미지').replace(/[\\/:*?"<>|\n\r\t]+/g, ' ').trim().slice(0, 40);
  return `[이미지닝]${title}_${date}`;
}

function download(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
async function busy(btn, fn) { btn.disabled = true; try { await fn(); } finally { btn.disabled = false; } }
async function saveImage() {
  await busy($('#btn-save'), async () => {
    try {
      const blob = await renderBlob();
      const name = `${fileBase()}.png`;
      const file = new File([blob], name, { type: 'image/png' });
      const mobile = matchMedia('(hover: none) and (pointer: coarse)').matches;
      if (mobile && navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file] }); return; } catch (err) { if (err.name === 'AbortError') return; }
      }
      download(blob, name);
      toast('이미지를 저장했어요');
    } catch (err) {
      console.error(err);
      toast('저장하지 못했어요. 다시 시도해 주세요');
    }
  });
}
async function copyImage() {
  await busy($('#btn-copy'), async () => {
    try {
      if (!navigator.clipboard || !window.ClipboardItem) throw new Error('unsupported');
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': renderBlob() })]);
      toast('클립보드에 복사했어요');
    } catch (err) {
      console.error(err);
      toast(err.message === 'unsupported' ? '이 브라우저는 이미지 복사를 지원하지 않아요. 저장을 이용해 주세요' : '복사하지 못했어요. 다시 시도해 주세요');
    }
  });
}
$('#btn-save').addEventListener('click', saveImage);
$('#btn-copy').addEventListener('click', copyImage);
document.addEventListener('keydown', (e) => {
  const mod = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
  if (mod && k === 's') { e.preventDefault(); saveImage(); }
  if (mod && (k === 'z' || k === 'y') && !(e.target.closest && e.target.closest('input, textarea, select'))) {
    e.preventDefault(); if (k === 'y' || e.shiftKey) redo(); else undo(); return;
  }
  if (e.key === 'Escape') { closeMenu(); closePickMenu(); if (isMobile()) app.classList.remove('sheet-open'); }
});

/* =========================================================
   더 보기 메뉴 · 확인 창 · 토스트
   ========================================================= */
const menu = $('#menu');
function closeMenu() { menu.hidden = true; $('#btn-more').setAttribute('aria-expanded', 'false'); }
$('#btn-more').addEventListener('click', (e) => {
  e.stopPropagation();
  menu.hidden = !menu.hidden;
  $('#btn-more').setAttribute('aria-expanded', String(!menu.hidden));
});
document.addEventListener('click', (e) => { if (!menu.hidden && !e.target.closest('.menu-wrap')) closeMenu(); });
menu.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  closeMenu();
  if (b.dataset.act === 'export-json') {
    download(new Blob([JSON.stringify({ app: 'frame-niniing', state, images: usedImages() })], { type: 'application/json' }), `${fileBase()}.json`);
    toast('작업 파일을 내보냈어요');
  } else if (b.dataset.act === 'reset') {
    if (!(await ask('처음부터 다시 만들까요?', '넣은 사진 · 이름 · 제목 · 스티커가 모두 지워져요. 프레임 · 색 · 글꼴은 그대로예요.', '초기화', true))) return;
    const keep = { frame: state.frame, style: state.style, label: { ...state.label }, title: { ...state.title, text: '', sub: '' }, centerHint: state.centerHint, scale: state.scale };
    state = normalize({ ...keep }); IMG = {};
    fillForm(); schedule();
    toast('초기화했어요');
  }
});
$('#file-import').addEventListener('change', async (e) => {
  const f = e.target.files[0]; if (!f) return;
  closeMenu();
  try {
    const d = JSON.parse(await f.text());
    if (!d || !d.state) throw new Error('bad');
    IMG = d.images || {}; state = normalize(d.state);
    fillForm(); schedule(); toast('작업 파일을 불러왔어요');
  } catch (err) { toast('불러올 수 없는 파일이에요'); }
  e.target.value = '';
});

function askText(title, sub, ph = '') {
  return new Promise((res) => {
    const inp = $('#modal-input');
    inp.hidden = false; inp.value = ''; inp.placeholder = ph;
    ask(title, sub, '넣기').then((ok) => { inp.hidden = true; inp.onkeydown = null; res(ok ? inp.value : null); });
    setTimeout(() => inp.focus(), 0);
    inp.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); $('#modal-ok').click(); } if (e.key === 'Escape') $('#modal-cancel').click(); };
  });
}
function ask(title, sub, okLabel = '확인', danger = false) {
  return new Promise((res) => {
    const m = $('#modal'), ok = $('#modal-ok'), cancel = $('#modal-cancel');
    $('#modal-title').textContent = title;
    $('#modal-sub').textContent = sub;
    ok.textContent = okLabel;
    ok.className = 'btn ' + (danger ? 'btn-danger' : 'btn-primary');
    m.hidden = false; ok.focus();
    const done = (v) => { m.hidden = true; ok.onclick = cancel.onclick = m.onclick = null; res(v); };
    ok.onclick = () => done(true);
    cancel.onclick = () => done(false);
    m.onclick = (ev) => { if (ev.target === m) done(false); };
  });
}
let toastTimer = 0;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}
/* =========================================================
   시작
   ========================================================= */
fillForm();
render();
dbGet('state')
  .then((d) => { if (d && d.state) { IMG = d.images || {}; state = normalize(d.state); fillForm(); render(); } })
  .catch(() => {})
  .finally(() => { loaded = true; cur = snap(); past = []; future = []; histBtns(); });
if (document.fonts) document.fonts.addEventListener('loadingdone', () => render());

/* =========================================================
   스티커 (자유 배치 사진): 카드 위 아무 데나 올려 꾸미기
   - 끌어서 옮기기 · 오른쪽 아래 손잡이로 크기 · 위쪽 손잡이로 회전
   - 누르면 도구 막대: 그림자 · 테두리 · 투명도 · 자르기 · 배경 지우기 · 삭제
   - 사진은 IMG(아이디 → dataURL)에, 상태에는 { id, img, x, y, w, rot, op, sh, bd, round }
   ========================================================= */
var stkReady = false;
const STK_SH = { on: false, color: '#000000', angle: 90, op: 0.3, dist: 8 };
const STK_BD = { on: false, color: '#ffffff', w: 4 };
const STK_SH_COLORS = ['#000000', '#5b4636', '#2b3a55', '#7a2e3a', '#8a7f6a', '#ffffff'];
const STK_BD_COLORS = ['#ffffff', '#000000', '#8a8f98', '#e9dcc6', '#f4b6c2', '#2b3a55'];
let stkSel = null;

const sh = (tag, attrs = {}, ...kids) => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  kids.flat().forEach((c) => { if (c != null && c !== false) el.append(c.nodeType ? c : document.createTextNode(String(c))); });
  return el;
};
const stkIcon = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const STK_IC = {
  shadow: '<rect x="4" y="4" width="12" height="12" rx="2.5"/><path d="M20 8v9a3 3 0 0 1-3 3H8"/>',
  border: '<rect x="4" y="4" width="16" height="16" rx="3"/><rect x="8" y="8" width="8" height="8" rx="1.5"/>',
  op: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>',
  crop: '<path d="M7 3v14h14"/><path d="M3 7h14v14"/>',
  wand: '<path d="m4 20 11-11"/><path d="m14 4 .8 2.2L17 7l-2.2.8L14 10l-.8-2.2L11 7l2.2-.8z"/><path d="M19 12l.5 1.5L21 14l-1.5.5L19 16l-.5-1.5L17 14l1.5-.5z"/>',
  front: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V6a2 2 0 0 1 2-2h10"/>',
  trash: '<path d="M5 7h14M10 4h4M7 7l1 12.5a1.5 1.5 0 0 0 1.5 1.5h5a1.5 1.5 0 0 0 1.5-1.5L17 7"/>',
  rotate: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 5v6h-6"/>',
};

const stkList = () => (state.stickers = Array.isArray(state.stickers) ? state.stickers : []);
const stkFind = (id) => stkList().find((s) => s.id === id);
const stkEl = (id) => card.querySelector(`.stk[data-stk="${id}"]`);
const stkScale = () => (card.getBoundingClientRect().width / (card.offsetWidth || 1)) || 1;
// 다시 그리지 않고 저장 · 되돌리기 기록만 (끌기 · 슬라이더)
function stkCommit() { markHistory(); clearTimeout(saveT); saveT = setTimeout(persist, 600); }

function stkShadow(s) {
  if (!s.sh || !s.sh.on) return '';
  const x = { ...STK_SH, ...s.sh };
  const [r, g, b] = hexRGB(x.color);
  const a = ((x.angle - (s.rot || 0)) * Math.PI) / 180; // 회전해도 그림자는 화면 기준 방향
  return `drop-shadow(${(Math.cos(a) * x.dist).toFixed(1)}px ${(Math.sin(a) * x.dist).toFixed(1)}px ${(x.dist * 1.2 + 3).toFixed(1)}px rgba(${r},${g},${b},${x.op}))`;
}
function stkPlace(el, s) {
  Object.assign(el.style, { left: `${s.x}px`, top: `${s.y}px`, width: `${s.w}px`, transform: `rotate(${s.rot || 0}deg)`, opacity: s.op ?? 1 });
  const im = el.querySelector('img');
  if (!im) return;
  im.style.filter = stkShadow(s);
  const bd = s.bd && s.bd.on ? { ...STK_BD, ...s.bd } : null;
  im.style.border = bd ? `${bd.w}px solid ${bd.color}` : '';
  im.style.borderRadius = s.round ? '50%' : '';
}

/* 카드를 다시 그릴 때마다 (render 끝에서 부름) */
function renderStickers() {
  if (!stkReady) return; // 처음 그릴 때는 아래 준비가 끝난 뒤에
  stkList().forEach((s) => {
    if (!IMG[s.img]) return;
    const el = sh('div', { class: 'stk' + (s.id === stkSel ? ' sel' : ''), 'data-stk': s.id },
      sh('img', { src: imgURL(s.img), alt: '', draggable: 'false' }),
      sh('span', { class: 'stk-ui stk-frame' }),
      sh('span', { class: 'stk-ui stk-rs', title: '끌어서 크기 조절' }),
      sh('span', { class: 'stk-ui stk-rot', title: '끌어서 회전 (Shift: 15° 단위)', html: stkIcon(STK_IC.rotate) }));
    stkPlace(el, s);
    el.addEventListener('pointerdown', stkDown);
    el.addEventListener('click', (e) => e.stopPropagation());
    card.append(el);
  });
  renderStickerList();
  if (stkSel && !stkFind(stkSel)) stkSel = null;
  requestAnimationFrame(stkBarDraw);
}

/* ---------- 끌기 · 크기 · 회전 ---------- */
let stkDrag = null;
function stkDown(e) {
  const el = e.currentTarget, s = stkFind(el.dataset.stk);
  if (!s) return;
  e.preventDefault(); e.stopPropagation();
  stkPopClose();
  stkSelect(s.id);
  const r = el.getBoundingClientRect();
  const c = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  stkDrag = { el, s, c, k: stkScale(), resize: !!e.target.closest('.stk-rs'), rotate: !!e.target.closest('.stk-rot'),
    a0: Math.atan2(e.clientY - c.y, e.clientX - c.x), x0: e.clientX, y0: e.clientY, o: { x: s.x, y: s.y, w: s.w, rot: s.rot || 0 }, moved: false };
  el.setPointerCapture(e.pointerId);
  el.addEventListener('pointermove', stkMove);
  el.addEventListener('pointerup', stkUp);
  el.addEventListener('pointercancel', stkUp);
  stkBar.hidden = true;
}
function stkMove(e) {
  const d = stkDrag; if (!d) return;
  const dx = (e.clientX - d.x0) / d.k, dy = (e.clientY - d.y0) / d.k;
  if (Math.abs(dx) + Math.abs(dy) > 2) d.moved = true;
  if (d.rotate) {
    let a = d.o.rot + ((Math.atan2(e.clientY - d.c.y, e.clientX - d.c.x) - d.a0) * 180) / Math.PI;
    a = ((a + 540) % 360) - 180;
    if (e.shiftKey) a = Math.round(a / 15) * 15;
    else { const snap = Math.round(a / 90) * 90; if (Math.abs(a - snap) < 4) a = snap; }
    d.s.rot = Math.round(a * 10) / 10;
  } else if (d.resize) {
    // 회전한 틀도 손잡이를 끈 방향만큼 커지게 (틀의 대각선 방향으로 투영)
    const t = ((d.o.rot) * Math.PI) / 180;
    const along = dx * Math.cos(t) + dy * Math.sin(t);
    d.s.w = Math.max(24, Math.round(d.o.w + along));
  } else { d.s.x = Math.round(d.o.x + dx); d.s.y = Math.round(d.o.y + dy); }
  stkPlace(d.el, d.s);
}
function stkUp() {
  const d = stkDrag; if (!d) return;
  stkDrag = null;
  d.el.removeEventListener('pointermove', stkMove);
  d.el.removeEventListener('pointerup', stkUp);
  d.el.removeEventListener('pointercancel', stkUp);
  if (d.moved) stkCommit();
  stkBarDraw();
}
function stkSelect(id) {
  stkSel = id;
  card.querySelectorAll('.stk').forEach((x) => x.classList.toggle('sel', x.dataset.stk === id));
  stkBarDraw();
}
function stkDeselect() {
  if (!stkSel) return;
  stkSel = null;
  card.querySelectorAll('.stk.sel').forEach((x) => x.classList.remove('sel'));
  stkBar.hidden = true; stkPopClose();
}

/* ---------- 도구 막대 ---------- */
const stkBar = sh('div', { class: 'stk-bar', hidden: true, role: 'toolbar', 'aria-label': '스티커 도구' });
const stkPop = sh('div', { class: 'stk-pop', hidden: true });
document.body.append(stkBar, stkPop);
function stkBarDraw() {
  const s = stkSel && stkFind(stkSel), el = s && stkEl(s.id);
  if (!s || !el || stkDrag) { stkBar.hidden = true; return; }
  const b = (ic, label, on, fn, cls = '') => sh('button', { type: 'button', class: `sb-btn${on ? ' on' : ''}${cls}`, title: label, onclick: fn }, sh('span', { html: stkIcon(STK_IC[ic]) }), sh('span', { class: 'sb-l' }, label));
  stkBar.replaceChildren(
    b('shadow', '그림자', s.sh && s.sh.on, (e) => stkOpen(e.currentTarget, 'shadow')),
    b('border', '테두리', s.bd && s.bd.on, (e) => stkOpen(e.currentTarget, 'border')),
    b('op', '투명도', (s.op ?? 1) < 1, (e) => stkOpen(e.currentTarget, 'op')),
    b('crop', '자르기', null, () => { stkPopClose(); stkCrop(s); }),
    b('wand', '배경 지우기', null, () => { stkPopClose(); stkBgRemove(s); }),
    sh('i', { class: 'sb-sep' }),
    b('front', '맨 앞으로', null, () => { const l = stkList(); const i = l.indexOf(s); if (i < l.length - 1) { l.splice(i, 1); l.push(s); schedule(); } }, ' sb-mo'),
    b('trash', '삭제', null, () => stkDelete(s.id), ' danger sb-mo'));
  stkBarPlace();
}
function stkBarPlace() {
  const el = stkSel && stkEl(stkSel);
  if (!el) { stkBar.hidden = true; return; }
  stkBar.hidden = false;
  const r = el.getBoundingClientRect(), sr = $('#stage').getBoundingClientRect();
  const bw = stkBar.offsetWidth, bh = stkBar.offsetHeight;
  let y = r.top - bh - 48; // 회전 손잡이 위
  if (y < Math.max(8, sr.top + 4)) y = r.bottom + 14;
  if (y + bh > innerHeight - 8) y = Math.max(8, innerHeight - bh - 8);
  const x = Math.max(8, Math.min(r.left + r.width / 2 - bw / 2, innerWidth - bw - 8));
  stkBar.style.left = `${x}px`; stkBar.style.top = `${y}px`;
  if (!stkPop.hidden && stkPop._anchor) stkPopPlace();
}
$('#stage').addEventListener('scroll', () => { if (!stkBar.hidden) stkBarPlace(); }, { passive: true });
addEventListener('resize', () => { if (!stkBar.hidden) stkBarPlace(); });
new ResizeObserver(() => { if (!stkBar.hidden) stkBarPlace(); }).observe($('#stage'));

/* 바뀐 값 바로 보이기 + 저장 */
function stkUpd(s, patch) {
  Object.assign(s, patch);
  const el = stkEl(s.id); if (el) stkPlace(el, s);
  stkCommit();
}

/* ---------- 작은 설정 창 (그림자 · 테두리 · 투명도) ---------- */
function stkPopClose() { stkPop.hidden = true; stkPop._anchor = null; }
function stkPopPlace() {
  const a = stkPop._anchor; if (!a) return;
  if (isMobile()) { stkPop.classList.add('sheet'); stkPop.style.left = stkPop.style.top = ''; return; }
  stkPop.classList.remove('sheet');
  const r = a.getBoundingClientRect(), pw = stkPop.offsetWidth, ph = stkPop.offsetHeight;
  let y = r.bottom + 8; if (y + ph > innerHeight - 10) y = Math.max(10, r.top - ph - 8);
  stkPop.style.left = `${Math.max(10, Math.min(r.left + r.width / 2 - pw / 2, innerWidth - pw - 10))}px`;
  stkPop.style.top = `${y}px`;
}
function stkSlider(label, min, max, step, unit, val, onInput) {
  const out = sh('output', {}, `${val}${unit}`);
  const sl = sh('input', { type: 'range', class: 'slider', min, max, step, value: val, 'aria-label': label });
  const pct = (v) => `${((v - min) / (max - min)) * 100}%`;
  sl.style.setProperty('--p', pct(val));
  sl.addEventListener('input', () => { out.textContent = `${sl.value}${unit}`; sl.style.setProperty('--p', pct(sl.value)); onInput(+sl.value); });
  return [sh('div', { class: 'sp-row' }, sh('span', {}, label), out), sl];
}
function stkColors(list, cur, onPick) {
  const row = sh('div', { class: 'sp-colors' });
  list.forEach((c) => {
    const b = sh('button', { type: 'button', class: 'sp-dot' + (c.toLowerCase() === String(cur).toLowerCase() ? ' on' : ''), title: c, 'aria-label': c, onclick: () => onPick(c, true) });
    b.style.background = c; row.append(b);
  });
  const nat = sh('input', { type: 'color', class: 'sp-pick', value: cur, title: '직접 고르기', 'aria-label': '색 직접 고르기' });
  nat.addEventListener('input', () => onPick(nat.value, false));
  row.append(nat);
  return row;
}
function stkOpen(anchor, kind) {
  const s = stkSel && stkFind(stkSel); if (!s) return;
  if (!stkPop.hidden && stkPop._kind === kind) { stkPopClose(); return; }
  const draw = () => {
    const body = [];
    if (kind === 'shadow' || kind === 'border') {
      const key = kind === 'shadow' ? 'sh' : 'bd', DEF = kind === 'shadow' ? STK_SH : STK_BD;
      const v = { ...DEF, ...(s[key] || {}) };
      const sw = sh('input', { type: 'checkbox', class: 'switch', role: 'switch', 'aria-label': kind === 'shadow' ? '그림자' : '테두리' });
      sw.checked = v.on;
      sw.addEventListener('change', () => { stkUpd(s, { [key]: { ...v, on: sw.checked } }); draw(); stkBarDraw(); });
      body.push(sh('label', { class: 'sp-row sp-head' }, sh('b', {}, kind === 'shadow' ? '그림자' : '테두리'), sw));
      if (v.on) {
        body.push(sh('div', { class: 'sp-sub' }, '색'), stkColors(kind === 'shadow' ? STK_SH_COLORS : STK_BD_COLORS, v.color, (c, redraw) => { stkUpd(s, { [key]: { ...(s[key] || v), on: true, color: c } }); if (redraw) draw(); }));
        if (kind === 'shadow') {
          body.push(...stkSlider('각도', 0, 360, 1, '°', v.angle, (n) => stkUpd(s, { sh: { ...s.sh, angle: n } })));
          body.push(...stkSlider('불투명도', 0, 100, 1, '%', Math.round(v.op * 100), (n) => stkUpd(s, { sh: { ...s.sh, op: n / 100 } })));
          body.push(...stkSlider('거리', 0, 40, 1, 'px', v.dist, (n) => stkUpd(s, { sh: { ...s.sh, dist: n } })));
        } else body.push(...stkSlider('두께', 1, 24, 1, 'px', v.w, (n) => stkUpd(s, { bd: { ...s.bd, w: n } })));
      }
    } else {
      body.push(sh('div', { class: 'sp-row sp-head' }, sh('b', {}, '투명도')));
      body.push(...stkSlider('보이는 정도', 10, 100, 1, '%', Math.round((s.op ?? 1) * 100), (n) => { stkUpd(s, { op: n / 100 }); stkBar.querySelectorAll('.sb-btn')[2]?.classList.toggle('on', n < 100); }));
    }
    body.push(sh('div', { class: 'sp-foot' }, sh('button', { type: 'button', class: 'btn btn-primary btn-sm', onclick: stkPopClose }, '완료')));
    stkPop.replaceChildren(...body);
    stkPopPlace();
  };
  stkPop._anchor = anchor; stkPop._kind = kind;
  stkPop.hidden = false;
  draw();
}

/* ---------- 넣기 · 지우기 ---------- */
async function addStickers(files) {
  const imgs = [...files].filter((f) => f.type.startsWith('image/')).slice(0, 10);
  if (!imgs.length) return;
  const { W, H } = dims();
  let last = null;
  for (const [i, f] of imgs.entries()) {
    try {
      const id = await addImage(f, 1400);
      const w = Math.round(Math.min(W, H) * 0.32);
      last = { id: uid(), img: id, x: Math.round(W / 2 - w / 2 + i * 24), y: Math.round(H / 2 - w / 2 + i * 24), w, rot: 0, op: 1, sh: null, bd: null, round: false };
      stkList().push(last);
    } catch (e) { toast('이미지를 읽지 못했어요'); }
  }
  if (!last) return;
  stkSel = last.id;
  schedule();
  if (isMobile()) app.classList.remove('sheet-open');
  toast('스티커를 올렸어요 · 미리보기에서 끌어서 옮겨요');
}
function stkDelete(id) {
  state.stickers = stkList().filter((s) => s.id !== id);
  if (stkSel === id) { stkSel = null; stkBar.hidden = true; stkPopClose(); }
  schedule();
  toast('스티커를 지웠어요 · 되돌리기로 살릴 수 있어요');
}
const stkFile = sh('input', { type: 'file', accept: 'image/*', multiple: true, hidden: true });
document.body.append(stkFile);
stkFile.addEventListener('change', () => { const fs = [...stkFile.files]; stkFile.value = ''; if (fs.length) addStickers(fs); });

/* 꾸미기 탭의 목록 */
function renderStickerList() {
  const box = document.getElementById('stk-list');
  if (!box) return;
  const l = stkList();
  box.replaceChildren(...(l.length ? l.map((s, i) => sh('div', { class: 'row stk-row' + (s.id === stkSel ? ' on' : '') },
    sh('button', { type: 'button', class: 'stk-thumb', title: '미리보기에서 고르기', onclick: () => { stkSelect(s.id); if (isMobile()) app.classList.remove('sheet-open'); } }, sh('img', { src: imgURL(s.img), alt: '' })),
    sh('span', { class: 'row-label' }, `스티커 ${i + 1}`),
    sh('button', { type: 'button', class: 'icon-btn sm', title: '삭제', 'aria-label': `스티커 ${i + 1} 삭제`, html: stkIcon(STK_IC.trash), onclick: () => stkDelete(s.id) })))
    : [sh('div', { class: 'row stk-empty' }, sh('span', { class: 'row-label' }, '아직 스티커가 없어요'))]));
}
document.addEventListener('click', (e) => { if (e.target.closest('[data-act="stk-add"]')) stkFile.click(); });

/* 미리보기 밖을 누르면 선택 해제 · Delete 키로 지우기 */
document.addEventListener('pointerdown', (e) => {
  if (!stkSel) return;
  if (e.target.closest('.stk, .stk-bar, .stk-pop, .stk-modal, #stk-list')) return;
  stkDeselect();
}, true);
document.addEventListener('keydown', (e) => {
  if (!stkSel || (e.target.closest && e.target.closest('input, textarea, [contenteditable]'))) return;
  if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); stkDelete(stkSel); }
  if (e.key === 'Escape') stkDeselect();
});

/* ---------- 큰 창 (자르기 · 배경 지우기) ---------- */
function stkModal(title, body, onOk, okLabel = '적용') {
  const close = () => wrap.remove();
  const wrap = sh('div', { class: 'stk-modal', onclick: (e) => { if (e.target === wrap) close(); } },
    sh('div', { class: 'stk-mbox', role: 'dialog', 'aria-label': title },
      sh('div', { class: 'stk-mhead' }, sh('b', {}, title)),
      body,
      sh('div', { class: 'stk-mfoot' },
        sh('button', { type: 'button', class: 'btn btn-soft btn-sm', onclick: close }, '취소'),
        sh('button', { type: 'button', class: 'btn btn-primary btn-sm', onclick: () => { if (onOk() !== false) close(); } }, okLabel))));
  document.body.append(wrap);
  return wrap;
}
const stkLoad = (src) => new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = src; });
function stkReplace(s, dataURL, kw = 1) {
  const nid = uid();
  IMG[nid] = dataURL;
  s.img = nid;
  if (kw !== 1) s.w = Math.max(24, Math.round(s.w * kw));
  schedule();
}

/* 자르기: 자유 · 정사각형 · 원 · 틀을 끌어 옮기고 모서리로 크기 */
async function stkCrop(s) {
  let im; try { im = await stkLoad(IMG[s.img]); } catch (e) { toast('이미지를 불러오지 못했어요'); return; }
  const iw = im.naturalWidth, ih = im.naturalHeight;
  const maxW = Math.min(560, innerWidth - 64), maxH = Math.min(420, innerHeight - 260);
  const k = Math.min(maxW / iw, maxH / ih, 1);
  const vw = Math.round(iw * k), vh = Math.round(ih * k);
  let shape = s.round ? 'circle' : 'free';
  let fr = { x: vw * 0.08, y: vh * 0.08, w: vw * 0.84, h: vh * 0.84 };
  const frame = sh('div', { class: 'stk-cframe' }, ...['nw', 'ne', 'sw', 'se'].map((d) => sh('i', { class: `stk-ch ch-${d}`, 'data-d': d })));
  const view = sh('div', { class: 'stk-cview', style: `width:${vw}px;height:${vh}px` }, sh('img', { src: IMG[s.img], alt: '', draggable: 'false' }), frame);
  const square = () => { const m = Math.min(fr.w, fr.h); fr = { x: fr.x + (fr.w - m) / 2, y: fr.y + (fr.h - m) / 2, w: m, h: m }; };
  const paint = () => {
    fr.w = Math.max(20, Math.min(fr.w, vw)); fr.h = Math.max(20, Math.min(fr.h, vh));
    fr.x = Math.max(0, Math.min(fr.x, vw - fr.w)); fr.y = Math.max(0, Math.min(fr.y, vh - fr.h));
    Object.assign(frame.style, { left: `${fr.x}px`, top: `${fr.y}px`, width: `${fr.w}px`, height: `${fr.h}px` });
    frame.classList.toggle('round', shape === 'circle');
  };
  const seg = sh('div', { class: 'seg stk-cseg' }, ...[['free', '자유'], ['square', '정사각형'], ['circle', '원']].map(([v, l]) => sh('button', { type: 'button', 'data-v': v, class: v === shape ? 'on' : '', onclick: (e) => {
    shape = v; seg.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === e.currentTarget));
    if (v !== 'free') square(); paint();
  } }, l)));
  let d = null;
  view.addEventListener('pointerdown', (e) => {
    e.preventDefault(); view.setPointerCapture(e.pointerId);
    const hd = e.target.closest('.stk-ch');
    d = { mode: hd ? hd.dataset.d : (e.target.closest('.stk-cframe') ? 'move' : null), x0: e.clientX, y0: e.clientY, o: { ...fr } };
    if (!d.mode) d = null;
  });
  view.addEventListener('pointermove', (e) => {
    if (!d) return;
    const dx = e.clientX - d.x0, dy = e.clientY - d.y0, o = d.o;
    if (d.mode === 'move') { fr.x = o.x + dx; fr.y = o.y + dy; paint(); return; }
    let l = o.x, t = o.y, r = o.x + o.w, b = o.y + o.h;
    if (d.mode.includes('w')) l = Math.min(r - 20, Math.max(0, o.x + dx));
    if (d.mode.includes('e')) r = Math.max(l + 20, Math.min(vw, o.x + o.w + dx));
    if (d.mode.includes('n')) t = Math.min(b - 20, Math.max(0, o.y + dy));
    if (d.mode.includes('s')) b = Math.max(t + 20, Math.min(vh, o.y + o.h + dy));
    if (shape !== 'free') {
      const m = Math.min(r - l, b - t);
      if (d.mode.includes('w')) l = r - m; else r = l + m;
      if (d.mode.includes('n')) t = b - m; else b = t + m;
    }
    fr = { x: l, y: t, w: r - l, h: b - t }; paint();
  });
  const end = () => { d = null; };
  view.addEventListener('pointerup', end); view.addEventListener('pointercancel', end);
  if (shape !== 'free') square();
  stkModal('자르기', sh('div', { class: 'stk-mbody' }, seg, sh('div', { class: 'stk-cstage' }, view), sh('p', { class: 'stk-tip' }, '틀을 끌어서 옮기고, 모서리를 끌어서 크기를 맞춰요.')), () => {
    const sx = fr.x / k, sy = fr.y / k, sw = fr.w / k, sh2 = fr.h / k;
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(sw)); c.height = Math.max(1, Math.round(sh2));
    c.getContext('2d').drawImage(im, sx, sy, sw, sh2, 0, 0, c.width, c.height);
    const png = /^data:image\/(png|webp|gif)/.test(IMG[s.img]);
    const url = png ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.92);
    s.round = shape === 'circle';
    stkReplace(s, url, sw / iw);
  });
  paint();
}

/* 배경 지우기: 가장자리와 이어진 단색 바탕을 투명하게 (미리보기를 누르면 그 색을 지울 색으로) */
async function stkBgRemove(s) {
  let img; try { img = await stkLoad(IMG[s.img]); } catch (e) { toast('이미지를 불러오지 못했어요'); return; }
  const MAX = 1400;
  const k = Math.min(1, MAX / Math.max(img.naturalWidth, img.naturalHeight));
  const W = Math.max(1, Math.round(img.naturalWidth * k)), H = Math.max(1, Math.round(img.naturalHeight * k));
  const base = document.createElement('canvas'); base.width = W; base.height = H;
  const bctx = base.getContext('2d', { willReadFrequently: true });
  bctx.drawImage(img, 0, 0, W, H);
  const px = bctx.getImageData(0, 0, W, H).data;
  const count = new Map();
  const edge = (x, y) => { const i = (y * W + x) * 4; if (px[i + 3] < 20) return; const q = ((px[i] >> 3) << 10) | ((px[i + 1] >> 3) << 5) | (px[i + 2] >> 3); count.set(q, (count.get(q) || 0) + 1); };
  for (let x = 0; x < W; x++) { edge(x, 0); edge(x, H - 1); }
  for (let y = 0; y < H; y++) { edge(0, y); edge(W - 1, y); }
  let best = 0, bq = 0;
  count.forEach((n, q) => { if (n > best) { best = n; bq = q; } });
  let bg = [((bq >> 10) & 31) * 8 + 4, ((bq >> 5) & 31) * 8 + 4, (bq & 31) * 8 + 4];
  const opt = { tol: 18, all: false };
  const view = document.createElement('canvas');
  const vk = Math.min(1, Math.min(420, innerWidth - 80) / Math.max(W, H));
  view.width = Math.round(W * vk); view.height = Math.round(H * vk);
  view.className = 'stk-bgview'; view.title = '눌러서 지울 바탕색 고르기';
  const swatch = sh('span', { class: 'stk-bgsw' });
  let result = null;
  const run = () => {
    const tol = opt.tol * 4.41, n = W * H;
    const dist = new Float32Array(n);
    for (let i = 0; i < n; i++) { const j = i * 4; dist[i] = px[j + 3] < 10 ? 0 : Math.hypot(px[j] - bg[0], px[j + 1] - bg[1], px[j + 2] - bg[2]); }
    const gone = new Uint8Array(n);
    if (opt.all) { for (let i = 0; i < n; i++) if (dist[i] <= tol) gone[i] = 1; }
    else {
      const st = [];
      const seed = (i) => { if (!gone[i] && dist[i] <= tol) { gone[i] = 1; st.push(i); } };
      for (let x = 0; x < W; x++) { seed(x); seed((H - 1) * W + x); }
      for (let y = 0; y < H; y++) { seed(y * W); seed(y * W + W - 1); }
      while (st.length) { const i = st.pop(), x = i % W; if (x > 0) seed(i - 1); if (x < W - 1) seed(i + 1); if (i >= W) seed(i - W); if (i < n - W) seed(i + W); }
    }
    const out = new ImageData(new Uint8ClampedArray(px), W, H), dd = out.data;
    const soft = Math.max(6, tol * 0.8);
    let left = 0;
    for (let i = 0; i < n; i++) {
      const j = i * 4;
      if (gone[i]) { dd[j + 3] = 0; continue; }
      const x = i % W;
      const nb = (x > 0 && gone[i - 1]) || (x < W - 1 && gone[i + 1]) || (i >= W && gone[i - W]) || (i < n - W && gone[i + W]);
      if (nb && dist[i] < tol + soft) dd[j + 3] = Math.round(dd[j + 3] * Math.min(1, (dist[i] - tol) / soft + 0.15));
      if (dd[j + 3] > 12) left++;
    }
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    c.getContext('2d').putImageData(out, 0, 0);
    result = { canvas: c, empty: left === 0 };
    const v = view.getContext('2d');
    v.clearRect(0, 0, view.width, view.height);
    v.drawImage(c, 0, 0, view.width, view.height);
    swatch.style.background = `rgb(${bg.join(',')})`;
  };
  let raf2 = 0;
  const later = () => { cancelAnimationFrame(raf2); raf2 = requestAnimationFrame(run); };
  view.addEventListener('click', (e) => {
    const r = view.getBoundingClientRect();
    const x = Math.min(W - 1, Math.max(0, Math.round(((e.clientX - r.left) / r.width) * W)));
    const y = Math.min(H - 1, Math.max(0, Math.round(((e.clientY - r.top) / r.height) * H)));
    const j = (y * W + x) * 4; bg = [px[j], px[j + 1], px[j + 2]]; later();
  });
  const allSw = sh('input', { type: 'checkbox', class: 'switch', role: 'switch', 'aria-label': '선택한 색 모두 지우기' });
  allSw.addEventListener('change', () => { opt.all = allSw.checked; later(); });
  stkModal('배경 지우기', sh('div', { class: 'stk-mbody' },
    sh('div', { class: 'stk-bgstage' }, view),
    sh('p', { class: 'stk-tip' }, '단색 배경에 잘 맞아요. 지울 색이 다르면 미리보기에서 그 색을 눌러요.'),
    sh('div', { class: 'sp-row' }, sh('span', {}, '지울 바탕색'), swatch),
    ...stkSlider('허용 범위', 1, 60, 1, '', opt.tol, (n) => { opt.tol = n; later(); }),
    sh('label', { class: 'sp-row sp-allrow' }, sh('span', {}, '선택한 색 모두 지우기', sh('small', {}, '켜면 그림 안쪽에 있는 같은 색까지 지워요')), allSw)), () => {
    if (!result) return false;
    if (result.empty) { toast('이미지가 전부 지워져요. 허용 범위를 줄여 주세요'); return false; }
    const webp = result.canvas.toDataURL('image/webp', 0.92);
    s.round = false;
    stkReplace(s, webp.startsWith('data:image/webp') ? webp : result.canvas.toDataURL('image/png'));
    toast('배경을 지웠어요');
  });
  run();
}


stkReady = true;
render();
/* 기본 스티커: 그림(SVG)을 이미지로 만들어 사진 스티커와 똑같이 다룸 */
const STK_LIB = [
  ['하트', '<path d="M50 86S12 63 12 36a20 20 0 0 1 38-9 20 20 0 0 1 38 9c0 27-38 50-38 50z" fill="#ff5c8a"/><path d="M30 30a9 9 0 0 1 9-6" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/>'],
  ['별', '<path d="M50 8l11.8 26.4 28.7 2.8-21.6 19.1 6.3 28.2L50 69.9 24.8 84.5l6.3-28.2L9.5 37.2l28.7-2.8z" fill="#ffc53d" stroke="#f59f00" stroke-width="3" stroke-linejoin="round"/>'],
  ['반짝', '<path d="M50 6c3 24 20 41 44 44-24 3-41 20-44 44-3-24-20-41-44-44 24-3 41-20 44-44z" fill="#fff3a3" stroke="#f5c400" stroke-width="3" stroke-linejoin="round"/>'],
  ['왕관', '<path d="M12 74l-4-46 22 18 20-30 20 30 22-18-4 46z" fill="#ffd43b" stroke="#e8a800" stroke-width="4" stroke-linejoin="round"/><rect x="12" y="74" width="76" height="12" rx="3" fill="#f5b700"/><circle cx="50" cy="56" r="6" fill="#ff6b6b"/>'],
  ['리본', '<path d="M50 44L14 22v44zM50 44l36-22v44z" fill="#ff8fab" stroke="#e85d87" stroke-width="3" stroke-linejoin="round"/><path d="M44 50l-14 38 12-6 8 10 4-42M56 50l14 38-12-6-8 10-4-42" fill="#ff8fab" stroke="#e85d87" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="44" r="9" fill="#e85d87"/>'],
  ['최애', '<rect x="6" y="22" width="88" height="48" rx="24" fill="#ff5c8a"/><path d="M34 70l-8 16 20-16z" fill="#ff5c8a"/><text x="50" y="55" text-anchor="middle" font-family="Pretendard, sans-serif" font-weight="800" font-size="26" fill="#fff">최애</text>'],
  ['BEST', '<circle cx="50" cy="50" r="40" fill="#4c6ef5"/><circle cx="50" cy="50" r="33" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/><text x="50" y="58" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="22" fill="#fff">BEST</text>'],
  ['LOVE', '<rect x="8" y="30" width="84" height="40" rx="8" fill="#fff" stroke="#191f28" stroke-width="4"/><text x="50" y="59" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="24" fill="#f03e3e">LOVE</text>'],
  ['꽃', '<g fill="#ffa8c5">' + [0, 72, 144, 216, 288].map((a) => `<ellipse cx="50" cy="28" rx="15" ry="20" transform="rotate(${a} 50 50)"/>`).join('') + '</g><circle cx="50" cy="50" r="12" fill="#ffd43b"/>'],
  ['말풍선', '<path d="M14 18h72a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8H42L24 86V70H14a8 8 0 0 1-8-8V26a8 8 0 0 1 8-8z" fill="#fff" stroke="#191f28" stroke-width="4" stroke-linejoin="round"/><circle cx="32" cy="44" r="5" fill="#191f28"/><circle cx="50" cy="44" r="5" fill="#191f28"/><circle cx="68" cy="44" r="5" fill="#191f28"/>'],
  ['테이프', '<rect x="6" y="34" width="88" height="30" fill="#ffe8a3" opacity=".85" transform="rotate(-8 50 50)"/><path d="M6 34v30M94 34v30" stroke="#ffe8a3" stroke-width="0"/>'],
  ['체크', '<circle cx="50" cy="50" r="40" fill="#12b886"/><path d="M30 51l13 13 27-28" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'],
];
const libURL = (inner) => 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 100 100">${inner}</svg>`)));
function renderStickerLib() {
  if (!stkReady) return; // 처음 그릴 때는 아래 준비가 끝난 뒤에
  const box = document.getElementById('stk-lib'); if (!box) return;
  box.innerHTML = STK_LIB.map(([n, s], i) => `<button type="button" class="stk-lib-b" data-act="stk-lib" data-i="${i}" title="${n}" aria-label="${n} 스티커 올리기"><img src="${libURL(s)}" alt=""></button>`).join('');
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act="stk-lib"]'); if (!b) return;
  const id = uid(); IMG[id] = libURL(STK_LIB[+b.dataset.i][1]);
  const { W, H } = dims(); const w = Math.round(Math.min(W, H) * 0.16);
  const s = { id: uid(), img: id, x: Math.round(W / 2 - w / 2 + (Math.random() * 80 - 40)), y: Math.round(H / 2 - w / 2 + (Math.random() * 80 - 40)), w, rot: 0, op: 1, sh: null, bd: null, round: false };
  stkList().push(s); stkSel = s.id; schedule();
  if (isMobile()) app.classList.remove('sheet-open');
  toast('스티커를 올렸어요 · 미리보기에서 끌어서 옮겨요');
});
renderStickerLib();

})();

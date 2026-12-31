'use strict';

/* =========================================================
   아이콘
   ========================================================= */
const ICONS = {
  text: '<path d="M4 6h16M4 11h16M4 16h10"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
  bubble: '<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4 3v-3H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/>',
  person: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c1.2-3.6 4-5.2 7-5.2s5.8 1.6 7 5.2"/>',
  type: '<path d="M4 7V5h16v2M12 5v14M9 19h6"/>',
  frame: '<path d="M8 4H5a1 1 0 0 0-1 1v3M16 4h3a1 1 0 0 1 1 1v3M8 20H5a1 1 0 0 1-1-1v-3M16 20h3a1 1 0 0 0 1-1v-3"/>',
  code: '<path d="m9 8-4 4 4 4M15 8l4 4-4 4"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  redo: '<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>',
  more: '<circle cx="5.5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="18.5" cy="12" r="1.3" fill="currentColor"/>',
  download: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
  puzzle: '<path d="M10 4.5a2 2 0 1 1 4 0V6h3.5a1 1 0 0 1 1 1v3.5H17a2 2 0 1 0 0 4h1.5V18a1 1 0 0 1-1 1H14v-1.5a2 2 0 1 0-4 0V19H6.5a1 1 0 0 1-1-1v-3.5H7a2 2 0 1 0 0-4H5.5V7a1 1 0 0 1 1-1H10z"/>',
  megaphone: '<path d="M4 10.2v3.6a1 1 0 0 0 1 1h2.2L13 18.5V5.5L7.2 9.2H5a1 1 0 0 0-1 1z"/><path d="M16.2 9.3a3.6 3.6 0 0 1 0 5.4M18.6 6.8a7.2 7.2 0 0 1 0 10.4"/>',
  users: '<circle cx="9" cy="8.5" r="3"/><path d="M3.5 19c.8-3 3-4.6 5.5-4.6s4.7 1.6 5.5 4.6"/><path d="M15.6 5.9a3 3 0 0 1 0 5.2M17.4 14.7c1.6.7 2.7 2.1 3.1 4.3"/>',
  chat: '<path d="M12 4.5c4.7 0 8 2.9 8 6.6s-3.3 6.6-8 6.6c-.9 0-1.8-.1-2.6-.3L5.5 19.5l.9-3.4C4.9 14.9 4 13.1 4 11.1c0-3.7 3.3-6.6 8-6.6z"/>',
  share: '<path d="M12 15V4M8 8l4-4 4 4"/><path d="M6 12v6a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-6"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16v4Z"/><path d="m13.5 6.5 4 4"/>',
  eyeoff: '<path d="M3.5 12s3-6 8.5-6c1.6 0 3 .5 4.2 1.2M20.5 12s-1.1 2.2-3.3 3.9M14.1 14.1A3 3 0 0 1 9.9 9.9"/><path d="M4 4l16 16"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.3-4.3"/>',
  findtext: '<path d="M4 6h12M4 10.5h8M4 15h5"/><circle cx="15.5" cy="15.5" r="3.6"/><path d="m21 21-2.9-2.9"/>',
  rotate: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
  shadow: '<rect x="3.5" y="3.5" width="12" height="12" rx="2"/><path d="M19.5 8v9.5a2 2 0 0 1-2 2H8" stroke-opacity=".45"/>',
  border: '<rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><rect x="8" y="8" width="8" height="8" rx="1" stroke-opacity=".45"/>',
  wand: '<path d="m4 20 11-11"/><path d="m13.5 7.5 3 3"/><path d="M18 3v3M16.5 4.5h3M20.5 9.5v2M19.5 10.5h2M10 3v2M9 4h2"/>',
  crop: '<path d="M6.5 2.5v13a2 2 0 0 0 2 2h13"/><path d="M17.5 21.5v-13a2 2 0 0 0-2-2h-13"/>',
  fit: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  camera: '<path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2l1.5-2h6l1.5 2h2A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.2"/>',
  trash: '<path d="M5 7h14M10 4h4M7 7l1 12.5a1.5 1.5 0 0 0 1.5 1.5h5a1.5 1.5 0 0 0 1.5-1.5L17 7"/>',
  up: '<path d="m6 15 6-6 6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  folder: '<path d="M3.5 7.5A2 2 0 0 1 5.5 5.5h3.6l2 2h7.4a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
  refresh: '<path d="M19 12a7 7 0 1 1-2.05-4.95M19 4.5V8h-3.5"/>',
  marker: '<path d="m15 4 5 5-8.5 8.5H7v-4.5z"/><path d="M4 20.5h16"/>',
  chevdown: '<path d="m7 10 5 5 5-5"/>',
  image: '<rect x="4" y="5" width="16" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="m5 17 4.5-4.5 3 3L15 13l4 4"/>',
};
const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const BUNNY = '<ellipse cx="8.4" cy="7.2" rx="2.4" ry="5.6" transform="rotate(-12 8.4 7.2)"/><ellipse cx="15.6" cy="7.2" rx="2.4" ry="5.6" transform="rotate(12 15.6 7.2)"/><ellipse cx="12" cy="15.4" rx="7" ry="6.3"/>';
const BRAND = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${BUNNY}<circle cx="9.4" cy="14.8" r="1" style="fill: var(--accent)"/><circle cx="14.6" cy="14.8" r="1" style="fill: var(--accent)"/></svg>`;
// 12월: 산타 모자를 쓴 니니닝 (귀는 모자 위로 쏙)
const SANTA_HAT = '<path d="M6.9 10.3C7.6 6.6 10.6 4.6 14.2 5.3c2.4.5 4 2.3 5.2 4.3l-2.1-.2c-.8-.1-.7.2-.3.5z" fill="#a3131b"/><circle cx="19.6" cy="10.2" r="1.3" fill="#fff"/><rect x="6.1" y="9.2" width="11.6" height="2.3" rx="1.15" transform="rotate(-7 11.9 10.3)" fill="#fff"/>';
const isXmas = document.documentElement.classList.contains('xmas');
const BRAND_XMAS = `<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true">${BUNNY}${SANTA_HAT}<circle cx="9.4" cy="14.8" r="1" style="fill: var(--accent)"/><circle cx="14.6" cy="14.8" r="1" style="fill: var(--accent)"/></svg>`;

const SHAPE_ICONS = {
  auto: '<rect x="7" y="6" width="34" height="20" rx="8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="3 3"/><path d="M24 10.5l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4z"/>',
  round: '<rect x="8" y="6" width="34" height="20" rx="8"/><path d="M9.5 12 3 15.5l6.5 3z"/>',
  pill: '<rect x="5" y="7" width="38" height="18" rx="9"/>',
  square: '<rect x="8" y="6" width="34" height="20" rx="1.5"/><path d="M9.5 12 3 15.5l6.5 3z"/>',
  messenger: '<path d="M8 6h28a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6z"/>',
  thought: '<rect x="9" y="3" width="34" height="20" rx="10"/><circle cx="13" cy="26" r="2.8"/><circle cx="8" cy="29.5" r="1.6"/>',
  shout: '<path d="M5 5l6 3.5 5-4 5 4 5-4 5 4 5-4 5 4 3-3.5-1 7.5 3 4.5-3 4.5 1 7.5-4-3.5-5 4-5-4-5 4-5-4-5 4-5-4-4 3.5 1-7.5-3-4.5 3-4.5z"/>',
  outline: '<rect x="8" y="6" width="34" height="20" rx="8" fill="none" stroke="currentColor" stroke-width="2"/>',
  dashed: '<rect x="8" y="6" width="34" height="20" rx="8" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 3"/>',
  minimal: '<rect x="8" y="6" width="3" height="20" rx="1.5"/><rect x="15" y="10" width="25" height="3.5" rx="1.75" opacity=".5"/><rect x="15" y="18.5" width="17" height="3.5" rx="1.75" opacity=".5"/>',
  plain: '<rect x="8" y="10" width="32" height="3.5" rx="1.75" opacity=".55"/><rect x="8" y="18.5" width="22" height="3.5" rx="1.75" opacity=".55"/>',
  game: '<rect x="4" y="9" width="40" height="19" rx="2.5"/><rect x="7" y="4" width="15" height="7" rx="1.5"/><rect x="7.5" y="12" width="33" height="13" rx="1" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.2"/><path d="M36 20.5h4l-2 2.5z" fill="#fff" fill-opacity=".8"/>',
  retro: '<rect x="12" y="8" width="32" height="20" opacity=".45"/><rect x="8" y="4" width="32" height="20"/><path d="M8.5 10 3 13l5.5 3z"/>',
  comic: '<rect x="8" y="5" width="35" height="21" rx="10" fill="none" stroke="currentColor" stroke-width="3"/><path d="M9.5 11 2.5 15l7 3.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>',
  system: '<rect x="8" y="10" width="32" height="12" rx="6" opacity=".45"/><rect x="15" y="14.8" width="18" height="2.4" rx="1.2"/>',
};
const WRAP_ICONS = {
  block: '<rect x="4" y="3" width="40" height="3" rx="1.5" opacity=".45"/><rect x="14" y="9" width="20" height="14" rx="2"/><rect x="4" y="26" width="40" height="3" rx="1.5" opacity=".45"/>',
  float: '<rect x="4" y="4" width="17" height="14" rx="2"/><rect x="25" y="4" width="19" height="3" rx="1.5" opacity=".45"/><rect x="25" y="9.5" width="19" height="3" rx="1.5" opacity=".45"/><rect x="25" y="15" width="19" height="3" rx="1.5" opacity=".45"/><rect x="4" y="21" width="40" height="3" rx="1.5" opacity=".45"/><rect x="4" y="26.5" width="30" height="3" rx="1.5" opacity=".45"/>',
  free: '<rect x="4" y="4" width="40" height="3" rx="1.5" opacity=".3"/><rect x="4" y="10" width="40" height="3" rx="1.5" opacity=".3"/><rect x="4" y="16" width="40" height="3" rx="1.5" opacity=".3"/><rect x="4" y="22" width="30" height="3" rx="1.5" opacity=".3"/><rect x="24" y="8" width="18" height="16" rx="2" transform="rotate(8 33 16)"/><path d="M40 22l4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
};
const wrapSvg = (k) => `<svg viewBox="0 0 48 32" fill="currentColor" aria-hidden="true">${WRAP_ICONS[k]}</svg>`;
const shapeSvg = (k) => `<svg viewBox="0 0 48 32" fill="currentColor" aria-hidden="true">${SHAPE_ICONS[k]}</svg>`;

/* =========================================================
   기본 데이터
   ========================================================= */
const STORE_KEY = 'excerpt-studio-v1';

const FONT_GROUPS = { sans: '고딕', serif: '명조', hand: '손글씨', display: '디스플레이', sys: '시스템' };
const FONTS = [
  { n: 'Pretendard', label: '프리텐다드', g: 'sans', css: 'https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/pretendard-dynamic-subset.min.css' },
  { n: 'Noto Sans KR', label: '본고딕', g: 'sans', w: '300;400;500;700;900' },
  { n: 'Paperlogy', label: '페이퍼로지', g: 'sans', css: 'fonts/paperlogy.css' },
  { n: 'Nanum Gothic', label: '나눔고딕', g: 'sans', w: '400;700;800' },
  { n: 'Gowun Dodum', label: '고운돋움', g: 'sans', w: '400' },
  { n: 'IBM Plex Sans KR', label: 'IBM Plex Sans KR', g: 'sans', w: '300;400;500;700' },
  { n: 'Gothic A1', label: 'Gothic A1', g: 'sans', w: '300;400;500;700;900' },
  { n: 'Noto Serif KR', label: '본명조', g: 'serif', w: '300;400;500;700;900' },
  { n: 'Nanum Myeongjo', label: '나눔명조', g: 'serif', w: '400;700;800' },
  { n: 'Gowun Batang', label: '고운바탕', g: 'serif', w: '400;700' },
  { n: 'Hahmlet', label: '함렛', g: 'serif', w: '300;400;500;700' },
  { n: 'Song Myung', label: '송명', g: 'serif', w: '400' },
  { n: 'Nanum Pen Script', label: '나눔손글씨 펜', g: 'hand', w: '400' },
  { n: 'Gaegu', label: '개구', g: 'hand', w: '300;400;700' },
  { n: 'Hi Melody', label: '하이멜로디', g: 'hand', w: '400' },
  { n: 'Gamja Flower', label: '감자꽃', g: 'hand', w: '400' },
  { n: 'Poor Story', label: '푸어스토리', g: 'hand', w: '400' },
  { n: 'Yeon Sung', label: '연성', g: 'hand', w: '400' },
  { n: 'East Sea Dokdo', label: '동해독도', g: 'hand', w: '400' },
  { n: 'Jua', label: '주아', g: 'display', w: '400' },
  { n: 'Galmuri14', label: '갈무리14 (도트)', g: 'display', css: 'https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css' },
  { n: 'Galmuri11', label: '갈무리11 (도트)', g: 'display', css: 'https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css' },
  { n: 'Galmuri9', label: '갈무리9 (도트)', g: 'display', css: 'https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css' },
  { n: 'Do Hyeon', label: '도현', g: 'display', w: '400' },
  { n: 'Black Han Sans', label: '검은고딕', g: 'display', w: '400' },
  { n: 'Dongle', label: '동글', g: 'display', w: '300;400;700' },
  { n: 'Orbit', label: '오르빗', g: 'display', w: '400' },
  { n: 'system-ui', label: '시스템 고딕', g: 'sys', sys: true },
  { n: 'serif', label: '시스템 명조', g: 'sys', sys: true },
  { n: 'monospace', label: '고정폭', g: 'sys', sys: true },
];

const SHAPES = [
  ['round', '둥근'], ['pill', '알약'], ['square', '각진'], ['messenger', '메신저'], ['thought', '생각'],
  ['shout', '외침'], ['outline', '외곽선'], ['dashed', '점선'], ['minimal', '라인'], ['plain', '텍스트'],
  ['game', '게임창'], ['retro', '레트로'], ['comic', '만화'], ['system', '시스템'],
];
const TRI_TAIL = ['round', 'pill', 'square', 'outline', 'dashed', 'retro', 'comic'];
const SIDES = [['left', '왼쪽'], ['center', '가운데'], ['right', '오른쪽']];
const ALIGN3 = [['left', '왼쪽'], ['center', '가운데'], ['right', '오른쪽']];
const ALIGN4 = [...ALIGN3, ['justify', '양쪽']];
const WEIGHTS = [[300, '얇게'], [400, '보통'], [500, '중간'], [700, '굵게'], [900, '아주 굵게']];
const RATIOS = [
  ['1:1', '1:1'], ['4:5', '4:5'], ['3:4', '3:4'], ['2:3', '2:3'],
  ['9:16', '9:16'], ['16:9', '16:9'], ['4:3', '4:3'], ['3:1', '트위터 헤더'], ['auto', '자유'],
];
const SWATCHES = [
  '#ffffff', '#f7f3ea', '#f2f4f6', '#e5e8eb', '#b0b8c1', '#6b7684', '#333d4b', '#000000',
  '#ffe066', '#ffc078', '#ff8787', '#f783ac', '#da77f2', '#9775fa', '#748ffc', '#4dabf7',
  '#3bc9db', '#38d9a9', '#69db7c', '#a9e34b', '#e3a6a6', '#c8a46a', '#33415c', '#191f28',
];

const SAMPLE = `여우가 나타난 건 그때였다.

여우: "안녕."
어린 왕자: "안녕. 너는 누구니? 정말 예쁘구나."
여우: "나는 여우야."
어린 왕자: "이리 와서 나랑 놀자. 난 지금 너무 슬퍼."
여우: "난 너랑 놀 수 없어. 아직 길들여지지 않았거든."
어린 왕자: "‘길들인다’는 게 뭐야?"
여우: "그건 ==관계를 맺는다==는 뜻이야."

여우는 [[@원문은 apprivoiser · 천천히 관계를 맺는다는 뜻|길들이기]] 전과 뒤가 어떻게 다른지 차근차근 들려주었다.[^1]

| 길들이기 전 | 길들인 뒤 |
| 수많은 여우 중 하나 | 세상에 하나뿐인 여우 |
| 밀밭은 아무 의미 없음 | 금빛 밀밭을 보면 네가 떠오름 |

---

여우: "내 비밀은 아주 간단해. **마음으로 보아야 잘 보여.** 가장 중요한 건 눈에 보이지 않아."

[^1]: 앙투안 드 생텍쥐페리, 『어린 왕자』 제21장을 옮겨 적었어요.`;

const DEFAULTS = {
  text: SAMPLE,
  title: '어린 왕자',
  subtitle: 'XXI · 여우', // 제목 아래 작은 한 줄 (등록 배경의 {{소제목}}도 이 값)
  credit: '앙투안 드 생텍쥐페리',
  creator: '',
  parse: { auto: true, formats: ['dq', 'sq', 'corner', 'wcorner'], custom: [], mode: 'marked', inline: false, strip: true, nameless: 'none', blank: 'para1', blankV3: true, mergeTl: true, tlShow: 'both', autoChars: true },
  typo: { cols: { on: false, n: 2, gap: 28, rule: 'none', ruleW: 1, ruleColor: '#cccccc', fill: 'auto' }, tbl: { style: 'solid', w: 1, color: '#bbbbbb', head: true }, fn: { pos: 'page', mark: 'num', scale: 80, style: 'solid', w: 1, color: '#bbbbbb' }, font: 'Noto Serif KR', fontCustom: '', size: 15, lh: 1.75, ls: -0.01, weight: 400, color: '#2a2826', align: 'left', gap: 10, indentOn: false, indent: 1, indentWhere: 'all', hl: '#ffe58a', hlStyle: 'under',
    wordBreak: 'auto', noOrphan: true, ws: 0, palt: false, kern: true, alignLast: 'auto', measure: 0, dropcap: false, dropLines: 2, annoColor: '#e8506a',
    // 옆 메모: 문장 · 말풍선 · 이미지 · 상자 바로 옆(또는 아래)에 다는 작은 멘트
    note: { w: 28, scale: 82, color: '#222222', mark: 'none', ul: true },
    ulStyle: 'solid', ulColorOn: false, ulColor: '#e8506a',
    // 괄호 안 글자: ( ) 안을 본문과 다르게 (크기는 둘레 글자에 대한 비율)
    paren: { on: false, fontOn: false, font: 'Gowun Batang', fontCustom: '', scale: 90, weight: 0, colorOn: false, color: '#8b95a1', italic: false },
    // 번역 줄: 말풍선 안 원문 아래에 붙는 번역 (크기는 원문에 대한 비율 · 괄호 꾸미기와 따로)
    tl: { scale: 86, opacity: 72, weight: 0, italic: false, colorOn: false, color: '#8b95a1', fontOn: false, font: 'Gowun Batang', fontCustom: '', gap: 0, line: 'none' } },
  head: { font: 'Noto Serif KR', fontCustom: '', size: 19, weight: 700, color: '#1d1c1a', align: 'left', creditFont: 'Noto Serif KR', creditFontCustom: '', creditSize: 11.5, creditWeight: 400, creditColor: '#8a857c', creatorFont: 'Noto Serif KR', creatorFontCustom: '', creatorSize: 11.5, creatorWeight: 700, creatorColor: '#6b665e', creditAlign: 'right', creditLayout: 'inline', quoteMark: false, accent: '#c8a46a', subSize: 13, subWeight: 400, subColor: '#8a857c' },
  bubble: {
    speech: 'round', tail: true, side: 'left',
    font: 'Pretendard', fontCustom: '', size: 14, lh: 1.55, ls: 0, weight: 400,
    bg: '#ffffff', color: '#222222', border: '#2b2a27', bw: 0, radius: 14, px: 12, py: 8, maxw: 78, shadow: true, gap: 12,
    avatar: true, avatarSize: 34, avatarShape: 'circle', avEmpty: 'letter', showName: true, groupSame: true, nameAlign: 'bubble', nameVAlign: 'text', namePos: 'top', nameW: 0, nameSize: 10.5, nameColor: '#6b665e', metaColor: '#e8a400',
  },
  canvas: { ratio: 'auto', width: 600, pad: 40, bgType: 'solid', bg: '#f7f3ea', bg2: '#e6dcc8', gradType: 'linear', gradAngle: 160, pattern: 'dots', patColor: '#8a7f6a', patOpacity: 0.22, patSize: 18, bgImage: '', overlay: 0, overlayColor: '#000000', valign: 'flex-start', fit: false, paginate: true, pageNum: false, scale: 2,
    padSides: { on: false, t: 40, r: 40, b: 40, l: 40 }, // 네 방향 여백 따로 (켜면 '바깥 여백' 대신)
    twGuide: true, twLook: 'guide' }, // 트위터 헤더(3:1)에서 가려지는 곳을 미리보기에 빨갛게 (저장 이미지에는 안 나옴)
  chars: [
    { id: 'c1', name: '어린 왕자', avatar: '', side: 'left', shape: '', custom: true, bg: '#fff6d8', color: '#3a3226', border: '#fff6d8' },
    { id: 'c2', name: '여우', avatar: '', side: 'right', shape: '', custom: true, bg: '#f3a35c', color: '#ffffff', border: '#f3a35c' },
  ],
  charFolders: [], // 캐릭터 폴더: { id, name } · 캐릭터마다 folders: [id…] (여러 폴더에 넣을 수 있음)
  overrides: {},
  memoStyle: {}, // 메모마다 모양: { 'w:메모' | 'b:메모': { color, scale, mark } }
  memoPos: {}, // 메모마다 직접 옮긴 자리 · 폭: { key: { dx, dy, w } }
  mySkins: [], // 내 스킨: { id, name, html, css }
  bgOwnText: false, // HTML 배경 안의 제목 · 출처 대신 발췌기가 직접 (꾸미기 › 서체 글꼴 · 정렬 적용)
  bgPad: { on: false, t: 40, r: 40, b: 40, l: 40 }, // HTML 배경의 글 자리를 직접 맞춤 (px)
  typoCheck: true, // 미리보기에서 남은 서식 기호 · 흔한 맞춤법 실수를 물결 밑줄로 (저장 이미지에는 안 나옴)
  typoIgnore: [], // '이대로 둘게요'를 누른 글자
  palette: [], // 내 팔레트: 자주 쓰는 색 (모든 색 고르기 창에서 꺼내 씀)
  skin: '',
  bgHtml: '',
  bgRef: '', // 등록된 배경 파일 (코드는 저장하지 않음)
  scene: { show: true, place: '', alive: '', total: '' },
  // 미니홈피 배경: 프레임 · 바탕 색, 방문자 수, 마이룸 사진 · 말풍선, TALK! TALK! 한마디
  hompy: { frame: '#8fd0e6', bg: '#eceff3', today: '', total: '', room: '', say: '', talk: [] },
  // 다이어리 배경: 표지 색, 날짜(비우면 오늘), 날씨, 메모지 제목 · 내용, 키링 글자
  accord: { sub: '', char: '', dark: false },
  diary: { color: '#ff8a80', date: '', weather: 'sun', memoTitle: 'to do ♡', todo: '✓ 장보기\n✓ 발췌하기\n☐ 헬스장 등록', beads: 'LOVE', keyring: true },
  boxes: {},    // 글 사이에 넣은 HTML 상자: id → { preset, code, head, text, w(%), align }
  mask: { words: [], kind: '모자이크', profanity: false }, // 가릴 단어 · 비속어 자동 가리기 (글은 그대로, 그림에서만 가림)
  images: {},   // 글자처럼 넣은 이미지: id → { src, w(%), align }
  stickers: [], // 자유 배치 이미지: { id, src, x, y, w(px), rot, layer: 'front'|'back', page, op }
  file: { prefix: true, date: true, pair: '', title: '', number: false },
};

const SKINS = {
  note: {
    name: '줄 노트',
    css: `/* 줄 노트: 본문 행간(크기×행간)을 30px에 맞추면 줄과 글자가 맞아요 */
.card {
  background-image:
    linear-gradient(90deg, transparent 30px, #f0b4b4 30px, #f0b4b4 31px, transparent 31px),
    repeating-linear-gradient(transparent 0 29px, #dbe4ee 29px 30px);
}`,
  },
  film: {
    name: '영화 자막',
    css: `/* 영화 자막: 사진 없이 가운데 정렬된 대사 */
.msg, .msg-right { flex-direction: column; align-items: center; gap: 4px; }
.msg .msg-body { align-items: center; max-width: 100%; }
.avatar { display: none; }
.bubble { background: none; border: 0; box-shadow: none; padding: 0; text-align: center; clip-path: none; color: var(--b-color); }
.bubble::before, .bubble::after { display: none; }
.narr { text-align: center; font-style: italic; opacity: .75; }`,
  },
  pastel: {
    name: '파스텔 그라데이션',
    css: `.card {
  background-image: linear-gradient(160deg, #ffe3ec 0%, #ece6ff 50%, #dff3ff 100%);
}
.card { --b-shadow: drop-shadow(0 4px 10px rgba(120, 100, 180, .18)); }`,
  },
  vintage: {
    name: '빈티지 액자',
    css: `.card {
  background-image: radial-gradient(ellipse at center, transparent 55%, rgba(90, 60, 20, .25) 100%);
}
.card::after {
  content: ""; position: absolute; inset: 14px; pointer-events: none;
  border: 1px solid rgba(80, 55, 30, .35);
  outline: 1px solid rgba(80, 55, 30, .2); outline-offset: 4px;
}`,
  },
  rpg: {
    name: '고전 RPG',
    css: `/* 고전 RPG 도트: 검정 · 가는 금선 두 줄 + 모서리 넝쿨 무늬 · 평면 금선 창 · 금 명판 (도트 글꼴: 갈무리, OFL) */
.card {
  background-image: radial-gradient(rgba(212,173,85,.06) 1px, transparent 1.3px);
  background-size: 6px 6px;
}
/* 가는 금선 두 줄 (모서리 무늬 앞에서 끊김) + 네 모서리 넝쿨 */
.card::before {
  content: ""; position: absolute; inset: 8px; pointer-events: none; z-index: 3;
  background:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='130' height='130' viewBox='0 0 130 130'%3E%3Cg transform='translate%280 0%29 scale%281 1%29'%3E%0A%3Cg%3E%0A%3Cpath d='M30 13 C 46 19%2C 58 9%2C 74 12 C 84 14%2C 90 20%2C 98 17' fill='none' stroke='%23d4ad55' stroke-width='2.2' stroke-linecap='round'/%3E%0A%3Cpath d='M98 17 C 106 14%2C 107 6%2C 101 5 C 96 4%2C 95 10%2C 99 10' fill='none' stroke='%23d4ad55' stroke-width='1.8' stroke-linecap='round'/%3E%0A%3Cpath d='M44 15 C 48 5%2C 58 2%2C 64 6 C 57 6%2C 51 10%2C 44 15 Z' fill='%23d4ad55'/%3E%0A%3Cpath d='M60 13 C 66 22%2C 76 25%2C 82 21 C 75 20%2C 68 17%2C 60 13 Z' fill='%23d4ad55'/%3E%0A%3Cpath d='M70 10 C 74 4%2C 81 3%2C 85 6 C 80 6%2C 75 8%2C 70 10 Z' fill='%23d4ad55'/%3E%0A%3Ccircle cx='88' cy='25' r='1.6' fill='%23d4ad55'/%3E%3Ccircle cx='112' cy='14' r='1.3' fill='%23d4ad55'/%3E%0A%3Cpath d='M108 14 H 130' stroke='%23d4ad55' stroke-width='1.5'/%3E%3Cpath d='M112 18.5 H 130' stroke='%23d4ad55' stroke-width='1'/%3E%0A%3C/g%3E%3Cg transform='matrix%280 1 1 0 0 0%29'%3E%0A%3Cpath d='M30 13 C 46 19%2C 58 9%2C 74 12 C 84 14%2C 90 20%2C 98 17' fill='none' stroke='%23d4ad55' stroke-width='2.2' stroke-linecap='round'/%3E%0A%3Cpath d='M98 17 C 106 14%2C 107 6%2C 101 5 C 96 4%2C 95 10%2C 99 10' fill='none' stroke='%23d4ad55' stroke-width='1.8' stroke-linecap='round'/%3E%0A%3Cpath d='M44 15 C 48 5%2C 58 2%2C 64 6 C 57 6%2C 51 10%2C 44 15 Z' fill='%23d4ad55'/%3E%0A%3Cpath d='M60 13 C 66 22%2C 76 25%2C 82 21 C 75 20%2C 68 17%2C 60 13 Z' fill='%23d4ad55'/%3E%0A%3Cpath d='M70 10 C 74 4%2C 81 3%2C 85 6 C 80 6%2C 75 8%2C 70 10 Z' fill='%23d4ad55'/%3E%0A%3Ccircle cx='88' cy='25' r='1.6' fill='%23d4ad55'/%3E%3Ccircle cx='112' cy='14' r='1.3' fill='%23d4ad55'/%3E%0A%3Cpath d='M108 14 H 130' stroke='%23d4ad55' stroke-width='1.5'/%3E%3Cpath d='M112 18.5 H 130' stroke='%23d4ad55' stroke-width='1'/%3E%0A%3C/g%3E%0A%3Cpath d='M31 13 C 14 8%2C 6 20%2C 12 30 C 17 38%2C 29 34%2C 27 26 C 25 20%2C 18 22%2C 20 27' fill='none' stroke='%23d4ad55' stroke-width='2.4' stroke-linecap='round'/%3E%0A%3Cpath d='M13 31 C 8 46%2C 18 52%2C 24 46' fill='none' stroke='%23d4ad55' stroke-width='2.2' stroke-linecap='round'/%3E%0A%3Cpath d='M28 28 C 36 32%2C 40 40%2C 46 40 C 52 40%2C 54 33%2C 49 31 C 45 30%2C 44 35%2C 47 36' fill='none' stroke='%23d4ad55' stroke-width='1.8' stroke-linecap='round'/%3E%0A%3Cpath d='M28 28 C 32 36%2C 32 44%2C 40 48 C 34 48%2C 30 44%2C 28 28 Z' fill='%23d4ad55'/%3E%0A%3Cpath d='M6 6 L 10 2 L 14 6 L 10 10 Z' fill='%23d4ad55'/%3E%0A%3Ccircle cx='52' cy='50' r='1.6' fill='%23d4ad55'/%3E%0A%3C/g%3E%3C/svg%3E") left top / 130px 130px no-repeat,
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='130' height='130' viewBox='0 0 130 130'%3E%3Cg transform='translate%28130 0%29 scale%28-1 1%29'%3E%0A%3Cg%3E%0A%3Cpath d='M30 13 C 46 19%2C 58 9%2C 74 12 C 84 14%2C 90 20%2C 98 17' fill='none' stroke='%23d4ad55' stroke-width='2.2' stroke-linecap='round'/%3E%0A%3Cpath d='M98 17 C 106 14%2C 107 6%2C 101 5 C 96 4%2C 95 10%2C 99 10' fill='none' stroke='%23d4ad55' stroke-width='1.8' stroke-linecap='round'/%3E%0A%3Cpath d='M44 15 C 48 5%2C 58 2%2C 64 6 C 57 6%2C 51 10%2C 44 15 Z' fill='%23d4ad55'/%3E%0A%3Cpath d='M60 13 C 66 22%2C 76 25%2C 82 21 C 75 20%2C 68 17%2C 60 13 Z' fill='%23d4ad55'/%3E%0A%3Cpath d='M70 10 C 74 4%2C 81 3%2C 85 6 C 80 6%2C 75 8%2C 70 10 Z' fill='%23d4ad55'/%3E%0A%3Ccircle cx='88' cy='25' r='1.6' fill='%23d4ad55'/%3E%3Ccircle cx='112' cy='14' r='1.3' fill='%23d4ad55'/%3E%0A%3Cpath d='M108 14 H 130' stroke='%23d4ad55' stroke-width='1.5'/%3E%3Cpath d='M112 18.5 H 130' stroke='%23d4ad55' stroke-width='1'/%3E%0A%3C/g%3E%3Cg transform='matrix%280 1 1 0 0 0%29'%3E%0A%3Cpath d='M30 13 C 46 19%2C 58 9%2C 74 12 C 84 14%2C 90 20%2C 98 17' fill='none' stroke='%23d4ad55' stroke-width='2.2' stroke-linecap='round'/%3E%0A%3Cpath d='M98 17 C 106 14%2C 107 6%2C 101 5 C 96 4%2C 95 10%2C 99 10' fill='none' stroke='%23d4ad55' stroke-width='1.8' stroke-linecap='round'/%3E%0A%3Cpath d='M44 15 C 48 5%2C 58 2%2C 64 6 C 57 6%2C 51 10%2C 44 15 Z' fill='%23d4ad55'/%3E%0A%3Cpath d='M60 13 C 66 22%2C 76 25%2C 82 21 C 75 20%2C 68 17%2C 60 13 Z' fill='%23d4ad55'/%3E%0A%3Cpath d='M70 10 C 74 4%2C 81 3%2C 85 6 C 80 6%2C 75 8%2C 70 10 Z' fill='%23d4ad55'/%3E%0A%3Ccircle cx='88' cy='25' r='1.6' fill='%23d4ad55'/%3E%3Ccircle cx='112' cy='14' r='1.3' fill='%23d4ad55'/%3E%0A%3Cpath d='M108 14 H 130' stroke='%23d4ad55' stroke-width='1.5'/%3E%3Cpath d='M112 18.5 H 130' stroke='%23d4ad55' stroke-width='1'/%3E%0A%3C/g%3E%0A%3Cpath d='M31 13 C 14 8%2C 6 20%2C 12 30 C 17 38%2C 29 34%2C 27 26 C 25 20%2C 18 22%2C 20 27' fill='none' stroke='%23d4ad55' stroke-width='2.4' stroke-linecap='round'/%3E%0A%3Cpath d='M13 31 C 8 46%2C 18 52%2C 24 46' fill='none' stroke='%23d4ad55' stroke-width='2.2' stroke-linecap='round'/%3E%0A%3Cpath d='M28 28 C 36 32%2C 40 40%2C 46 40 C 52 40%2C 54 33%2C 49 31 C 45 30%2C 44 35%2C 47 36' fill='none' stroke='%23d4ad55' stroke-width='1.8' stroke-linecap='round'/%3E%0A%3Cpath d='M28 28 C 32 36%2C 32 44%2C 40 48 C 34 48%2C 30 44%2C 28 28 Z' fill='%23d4ad55'/%3E%0A%3Cpath d='M6 6 L 10 2 L 14 6 L 10 10 Z' fill='%23d4ad55'/%3E%0A%3Ccircle cx='52' cy='50' r='1.6' fill='%23d4ad55'/%3E%0A%3C/g%3E%3C/svg%3E") right top / 130px 130px no-repeat,
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='130' height='130' viewBox='0 0 130 130'%3E%3Cg transform='translate%280 130%29 scale%281 -1%29'%3E%0A%3Cg%3E%0A%3Cpath d='M30 13 C 46 19%2C 58 9%2C 74 12 C 84 14%2C 90 20%2C 98 17' fill='none' stroke='%23d4ad55' stroke-width='2.2' stroke-linecap='round'/%3E%0A%3Cpath d='M98 17 C 106 14%2C 107 6%2C 101 5 C 96 4%2C 95 10%2C 99 10' fill='none' stroke='%23d4ad55' stroke-width='1.8' stroke-linecap='round'/%3E%0A%3Cpath d='M44 15 C 48 5%2C 58 2%2C 64 6 C 57 6%2C 51 10%2C 44 15 Z' fill='%23d4ad55'/%3E%0A%3Cpath d='M60 13 C 66 22%2C 76 25%2C 82 21 C 75 20%2C 68 17%2C 60 13 Z' fill='%23d4ad55'/%3E%0A%3Cpath d='M70 10 C 74 4%2C 81 3%2C 85 6 C 80 6%2C 75 8%2C 70 10 Z' fill='%23d4ad55'/%3E%0A%3Ccircle cx='88' cy='25' r='1.6' fill='%23d4ad55'/%3E%3Ccircle cx='112' cy='14' r='1.3' fill='%23d4ad55'/%3E%0A%3Cpath d='M108 14 H 130' stroke='%23d4ad55' stroke-width='1.5'/%3E%3Cpath d='M112 18.5 H 130' stroke='%23d4ad55' stroke-width='1'/%3E%0A%3C/g%3E%3Cg transform='matrix%280 1 1 0 0 0%29'%3E%0A%3Cpath d='M30 13 C 46 19%2C 58 9%2C 74 12 C 84 14%2C 90 20%2C 98 17' fill='none' stroke='%23d4ad55' stroke-width='2.2' stroke-linecap='round'/%3E%0A%3Cpath d='M98 17 C 106 14%2C 107 6%2C 101 5 C 96 4%2C 95 10%2C 99 10' fill='none' stroke='%23d4ad55' stroke-width='1.8' stroke-linecap='round'/%3E%0A%3Cpath d='M44 15 C 48 5%2C 58 2%2C 64 6 C 57 6%2C 51 10%2C 44 15 Z' fill='%23d4ad55'/%3E%0A%3Cpath d='M60 13 C 66 22%2C 76 25%2C 82 21 C 75 20%2C 68 17%2C 60 13 Z' fill='%23d4ad55'/%3E%0A%3Cpath d='M70 10 C 74 4%2C 81 3%2C 85 6 C 80 6%2C 75 8%2C 70 10 Z' fill='%23d4ad55'/%3E%0A%3Ccircle cx='88' cy='25' r='1.6' fill='%23d4ad55'/%3E%3Ccircle cx='112' cy='14' r='1.3' fill='%23d4ad55'/%3E%0A%3Cpath d='M108 14 H 130' stroke='%23d4ad55' stroke-width='1.5'/%3E%3Cpath d='M112 18.5 H 130' stroke='%23d4ad55' stroke-width='1'/%3E%0A%3C/g%3E%0A%3Cpath d='M31 13 C 14 8%2C 6 20%2C 12 30 C 17 38%2C 29 34%2C 27 26 C 25 20%2C 18 22%2C 20 27' fill='none' stroke='%23d4ad55' stroke-width='2.4' stroke-linecap='round'/%3E%0A%3Cpath d='M13 31 C 8 46%2C 18 52%2C 24 46' fill='none' stroke='%23d4ad55' stroke-width='2.2' stroke-linecap='round'/%3E%0A%3Cpath d='M28 28 C 36 32%2C 40 40%2C 46 40 C 52 40%2C 54 33%2C 49 31 C 45 30%2C 44 35%2C 47 36' fill='none' stroke='%23d4ad55' stroke-width='1.8' stroke-linecap='round'/%3E%0A%3Cpath d='M28 28 C 32 36%2C 32 44%2C 40 48 C 34 48%2C 30 44%2C 28 28 Z' fill='%23d4ad55'/%3E%0A%3Cpath d='M6 6 L 10 2 L 14 6 L 10 10 Z' fill='%23d4ad55'/%3E%0A%3Ccircle cx='52' cy='50' r='1.6' fill='%23d4ad55'/%3E%0A%3C/g%3E%3C/svg%3E") left bottom / 130px 130px no-repeat,
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='130' height='130' viewBox='0 0 130 130'%3E%3Cg transform='translate%28130 130%29 scale%28-1 -1%29'%3E%0A%3Cg%3E%0A%3Cpath d='M30 13 C 46 19%2C 58 9%2C 74 12 C 84 14%2C 90 20%2C 98 17' fill='none' stroke='%23d4ad55' stroke-width='2.2' stroke-linecap='round'/%3E%0A%3Cpath d='M98 17 C 106 14%2C 107 6%2C 101 5 C 96 4%2C 95 10%2C 99 10' fill='none' stroke='%23d4ad55' stroke-width='1.8' stroke-linecap='round'/%3E%0A%3Cpath d='M44 15 C 48 5%2C 58 2%2C 64 6 C 57 6%2C 51 10%2C 44 15 Z' fill='%23d4ad55'/%3E%0A%3Cpath d='M60 13 C 66 22%2C 76 25%2C 82 21 C 75 20%2C 68 17%2C 60 13 Z' fill='%23d4ad55'/%3E%0A%3Cpath d='M70 10 C 74 4%2C 81 3%2C 85 6 C 80 6%2C 75 8%2C 70 10 Z' fill='%23d4ad55'/%3E%0A%3Ccircle cx='88' cy='25' r='1.6' fill='%23d4ad55'/%3E%3Ccircle cx='112' cy='14' r='1.3' fill='%23d4ad55'/%3E%0A%3Cpath d='M108 14 H 130' stroke='%23d4ad55' stroke-width='1.5'/%3E%3Cpath d='M112 18.5 H 130' stroke='%23d4ad55' stroke-width='1'/%3E%0A%3C/g%3E%3Cg transform='matrix%280 1 1 0 0 0%29'%3E%0A%3Cpath d='M30 13 C 46 19%2C 58 9%2C 74 12 C 84 14%2C 90 20%2C 98 17' fill='none' stroke='%23d4ad55' stroke-width='2.2' stroke-linecap='round'/%3E%0A%3Cpath d='M98 17 C 106 14%2C 107 6%2C 101 5 C 96 4%2C 95 10%2C 99 10' fill='none' stroke='%23d4ad55' stroke-width='1.8' stroke-linecap='round'/%3E%0A%3Cpath d='M44 15 C 48 5%2C 58 2%2C 64 6 C 57 6%2C 51 10%2C 44 15 Z' fill='%23d4ad55'/%3E%0A%3Cpath d='M60 13 C 66 22%2C 76 25%2C 82 21 C 75 20%2C 68 17%2C 60 13 Z' fill='%23d4ad55'/%3E%0A%3Cpath d='M70 10 C 74 4%2C 81 3%2C 85 6 C 80 6%2C 75 8%2C 70 10 Z' fill='%23d4ad55'/%3E%0A%3Ccircle cx='88' cy='25' r='1.6' fill='%23d4ad55'/%3E%3Ccircle cx='112' cy='14' r='1.3' fill='%23d4ad55'/%3E%0A%3Cpath d='M108 14 H 130' stroke='%23d4ad55' stroke-width='1.5'/%3E%3Cpath d='M112 18.5 H 130' stroke='%23d4ad55' stroke-width='1'/%3E%0A%3C/g%3E%0A%3Cpath d='M31 13 C 14 8%2C 6 20%2C 12 30 C 17 38%2C 29 34%2C 27 26 C 25 20%2C 18 22%2C 20 27' fill='none' stroke='%23d4ad55' stroke-width='2.4' stroke-linecap='round'/%3E%0A%3Cpath d='M13 31 C 8 46%2C 18 52%2C 24 46' fill='none' stroke='%23d4ad55' stroke-width='2.2' stroke-linecap='round'/%3E%0A%3Cpath d='M28 28 C 36 32%2C 40 40%2C 46 40 C 52 40%2C 54 33%2C 49 31 C 45 30%2C 44 35%2C 47 36' fill='none' stroke='%23d4ad55' stroke-width='1.8' stroke-linecap='round'/%3E%0A%3Cpath d='M28 28 C 32 36%2C 32 44%2C 40 48 C 34 48%2C 30 44%2C 28 28 Z' fill='%23d4ad55'/%3E%0A%3Cpath d='M6 6 L 10 2 L 14 6 L 10 10 Z' fill='%23d4ad55'/%3E%0A%3Ccircle cx='52' cy='50' r='1.6' fill='%23d4ad55'/%3E%0A%3C/g%3E%3C/svg%3E") right bottom / 130px 130px no-repeat,
    linear-gradient(#d4ad55, #d4ad55) left 130px top 13.25px / calc(100% - 260px) 1.5px no-repeat,
    linear-gradient(#d4ad55, #d4ad55) left 130px top 18px / calc(100% - 260px) 1px no-repeat,
    linear-gradient(#d4ad55, #d4ad55) left 130px bottom 13.25px / calc(100% - 260px) 1.5px no-repeat,
    linear-gradient(#d4ad55, #d4ad55) left 130px bottom 18px / calc(100% - 260px) 1px no-repeat,
    linear-gradient(#d4ad55, #d4ad55) left 13.25px top 130px / 1.5px calc(100% - 260px) no-repeat,
    linear-gradient(#d4ad55, #d4ad55) left 18px top 130px / 1px calc(100% - 260px) no-repeat,
    linear-gradient(#d4ad55, #d4ad55) right 13.25px top 130px / 1.5px calc(100% - 260px) no-repeat,
    linear-gradient(#d4ad55, #d4ad55) right 18px top 130px / 1px calc(100% - 260px) no-repeat;
}
/* 평면 금선 창 (대화창 · 제목 명판 · 얼굴 액자 공통) */
.card-title, .bubble, .avatar {
  border: 4px solid transparent !important; border-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' shape-rendering='crispEdges'%3E%3Crect x='2' y='0' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='3' y='0' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='4' y='0' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='5' y='0' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='6' y='0' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='7' y='0' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='8' y='0' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='9' y='0' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='2' y='1' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='3' y='1' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='4' y='1' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='5' y='1' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='6' y='1' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='7' y='1' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='8' y='1' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='9' y='1' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='0' y='2' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='1' y='2' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='10' y='2' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='11' y='2' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='0' y='3' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='1' y='3' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='3' y='3' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='4' y='3' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='5' y='3' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='6' y='3' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='7' y='3' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='8' y='3' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='10' y='3' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='11' y='3' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='0' y='4' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='1' y='4' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='3' y='4' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='8' y='4' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='10' y='4' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='11' y='4' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='0' y='5' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='1' y='5' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='3' y='5' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='8' y='5' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='10' y='5' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='11' y='5' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='0' y='6' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='1' y='6' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='3' y='6' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='8' y='6' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='10' y='6' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='11' y='6' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='0' y='7' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='1' y='7' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='3' y='7' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='8' y='7' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='10' y='7' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='11' y='7' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='0' y='8' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='1' y='8' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='3' y='8' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='4' y='8' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='5' y='8' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='6' y='8' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='7' y='8' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='8' y='8' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='10' y='8' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='11' y='8' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='0' y='9' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='1' y='9' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='10' y='9' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='11' y='9' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='2' y='10' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='3' y='10' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='4' y='10' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='5' y='10' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='6' y='10' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='7' y='10' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='8' y='10' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='9' y='10' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='2' y='11' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='3' y='11' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='4' y='11' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='5' y='11' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='6' y='11' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='7' y='11' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='8' y='11' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='9' y='11' width='1' height='1' fill='%23d4ad55'/%3E%3C/svg%3E") 4 / 4px stretch !important;
  border-radius: 0 !important; background-clip: padding-box !important; image-rendering: pixelated;
  filter: none !important; box-shadow: none !important;
}
.card-title {
  width: fit-content; max-width: 100%; padding: .45em 1em .4em;
  letter-spacing: .04em; line-height: 1.4; background: #15100a;
}
.card-title::before, .card-title::after { content: none; }
.card-title .card-sub { letter-spacing: .06em; }
.bubble { padding-right: calc(var(--b-px) + 12px); }
.msg .bubble::after {
  content: ""; position: absolute; right: 7px; bottom: 7px; width: 9px; height: 6px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='7' height='4' shape-rendering='crispEdges'%3E%3Crect x='0' y='0' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='1' y='0' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='2' y='0' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='3' y='0' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='4' y='0' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='5' y='0' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='6' y='0' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='1' y='1' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='2' y='1' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='3' y='1' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='4' y='1' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='5' y='1' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='2' y='2' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='3' y='2' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='4' y='2' width='1' height='1' fill='%23d4ad55'/%3E%3Crect x='3' y='3' width='1' height='1' fill='%23d4ad55'/%3E%3C/svg%3E") center / contain no-repeat; image-rendering: pixelated;
}
/* 이름: 평면 금 명판 */
.msg .name {
  width: fit-content; margin: 0 0 -1px 10px; padding: 3px 8px 2px; position: relative; z-index: 1;
  font-family: 'Galmuri9', var(--b-font); font-weight: 400; letter-spacing: .04em; line-height: 1.3;
  background: #d4ad55; color: #1d1307 !important;
}
.msg-right .name { margin: 0 10px -1px 0; }
.avatar:not(:has(img)) { background: #15100a !important; color: #e8cf8a; }
.card-footer { letter-spacing: .04em; }
.divider { opacity: .55; }
mark { color: inherit; }`,
  },
  terminal: {
    name: '레트로 터미널',
    css: `.card { text-shadow: 0 0 6px rgba(77, 255, 136, .5); }
.bubble { border-radius: 0; }
.card::after {
  content: ""; position: absolute; inset: 0; pointer-events: none;
  background: repeating-linear-gradient(rgba(0,0,0,.22) 0 1px, transparent 1px 3px);
}`,
  },
  mafia: {
    name: '마피아 누아르',
    css: `/* 금빛 이중 테두리 · 담배 연기 같은 비네팅 · 필름 그레인 */
.card-title { letter-spacing: .18em; text-transform: uppercase; }
.card-title::after { content: ""; display: block; width: 48px; height: 1px; margin-top: .55em; background: #c9a35e; }
.name { letter-spacing: .14em; text-transform: uppercase; }
.bubble { border-left-width: 2px; }
.card::before {
  content: ""; position: absolute; inset: 14px; pointer-events: none; z-index: 2;
  border: 1px solid rgba(201, 163, 94, .55);
  outline: 1px solid rgba(201, 163, 94, .25); outline-offset: 5px;
}
.card::after {
  content: ""; position: absolute; inset: 0; pointer-events: none;
  background-image:
    radial-gradient(ellipse at 30% 20%, rgba(255, 240, 210, .06), transparent 45%),
    radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(0, 0, 0, .6) 100%),
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 .9 0 0 0 0 .8 0 0 0 .1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}`,
  },
  pager: {
    name: '삐삐',
    css: `/* 옛날 휴대폰 · 삐삐: 두꺼운 플라스틱 테두리, 회녹색 베젤, 옅은 초록 LCD 화면, 픽셀 그리드 */
.card { border-radius: 30px; }
.card-overlay {
  opacity: 1 !important; background: transparent !important; border-radius: 30px;
  box-shadow: inset 0 0 0 16px #34383d, inset 0 0 0 26px #8e9a93, inset 0 0 0 27px rgba(0, 0, 0, .3), inset 0 6px 22px 27px rgba(30, 50, 25, .2);
}
.card::before {
  content: ""; position: absolute; inset: 27px; pointer-events: none; border-radius: 6px;
  background:
    repeating-linear-gradient(0deg, rgba(40, 60, 35, .05) 0 1px, transparent 1px 3px),
    repeating-linear-gradient(90deg, rgba(40, 60, 35, .04) 0 1px, transparent 1px 3px),
    radial-gradient(ellipse at 30% 20%, rgba(255, 255, 255, .25), transparent 55%);
}
.card::after {
  content: "■■■■□  12:00"; position: absolute; top: 36px; right: 42px;
  font: 700 10px/1 ui-monospace, Menlo, monospace; letter-spacing: .12em; color: rgba(38, 56, 34, .7);
}
.card-title { letter-spacing: .08em; }
.name { letter-spacing: .06em; }
.bubble { letter-spacing: .02em; }`,
  },
  igdm: {
    name: '인스타 DM',
    css: `/* 보낸 메시지는 보라 → 파랑 그라데이션 알약 말풍선 */
.msg-right .bubble { background: linear-gradient(135deg, #8a3ffc 0%, #5b5cf6 45%, #3797f0 100%); border-color: transparent; color: #fff; }
.name { font-weight: 600; letter-spacing: .01em; }`,
  },
  wedding: {
    name: '웨딩',
    css: `/* 청첩장: 금빛 이중 선 테두리, 가운데 정렬 제목과 장식 */
.card::before {
  content: ""; position: absolute; inset: 18px; pointer-events: none; z-index: 2;
  border: 1px solid rgba(176, 141, 87, .55);
  outline: 1px solid rgba(176, 141, 87, .3); outline-offset: 5px;
}
.card-title { letter-spacing: .28em; font-weight: 500; text-align: center; padding-left: .28em; }
.card-footer .credit { text-align: center; }
.card-title::before, .card-title::after {
  content: ""; display: block; width: 44px; height: 1px; margin: 0 auto; background: #b08d57;
}
.card-title::before { margin-bottom: .75em; }
.card-title::after { margin-top: .7em; }
.name { letter-spacing: .16em; font-weight: 500; }
.bubble { letter-spacing: .01em; }
.credit { letter-spacing: .12em; }`,
  },
  agent: {
    name: '블랙 에이전트',
    css: `/* 흑백 정장 무드: 위아래 가는 흰 선, 빛이 번쩍이는 하이라이트 */
.card-title { letter-spacing: .32em; text-transform: uppercase; font-weight: 800; }
.name { letter-spacing: .22em; text-transform: uppercase; font-size: calc(var(--name-size) * .92); }
.card::after {
  content: ""; position: absolute; inset: 0; pointer-events: none;
  background:
    linear-gradient(rgba(255,255,255,.85), rgba(255,255,255,.85)) top 10px left 22px / calc(100% - 44px) 1px no-repeat,
    linear-gradient(rgba(255,255,255,.85), rgba(255,255,255,.85)) bottom 10px left 22px / calc(100% - 44px) 1px no-repeat,
    radial-gradient(circle at 88% 8%, rgba(255,255,255,.22), transparent 28%),
    linear-gradient(115deg, transparent 45%, rgba(255,255,255,.035) 50%, transparent 55%);
}
.bubble { letter-spacing: .01em; }`,
  },
  chungking: {
    name: '중경삼림 무드',
    css: `/* 네온 번짐 · 필름 그레인 · 비네팅 */
.card-title { letter-spacing: .14em; text-shadow: 1.5px 0 rgba(0, 255, 220, .45), -1.5px 0 rgba(255, 40, 90, .55), 0 0 14px rgba(255, 90, 78, .45); }
.bubble { text-shadow: 0 1px 2px rgba(0, 0, 0, .7), 0 0 10px rgba(255, 216, 74, .25); letter-spacing: .02em; }
.name { letter-spacing: .12em; text-transform: uppercase; }
.narr { text-shadow: 0 0 6px rgba(127, 209, 185, .18); }
.shape-plain .bubble { color: var(--b-color); }
.card::after {
  content: ""; position: absolute; inset: 0; pointer-events: none;
  background-image:
    radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(0, 0, 0, .55) 100%),
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .14 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}`,
  },
  polaroid: {
    name: '폴라로이드',
    css: `.card { box-shadow: inset 0 0 0 18px #ffffff, inset 0 0 0 19px rgba(0,0,0,.06); }
.card-footer { margin-top: 28px; }`,
  },
  glass: {
    name: '반투명 말풍선',
    css: `/* 배경 이미지와 함께 쓰면 좋아요 */
.bubble { --b-bg: rgba(255, 255, 255, .78); --b-border: rgba(255, 255, 255, .6); --b-bw: 1px; --b-color: #222; }
.msg-right .bubble { --b-bg: rgba(25, 31, 40, .78); --b-border: rgba(25, 31, 40, .78); --b-color: #fff; }
.card { --b-shadow: drop-shadow(0 6px 16px rgba(0, 0, 0, .14)); --name-color: rgba(255, 255, 255, .85); --credit-color: rgba(255, 255, 255, .7); }`,
  },
};

const TEMPLATES = [
  { id: 'paper', name: '따뜻한 종이', sub: '베이지 종이', pv: { bg: '#f7f3ea', fg: '#2b2a27', b1: '#ffffff', b2: '#33415c' }, set: {}, chars: [['#ffffff', '#222222', '#e3a6a6'], ['#33415c', '#ffffff', '#33415c']] },
  {
    id: 'clean', hidden: true, name: '미니멀 화이트', sub: '흰 배경 · 회색/파랑 말풍선', pv: { bg: '#ffffff', fg: '#191f28', b1: '#f2f4f6', b2: '#3182f6' },
    set: { typo: { font: 'Pretendard', color: '#191f28', lh: 1.8, ls: -0.02 }, head: { font: 'Pretendard', color: '#191f28', creditColor: '#8b95a1' }, bubble: { speech: 'messenger', bg: '#f2f4f6', color: '#191f28', shadow: false, nameColor: '#8b95a1' }, canvas: { bg: '#ffffff' } },
    chars: [['#f2f4f6', '#191f28', '#f2f4f6'], ['#3182f6', '#ffffff', '#3182f6']],
  },
  {
    id: 'night', name: '다크 노블', sub: '어두운 배경', pv: { bg: '#17171c', fg: '#e8e4dc', b1: '#2c2c36', b2: '#e8e4dc' },
    set: { typo: { color: '#e8e4dc' }, head: { color: '#ffffff', creditColor: '#8b8b99' }, bubble: { bg: '#26262f', color: '#f2f2f2', border: '#3a3a46', shadow: false, nameColor: '#a3a3b5' }, canvas: { bg: '#17171c' } },
    chars: [['#2c2c36', '#f2f2f2', '#5c5c70'], ['#e8e4dc', '#17171c', '#e8e4dc']],
  },
  {
    id: 'messenger', name: '카카오톡', sub: '하늘색 배경 · 노란 말풍선', pv: { bg: '#bacee0', fg: '#4a5a6a', b1: '#ffffff', b2: '#fee500' },
    set: { typo: { font: 'Pretendard', size: 12, color: '#4a5a6a', align: 'center', lh: 1.6 }, head: { font: 'Pretendard', size: 20, color: '#2c3a48', creditColor: '#5a6b7c' }, bubble: { speech: 'messenger', radius: 14, shadow: false, nameColor: '#4a5a6a', gap: 12 }, canvas: { bg: '#bacee0' } },
    chars: [['#ffffff', '#222222', '#ffffff'], ['#fee500', '#222222', '#fee500']],
  },
  {
    id: 'book', name: '단정한 페이지', sub: '미색 종이 · 글처럼 이어지는 대사', pv: { bg: '#fbfaf6', fg: '#2a2826', book: true },
    set: { typo: { font: 'Gowun Batang', size: 13.5, lh: 1.8, ls: -0.01, align: 'justify', indentOn: true, indent: 1, gap: 0, color: '#262422' }, head: { font: 'Gowun Batang', size: 16, align: 'center', color: '#262422', creditColor: '#8f8a80', creditAlign: 'center', creditSize: 11.5 }, bubble: { speech: 'plain', font: 'Gowun Batang', size: 13.5, lh: 1.8, avatar: false, showName: false, gap: 0 }, canvas: { bg: '#fbfaf6', ratio: '2:3', pad: 52, valign: 'flex-start', pageNum: true } },
    parse: { strip: false }, chars: null, charSide: 'left',
  },
  {
    id: 'quote', name: '인용 카드', sub: '베이지 · 큰 따옴표 장식', pv: { bg: '#f4efe6', fg: '#3a3229', q: '#b08d57', center: true },
    set: { typo: { font: 'Song Myung', size: 21, lh: 1.85, align: 'center', color: '#3a3229' }, head: { font: 'Song Myung', size: 20, align: 'center', color: '#3a3229', creditColor: '#9a8b76', creditAlign: 'center', quoteMark: true, accent: '#b08d57' }, bubble: { speech: 'plain', font: 'Song Myung', size: 19, avatar: false, showName: false, side: 'center' }, canvas: { bg: '#f4efe6', ratio: '1:1', pad: 64, fit: true, valign: 'center' } },
    chars: null, charSide: 'center',
  },
  {
    id: 'line', name: '라인', sub: '하늘색 · 초록 말풍선 · 프로필', pv: { bg: '#8fabd4', fg: '#3a4a5e', b1: '#ffffff', b2: '#a6e877', center: false },
    set: { typo: { font: 'Pretendard', size: 12, color: '#33475e', align: 'center', lh: 1.6 }, head: { font: 'Pretendard', size: 17, color: '#1f2d3d', creditColor: '#3f5571', creditAlign: 'center' }, bubble: { speech: 'round', font: 'Pretendard', size: 13.5, radius: 18, px: 13, py: 8, shadow: false, tail: true, gap: 10, avatar: true, avatarSize: 36, nameSize: 11, nameColor: '#33475e' }, canvas: { bg: '#8fabd4' } },
    chars: [['#ffffff', '#1d1d1d', '#ffffff'], ['#a6e877', '#1d2a10', '#a6e877']],
  },
  {
    id: 'chungking', name: '중경삼림 무드', sub: '네온 · 필름 그레인 · 노란 자막', pv: { bg: 'linear-gradient(160deg,#103129,#1b1f1a 55%,#3d1a17)', fg: '#e9dcc0', film: true, subtitle: '#ffd84a' },
    set: { typo: { font: 'Noto Serif KR', size: 13.5, color: '#e6dcc4', lh: 1.8, ls: 0.01 }, head: { font: 'Noto Serif KR', size: 19, weight: 700, color: '#ff5a4e', creditColor: '#7fd1b9', creatorColor: '#7fd1b9', align: 'left' }, bubble: { speech: 'plain', font: 'Noto Sans KR', size: 14, weight: 500, color: '#ffd84a', side: 'center', avatar: false, nameColor: '#ff8a7a', nameSize: 10.5, gap: 14 }, canvas: { bgType: 'gradient', bg: '#103129', bg2: '#3d1a17', gradAngle: 160, pad: 52 } },
    skin: SKINS.chungking.css, chars: [['#1b1f1a', '#ffd84a', '#1b1f1a'], ['#1b1f1a', '#9ff0d6', '#1b1f1a']], charSide: 'center',
  },
  {
    id: 'mafia', name: '마피아 누아르', sub: '검정 · 금빛 테두리 · 와인색 말풍선', pv: { bg: 'radial-gradient(ellipse at 30% 20%,#2a2420,#0d0b0a 70%)', fg: '#d9cdb6', b1: '#1f1b18', b2: '#5a1a1f', outline: '#c9a35e' },
    set: { typo: { color: '#d9cdb6' }, head: { color: '#e8d5a8', creditColor: '#8f7a55', creatorColor: '#c9a35e', accent: '#c9a35e' }, bubble: { speech: 'square', bg: '#1f1b18', color: '#efe6d4', border: '#c9a35e', bw: 1, radius: 2, shadow: false, nameColor: '#c9a35e' }, canvas: { bgType: 'gradient', gradType: 'radial', bg: '#2a2420', bg2: '#0b0a09' } },
    skin: SKINS.mafia.css, chars: [['#1f1b18', '#efe6d4', '#c9a35e'], ['#5a1a1f', '#f5e6dc', '#8a2a30']],
  },
  {
    id: 'agent', name: '블랙 에이전트', sub: '흑백 정장 · 가는 흰 선 · 플래시', pv: { bg: 'linear-gradient(115deg,#050505,#1a1a1a 55%,#050505)', fg: '#e8e8e8', b1: '#ffffff', b2: '#000000', outline: '#ffffff' },
    set: { typo: { color: '#d7d7d7' }, head: { color: '#ffffff', creditColor: '#8a8a8a', creatorColor: '#ffffff', accent: '#ffffff' }, bubble: { speech: 'square', bg: '#ffffff', color: '#0a0a0a', border: '#ffffff', bw: 1, radius: 0, shadow: false, nameColor: '#bdbdbd' }, canvas: { bgType: 'gradient', gradType: 'linear', gradAngle: 160, bg: '#141414', bg2: '#020202' } },
    skin: SKINS.agent.css, chars: [['#ffffff', '#0a0a0a', '#ffffff'], ['#000000', '#ffffff', '#ffffff']],
  },
  {
    id: 'imessage', name: '아이메시지', sub: '흰 배경 · 회색 / 파랑 말풍선', pv: { bg: '#ffffff', fg: '#1c1c1e', b1: '#e9e9eb', b2: '#0a84ff' },
    set: { typo: { color: '#1c1c1e' }, head: { color: '#1c1c1e', creditColor: '#8e8e93', creatorColor: '#1c1c1e' }, bubble: { speech: 'round', radius: 18, bg: '#e9e9eb', color: '#000000', border: '#e9e9eb', bw: 0, shadow: false, tail: true, nameColor: '#8e8e93' }, canvas: { bg: '#ffffff' } },
    chars: [['#e9e9eb', '#000000', '#e9e9eb'], ['#0a84ff', '#ffffff', '#0a84ff']],
  },
  {
    id: 'igdm', name: '인스타 DM', sub: '흰 배경 · 그라데이션 말풍선', pv: { bg: '#ffffff', fg: '#262626', b1: '#efefef', b2: 'linear-gradient(135deg,#8a3ffc,#3797f0)' },
    set: { typo: { color: '#262626' }, head: { color: '#262626', creditColor: '#8e8e8e', creatorColor: '#262626' }, bubble: { speech: 'pill', bg: '#efefef', color: '#262626', border: '#efefef', bw: 0, shadow: false, tail: false, nameColor: '#8e8e8e' }, canvas: { bg: '#ffffff' } },
    skin: SKINS.igdm.css, chars: [['#efefef', '#262626', '#efefef'], ['#5b5cf6', '#ffffff', '#5b5cf6']],
  },
  {
    id: 'wedding', name: '웨딩', sub: '아이보리 · 금빛 선 · 청첩장', pv: { bg: '#fbf8f2', fg: '#6b5a44', b1: '#ffffff', b2: '#f4ece0', outline: '#cdb68f', frame: true },
    set: { typo: { color: '#5e5040' }, head: { color: '#6b5232', creditColor: '#a8957a', creatorColor: '#8a6d45', align: 'center', creditAlign: 'center', accent: '#b08d57' }, bubble: { speech: 'square', radius: 2, bg: '#ffffff', color: '#4f4436', border: '#d9c7a6', bw: 1, shadow: false, nameColor: '#a0875f' }, canvas: { bg: '#fbf8f2' } },
    skin: SKINS.wedding.css, chars: [['#ffffff', '#4f4436', '#d9c7a6'], ['#f4ece0', '#4f4436', '#d9c7a6']],
  },
  {
    id: 'pager', name: '삐삐', sub: '옛날 휴대폰 프레임 · 옅은 초록 화면', pv: { bg: '#c9d8b3', fg: '#2f3f2a', b1: '#dfe9cc', b2: '#b3c69a', outline: '#4a5a40', frame: true },
    set: { typo: { color: '#2b3a27' }, head: { color: '#22301f', creditColor: '#4f6147', creatorColor: '#2b3a27' }, bubble: { speech: 'square', radius: 3, bg: '#dbe6c7', color: '#22301f', border: '#53664a', bw: 1.5, shadow: false, nameColor: '#3e5137' }, canvas: { bg: '#c9d8b3', pad: 64 } },
    skin: SKINS.pager.css, chars: [['#dbe6c7', '#22301f', '#53664a'], ['#b5c99a', '#22301f', '#53664a']],
  },
  {
    id: 'film', name: '영화 자막', sub: '검은 화면 · 자막형 대사', pv: { bg: '#000000', fg: '#9a9a9a', film: true },
    set: { typo: { font: 'Noto Sans KR', color: '#d8d8d8', size: 13 }, head: { font: 'Noto Sans KR', color: '#ffffff', creditColor: '#777777', align: 'center', creditAlign: 'center' }, bubble: { font: 'Noto Sans KR', size: 14.5, color: '#ffffff', nameColor: '#ffd43b', gap: 14 }, canvas: { bg: '#000000', ratio: '16:9', pad: 40, valign: 'center' } },
    skin: SKINS.film.css, chars: [['#000000', '#ffffff', '#000000'], ['#000000', '#ffffff', '#000000']],
  },
  {
    id: 'pastel', name: '파스텔', sub: '파스텔 그라데이션', pv: { bg: 'linear-gradient(160deg,#ffe3ec,#ece6ff 50%,#dff3ff)', fg: '#4a4560', b1: 'rgba(255,255,255,.9)', b2: '#b197fc' },
    set: { typo: { font: 'Gowun Dodum', color: '#4a4560' }, head: { font: 'Gowun Dodum', color: '#3b3552', creditColor: '#8a82a8' }, bubble: { speech: 'pill', font: 'Gowun Dodum', nameColor: '#8a7fb0' }, canvas: { bgType: 'gradient', bg: '#ffe3ec', bg2: '#dff3ff', gradAngle: 160 } }, chars: [['#ffffff', '#4a4560', '#ffffff'], ['#b197fc', '#ffffff', '#b197fc']],
  },
  {
    id: 'vintage', name: '빈티지', sub: '빈티지 종이 · 액자', pv: { bg: '#efe4cc', fg: '#3b2f22', b1: '#f8f0de', b2: '#8a7356', frame: true },
    set: { typo: { font: 'Nanum Myeongjo', color: '#3b2f22' }, head: { font: 'Nanum Myeongjo', color: '#2a2017', creditColor: '#7a6650' }, bubble: { speech: 'square', font: 'Nanum Myeongjo', bg: '#f8f0de', color: '#3b2f22', border: '#8a7356', bw: 1, shadow: false, nameColor: '#7a6650' }, canvas: { bg: '#efe4cc', pad: 56 } },
    skin: SKINS.vintage.css, chars: [['#f8f0de', '#3b2f22', '#8a7356'], ['#8a7356', '#f8f0de', '#8a7356']],
  },
  {
    id: 'rpg', name: '고전 RPG', sub: '검정 · 금빛 넝쿨 무늬 · 도트 대화창', pv: { bg: '#0b0906', fg: '#f3e6c4', b1: '#14100a', b2: '#1c160c', outline: '#d9b45a', frame: true },
    set: { typo: { font: 'Galmuri11', size: 11, lh: 2, color: '#efe2c0', hl: '#6b4f12', hlStyle: 'under', annoColor: '#d9b45a', note: { color: '#d9b45a' } }, head: { font: 'Galmuri11', size: 16.5, weight: 700, subSize: 11, creditFont: 'Galmuri9', creditSize: 9, creatorFont: 'Galmuri9', creatorSize: 9, color: '#f6e2a4', creditColor: '#a8894a', creatorColor: '#d9b45a', accent: '#d9b45a', subColor: '#c9a85a' },
      bubble: { font: 'Galmuri11', size: 11, lh: 1.85, avatar: true, avatarShape: 'square', avatarSize: 40, nameSize: 9, speech: 'square', tail: false, radius: 0, bg: '#14100a', color: '#f3e6c4', border: '#d9b45a', bw: 2, px: 12, py: 8, shadow: false, nameColor: '#120d06', gap: 12 }, canvas: { bg: '#0b0906', pad: 64 } },
    own: { typo: ['font', 'fontCustom', 'size', 'lh'], head: ['font', 'fontCustom', 'size', 'weight', 'creditFont', 'creditFontCustom', 'creditSize', 'creatorFont', 'creatorFontCustom', 'creatorSize'], bubble: ['font', 'fontCustom', 'size', 'lh', 'avatar', 'avatarShape', 'avatarSize', 'nameSize'], canvas: ['pad'] },
    skin: SKINS.rpg.css, chars: [['#14100a', '#f3e6c4', '#d9b45a'], ['#1c160c', '#f6e2a4', '#d9b45a']],
  },
  {
    id: 'terminal', name: '레트로 터미널', sub: '검정 화면 · 초록 글씨', pv: { bg: '#0b110b', fg: '#4dff88', b1: '#0b110b', b2: '#0b110b', outline: '#4dff88' },
    set: { typo: { font: 'monospace', color: '#4dff88', size: 13 }, head: { font: 'monospace', color: '#8dffb0', creditColor: '#2e9e57' }, bubble: { speech: 'square', font: 'monospace', bg: '#0b110b', color: '#4dff88', border: '#4dff88', bw: 1, shadow: false, nameColor: '#2e9e57', avatar: false }, canvas: { bg: '#0b110b' } },
    skin: SKINS.terminal.css, chars: [['#0b110b', '#4dff88', '#4dff88'], ['#0b110b', '#8dffb0', '#8dffb0']],
  },
];

/* 기본 디자인은 '미니멀 화이트' 템플릿. 템플릿은 중립 기본값(BASE_DESIGN) 위에 적용 */
const DESIGN_KEYS = ['typo', 'head', 'bubble', 'canvas'];
const BASE_DESIGN = Object.fromEntries(DESIGN_KEYS.map((k) => [k, copyState(DEFAULTS[k])]));
(() => {
  const t = TEMPLATES.find((x) => x.id === 'clean');
  for (const k of DESIGN_KEYS) DEFAULTS[k] = deepMerge(copyState(BASE_DESIGN[k]), t.set[k] || {});
  Object.assign(DEFAULTS.head, { creditFont: t.set.head.font, creatorFont: t.set.head.font, creatorColor: DEFAULTS.head.creditColor });
  // 기본: 얼굴 사진 끄기, 페이지 번호 끄기 (템플릿을 골라도 그대로 유지)
  for (const d of [DEFAULTS, BASE_DESIGN]) { d.bubble.avatar = false; d.canvas.pageNum = false; }
})();

// 위쪽 큰 탭 5개 → 안의 하위 화면(pane)들
const TABS = [
  { id: 'write', label: '글', icon: 'text', subs: ['text'] },
  { id: 'people', label: '인물', icon: 'person', subs: ['chars'] },
  { id: 'style', label: '꾸미기', icon: 'bubble', subs: ['tpl', 'bubble', 'typo', 'skin'] },
  { id: 'format', label: '판형', icon: 'frame', subs: ['canvas'] },
  { id: 'keep', label: '보관', icon: 'folder', subs: ['template'] },
];
const PANES = [
  { id: 'text', label: '글', icon: 'text', desc: '' },
  { id: 'tpl', label: '템플릿', icon: 'grid', desc: '서체 · 글자 크기 · 판형은 그대로 두고 디자인만 바꿔요.' },
  { id: 'bubble', label: '말풍선', icon: 'bubble', desc: '' },
  { id: 'chars', label: '인물', icon: 'person', desc: '' },
  { id: 'typo', label: '서체', icon: 'type', desc: '' },
  { id: 'canvas', label: '판형', icon: 'frame', desc: '' },
  { id: 'skin', label: '배경 · 스킨', icon: 'code', desc: '' },
  { id: 'template', label: '보관', icon: 'folder', desc: '' },
];

/* =========================================================
   유틸
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const mq = matchMedia('(max-width: 900px)');
const isMobile = () => mq.matches;

function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  let value;
  for (const [k, v] of Object.entries(attrs)) {
    if (v === false || v == null) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'value') value = v;
    else if (k === 'checked') el.checked = !!v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat()) {
    if (k == null || k === false) continue;
    el.append(k.nodeType ? k : document.createTextNode(k));
  }
  if (value !== undefined) el.value = value;
  return el;
}

/** 객체를 복사하되 문자열(이미지 dataURL 등)은 공유해서 메모리를 아낌 */
function copyState(o) {
  if (Array.isArray(o)) return o.map(copyState);
  if (o && typeof o === 'object') {
    const r = {};
    for (const k of Object.keys(o)) r[k] = copyState(o[k]);
    return r;
  }
  return o;
}

function deepMerge(base, extra) {
  if (Array.isArray(base)) return Array.isArray(extra) ? extra : base;
  if (typeof base !== 'object' || base === null) return extra === undefined ? base : extra;
  const out = { ...base };
  if (extra && typeof extra === 'object' && !Array.isArray(extra)) {
    for (const k of Object.keys(extra)) out[k] = k in base ? deepMerge(base[k], extra[k]) : extra[k];
  }
  return out;
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// 글자색: [[#e8506a|글자]] (안쪽 서식은 그대로)
const TC_RE = /\[\[(#[0-9a-fA-F]{3,8})\|([\s\S]+?)\]\]/g;
// 모자이크: [[%흐림|글자]] · [[%가림|글자]]
const MZ_RE = /\[\[%(흐림|가림|모자이크)\|([\s\S]+?)\]\]/g;
// 모자이크: 글자 색으로 칠한 칸들을 칸마다 다른 진하기로 (글자마다 무늬가 달라지게 글자로 씨앗을 만듦)
function mzPixStyle(seed) {
  let x = 2166136261;
  for (const ch of String(seed)) x = Math.imul(x ^ ch.codePointAt(0), 16777619);
  const rnd = () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return ((x >>> 0) % 1000) / 1000; };
  let rects = '';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 12; c++) rects += `<rect x="${c}" y="${r}" width="1" height="1" fill-opacity="${(0.18 + rnd() * 0.62).toFixed(2)}"/>`;
  const url = `url('data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 3" preserveAspectRatio="none" shape-rendering="crispEdges">${rects}</svg>`)}')`;
  return `-webkit-mask-image:${url};mask-image:${url}`;
}
const MZ_CLS = { 흐림: 'blur', 가림: 'bar', 모자이크: 'pix' };
function mzHtml(kind, t) {
  const c = MZ_CLS[kind] || 'pix';
  if (c === 'blur') return `<span class="mz mz-blur">${mzScramble(t)}</span>`;
  if (c === 'pix') return `<span class="mz mz-pix" style="${mzPixStyle(t)}">${t}</span>`;
  return `<span class="mz mz-bar">${t}</span>`;
}
// 가릴 단어: 글은 그대로 두고 미리보기 · 저장 이미지에서만 (캐릭터 이름 등) · 태그 밖 글자에만
// 비속어 자동 가리기: 자주 나오는 욕 · 변형 (‘년’ · ‘새끼’처럼 흔한 말에도 들어가는 글자는 욕으로 쓰인 모양일 때만)
const PROFANITY = [
  '(?:[씨쒸]\\s?[발빨벌펄팔바]+|시\\s?[발빨팔](?!점|역|택)|쓰[바벌])(?:놈|년|새끼|럼|롬|련|것)?', '씨부랄', '씨불', '썅', '쌍(?:놈|년|것)', 'ㅅㅂ', 'ㅆㅂ', 'ㅅ1ㅂ', 'ㅂㅅ', 'ㅄ', 'ㅈㄴ', 'ㅈ같',
  '[병븅빙]\\s?[신쉰딱]', '등신(?!대)', '머저리', '찐따', '쪼다',
  '좆(?:같|나|밥|만|까|도|되|빨)?', '좃같', '존나', '존내', '졸라(?!매)', '개같(?:은|이|네|다|아)',
  '지랄', '[염엠]병', '엿\\s?먹어', '육시랄', '빌어먹을',
  '(?:개|씹|좆|미친|썅|쌍|애)\\s?새[끼키]', '(?<![가-힣])(?:이|저|그|니|네)\\s?새[끼키]', '씹(?:새|창|년|놈|할|팔)', '후레(?:자식|놈|년)', '호로(?:자식|새끼|놈)', '개자식', '개놈', '잡놈',
  '(?:미친|(?<![0-9일이삼사오육칠팔구십백천만몇수])개|썅|쌍|잡|걸레|화냥|씹|더러운|천한|망할|못된|싸가지\\s?없는)\\s?년', '(?<![가-힣])년(?:놈|아|들아)', '(?<![가-힣])(?:이|저|그)\\s년(?:아|이|은|을|들|한테|이랑)',
  '미친\\s?(?:놈|새끼|것)', '니[애에]미', '니[애에]비', '느금마', '느그\\s?[애에]미', '애미\\s?(?:없|뒤진)',
  '\\bf+u+c+k+\\w*', '\\bmotherf\\w*', '\\bshit\\w*', '\\bbitch\\w*', '\\bbastards?\\b', '\\bassholes?\\b', '\\bcunts?\\b',
];
let maskMemo = { key: '', re: null };
function maskRe() {
  const m = state.mask || {};
  const words = (m.words || []).map((w) => String(w).trim()).filter(Boolean);
  const key = (m.profanity ? '욕|' : '') + words.join('\u0001');
  if (key !== maskMemo.key) {
    const parts = [...words].sort((a, b) => b.length - a.length).map((w) => esc(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    if (m.profanity) parts.push(...PROFANITY);
    maskMemo = { key, re: parts.length ? new RegExp(parts.join('|'), 'gi') : null };
  }
  return maskMemo.re;
}
function maskWords(html) {
  const re = maskRe();
  if (!re) return html;
  const kind = (state.mask && state.mask.kind) || '모자이크';
  return html.replace(/(<[^>]*>)|([^<]+)/g, (m, tag, txt) => tag || txt.replace(re, (w) => mzHtml(kind, w)));
}
const isMaskedName = (name) => { const re = maskRe(); if (!re || !name) return false; re.lastIndex = 0; const hit = re.test(esc(name)); re.lastIndex = 0; return hit; };
// 흐리게 가릴 글자는 폭이 비슷한 의미 없는 글자로 바꿔서 번진 모양으로도 알아볼 수 없게 (태그 · 띄어쓰기는 그대로)
const mzScramble = (t) => t.replace(/(<[^>]+>|&[#\w]+;)|([^\s<])/g, (m, tag, ch) => tag || (/[\x21-\x7e]/.test(ch) ? 'x' : '가'));
// 교정 메모: [[@메모|글자]] (안쪽 글자에 글자색이 있어도 됨)
const ANNO_RE = /\[\[@(\^|_|&gt;|>)?(~?)([^|\]\n]+)\|((?:\[\[#[0-9a-fA-F]{3,8}\|[\s\S]+?\]\]|[\s\S])+?)\]\]/g;
// 구분선: '---' (실선) 또는 '--- 물결'처럼 뒤에 모양 이름
const HR_KINDS = [['line', '실선'], ['dashed', '점선'], ['dotted', '동그란점선'], ['double', '이중선'], ['wave', '물결'], ['dots', '점'], ['stars', '별'], ['diamond', '다이아']];
const HR_BY_NAME = Object.fromEntries(HR_KINDS.map(([k, n]) => [n, k]));
// 각주 · 미주: 본문의 [^1] 자리에 번호, '[^1]: 내용' 줄은 각주 목록으로
const hasTable = () => /^\s*\|.*\|\s*$/m.test(state.text || '');
const hasFootnote = () => /^\s*\[\^[^\]\s]{1,20}\]:/m.test(state.text || '');
const FN_DEF_RE = /^\s*\[\^([^\]\s]{1,20})\]:\s*(.*)$/;
const FN_REF_RE = /\[\^([^\]\s]{1,20})\]/g;
let FN = { num: new Map(), defs: new Map() };
function fnPrepare() {
  const num = new Map(), defs = new Map();
  const lines = (state.text || '').split('\n');
  lines.forEach((l) => { const m = l.match(FN_DEF_RE); if (m) defs.set(m[1], m[2].trim()); });
  lines.forEach((l) => { if (FN_DEF_RE.test(l)) return; for (const m of l.matchAll(FN_REF_RE)) if (defs.has(m[1]) && !num.has(m[1])) num.set(m[1], num.size + 1); });
  FN = { num, defs };
}
// 각주 표시 모양: 1 2 3 · i ii iii · a b c · ① ② ③ · * † ‡ · ◆ ● ▲ (다 쓰면 두 번씩)
const FN_SYM = ['*', '†', '‡', '§', '‖', '¶'];
const FN_SHAPE = ['◆', '●', '▲', '■', '★', '♥'];
function fnRoman(n) {
  let out = '';
  [[1000, 'm'], [900, 'cm'], [500, 'd'], [400, 'cd'], [100, 'c'], [90, 'xc'], [50, 'l'], [40, 'xl'], [10, 'x'], [9, 'ix'], [5, 'v'], [4, 'iv'], [1, 'i']].forEach(([v, r]) => { while (n >= v) { out += r; n -= v; } });
  return out;
}
function fnLabel(n) {
  const cycle = (list) => list[(n - 1) % list.length].repeat(Math.floor((n - 1) / list.length) + 1);
  switch ((state.typo.fn || {}).mark) {
    case 'roman': return fnRoman(n);
    case 'alpha': { let s = '', k = n; while (k > 0) { k--; s = String.fromCharCode(97 + (k % 26)) + s; k = Math.floor(k / 26); } return s; }
    case 'circle': return n <= 20 ? String.fromCharCode(0x2460 + n - 1) : String(n);
    case 'star': return '*'.repeat(Math.min(n, 12));
    case 'sym': return cycle(FN_SYM);
    case 'shape': return cycle(FN_SHAPE);
    default: return String(n);
  }
}
// 표: | 칸 | 칸 | 줄이 이어지면 표 하나 (둘째 줄이 |---|---| 면 첫 줄은 머리줄)
const TBL_ROW = /^\|.*\|$/;
const TBL_SEP = /^\|(\s*:?-{2,}:?\s*\|)+$/;
function tableCells(row) {
  const masked = row.replace(/\[\[(?:#[0-9a-fA-F]{3,8}|%(?:흐림|가림)|@[^|\]\n]+)\|/g, (x) => x.replace('|', '\u0001'));
  return masked.slice(1, -1).split('|').map((c) => c.replace(/\u0001/g, '|').trim());
}
const CELL_PRE = /^\{\s*(#[0-9a-fA-F]{3,8})?\s*([<=>])?\s*\}\s*/;
const CELL_AL = { '<': 'left', '=': 'center', '>': 'right' };
function cellParse(raw) {
  const m = raw.match(CELL_PRE);
  return m ? { txt: raw.slice(m[0].length), bg: m[1] || '', al: CELL_AL[m[2]] || '', mk: m[2] || '' } : { txt: raw, bg: '', al: '', mk: '' };
}
function tableBlock(rows, line0) {
  const nLines = rows.length;
  let head = null, aligns = [];
  if (rows[1] && TBL_SEP.test(rows[1].replace(/\s+/g, ''))) {
    head = tableCells(rows[0]);
    aligns = tableCells(rows[1]).map((c) => (/^:-+:$/.test(c) ? 'center' : /-:$/.test(c) ? 'right' : ''));
    rows = rows.slice(2);
  }
  return { type: 'table', head: head && head.map(cellParse), aligns, rows: rows.map((r) => tableCells(r).map(cellParse)), line0, nLines, hasHead: !!head };
}
const PB_RE = /^(-{3,}|={3,})\s*다음\s?장$/;
const HR_RE = /^(-{3,}|\*{3,}|_{3,}|—{2,})\s*(\S+)?$/;
const hrLine = (k) => (k && k !== 'line' ? `--- ${HR_KINDS.find((x) => x[0] === k)[1]}` : '---');
const MEMO_POS = { '^': 'above', _: 'below', '>': 'side', '&gt;': 'side' }; // 화면용으로 바뀐 > 도 옆
const POS_MARK = { above: '^', below: '_', side: '>' };
// 속성 안에 원문을 넣을 때 다른 서식 기호가 바뀌지 않게 숫자 문자 참조로
const attrRaw = (t) => t.replace(/["\[\]*_~=|]/g, (c) => `&#${c.charCodeAt(0)};`);
function annoHtml(m, p, u, note, inner) {
  const N = state.typo.note || {};
  return `<span class="anno${u ? ' anno-ul' : ''}" data-src="${attrRaw(m)}"><span class="anno-t">${inner}</span><span class="anno-n">${note}</span></span>`;
}
function fmt(s) {
  return maskWords(esc(s)
    .replace(ANNO_RE, annoHtml)
    .replace(TC_RE, '<span class="tc" style="color:$1">$2</span>')
    .replace(FN_REF_RE, (m, k) => (FN.num.has(k) ? `<sup class="fn-ref" data-fn="${FN.num.get(k)}">${fnLabel(FN.num.get(k)).replace(/\*/g, '&#42;')}</sup>` : m))
    .replace(MZ_RE, (m, k, t) => mzHtml(k, t))
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/__(.+?)__/g, '<u>$1</u>')
    .replace(/~~(.+?)~~/g, '<s>$1</s>')
    .replace(/==(.+?)==/g, '<mark>$1</mark>')
    .replace(/!\[[^\]]*\]\(img:([\w-]+)\)/g, (m, id) => (state.images[id] ? `<img class="tok-img" src="${state.images[id].src}" alt="">` : ''))
    .replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<i>$2</i>'));
}

/* 마지막 두 어절을 한 덩어리로 묶어 마지막 줄에 단어(또는 음절) 하나만 남는 것을 막음 */
function fmtNoOrphan(text, justify) {
  // 양쪽 정렬(음절 단위 줄바꿈)에서는 마지막 어절만, 그 외에는 마지막 두 어절을 묶음
  const m = justify ? text.match(/^([\s\S]*?\s)(\S{1,8})\s*$/) : text.match(/^([\s\S]*?)(\S+\s+\S{1,8})\s*$/);
  if (!m || m[1].length < 12) return fmt(text);
  const odd = (str, mk) => (str.split(mk).length - 1) % 2 === 1;
  if (['**', '__', '~~', '==', '*'].some((mk) => m[2].includes(mk) || odd(m[1], mk)) || /\[\[|\]\]/.test(m[2]) || (m[1].split('[[').length !== m[1].split(']]').length)) return fmt(text.replace(/\s+(\S{1,8})\s*$/, '\u00a0$1'));
  return fmt(m[1]) + '<span class="nobr">' + fmt(m[2]) + '</span>';
}

/* 괄호 안 글자를 <span class="paren">으로 감쌈.
   서식 태그(굵게 · 줄바꿈 방지 묶음 등)를 넘나드는 괄호도 되도록, 태그 사이 글자 조각마다 따로 감쌈 */
function wrapParens(html) {
  const P = state.typo.paren;
  if (!P || !P.on || !/[(（]/.test(html)) return html;
  const parts = html.split(/(<[^>]+>)/);
  // 1) 태그를 뺀 글자만 이어 붙인 위치로 괄호 구간 찾기 (짝이 맞는 가장 바깥 괄호)
  const ranges = [];
  let pos = 0, open = -1, depth = 0;
  parts.forEach((part, i) => {
    if (i % 2) return;
    for (let j = 0; j < part.length; j++, pos++) {
      const c = part[j];
      if (c === '(' || c === '（') { if (!depth) open = pos; depth++; }
      else if ((c === ')' || c === '）') && depth) { depth--; if (!depth) ranges.push([open, pos + 1]); }
    }
  });
  if (!ranges.length) return html;
  // 2) 글자 조각마다 구간에 걸친 부분만 감쌈
  pos = 0;
  return parts.map((part, i) => {
    if (i % 2) return part;
    const a = pos, b = pos + part.length;
    pos = b;
    let out = '', at = 0;
    for (const [s0, e0] of ranges) {
      const s1 = Math.max(s0, a), e1 = Math.min(e0, b);
      if (s1 >= e1) continue;
      out += part.slice(at, s1 - a) + '<span class="paren">' + part.slice(s1 - a, e1 - a) + '</span>';
      at = e1 - a;
    }
    return out + part.slice(at);
  }).join('');
}

let toastTimer;
function toast(msg, action, ms = 2600) {
  const t = $('#toast');
  t.innerHTML = '';
  t.append(h('span', {}, msg));
  if (action) t.append(h('button', { type: 'button', onclick: () => { action.fn(); t.classList.remove('show'); } }, action.label));
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), action ? ms + 1800 : ms);
}

function readFileAsDataURL(file) {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => res(fr.result);
    fr.onerror = rej;
    fr.readAsDataURL(file);
  });
}

async function shrinkImage(file, max, square) {
  const url = await readFileAsDataURL(file);
  const img = await new Promise((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = url;
  });
  let sw = img.naturalWidth, sh = img.naturalHeight, sx = 0, sy = 0;
  if (square) {
    const m = Math.min(sw, sh);
    sx = (sw - m) / 2; sy = (sh - m) / 2; sw = sh = m;
  }
  const scale = Math.min(1, max / Math.max(sw, sh));
  const cw = Math.round(sw * scale), ch = Math.round(sh * scale);
  const cv = document.createElement('canvas');
  cv.width = cw; cv.height = ch;
  cv.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);
  const webp = cv.toDataURL('image/webp', 0.88);
  return webp.startsWith('data:image/webp') ? webp : cv.toDataURL(square ? 'image/png' : 'image/jpeg', 0.9);
}

const isImageFile = (f) => f && /^image\//.test(f.type);
const isTextFile = (f) => f && (/^text\//.test(f.type) || /\.(txt|md)$/i.test(f.name));

function dropTarget(el, accept, onFile) {
  let depth = 0;
  const hasFile = (e) => e.dataTransfer && [...e.dataTransfer.types].includes('Files');
  el.addEventListener('dragenter', (e) => { if (!hasFile(e)) return; e.preventDefault(); depth++; el.classList.add('drop'); });
  el.addEventListener('dragover', (e) => { if (hasFile(e)) e.preventDefault(); });
  el.addEventListener('dragleave', () => { if (--depth <= 0) { depth = 0; el.classList.remove('drop'); } });
  el.addEventListener('drop', (e) => {
    if (!hasFile(e)) return;
    e.preventDefault();
    e.stopPropagation();
    depth = 0;
    el.classList.remove('drop');
    const f = [...e.dataTransfer.files].find(accept);
    if (f) onFile(f);
  });
}

/* =========================================================
   상태 · 저장 · 실행 취소
   ========================================================= */
let state = loadState();

function migrate(st, raw) {
  // 이전 버전: 등록된 배경 코드가 그대로 저장돼 있으면 이름(파일)으로 바꿈
  if (st.bgHtml && !st.bgRef) {
    const sig = [['bg/witch.html', '언덕 위의 마녀'], ['bg/demon.html', '언덕 위의 마왕'], ['bg/survival.html', 'BROADCAST']];
    for (const [file, mark] of sig) {
      if (st.bgHtml.includes(mark) && /ninining-safe/.test(st.bgHtml)) { st.bgRef = file; st.bgHtml = ''; break; }
    }
  }
  // 이전 버전: 배경 이미지만 있던 설정은 '이미지' 배경으로
  if (raw && raw.canvas && !raw.canvas.bgType && raw.canvas.bgImage) st.canvas.bgType = 'image';
  // 이전 버전: 따옴표 / 괄호 스위치 → 지문 형식
  if (raw && raw.parse && !raw.parse.formats) {
    if (raw.parse.quotes === false) st.parse.auto = false;
    if (raw.parse.parens) st.parse.formats = [...st.parse.formats, 'paren'];
  }
  // 이전 버전: 출처가 한 칸이고 제목 서체를 썼음 → 제작자 서체 · 색도 맞춰 줌
  if (raw && raw.head && !('creditFont' in raw.head)) {
    Object.assign(st.head, { creditFont: st.head.font, creditFontCustom: st.head.fontCustom, creatorFont: st.head.font, creatorFontCustom: st.head.fontCustom, creatorColor: st.head.creditColor, creatorSize: st.head.creditSize });
  }
  if (raw && !('creator' in raw)) st.creator = '';
  if (st.canvas.pattern === 'flower') st.canvas.pattern = 'dots';
  // 이전 버전의 빈 줄 처리 → 엔터 친 만큼 여백
  // 빈 줄 기본값을 '한 줄은 문단 나눔만'으로 (한 번만 옮김, 이후 사용자가 고른 값은 유지)
  if (raw && raw.parse && !raw.parse.blankV3) { st.parse.blank = 'para1'; st.parse.blankV3 = true; }
  if (!st.file) st.file = copyState(DEFAULTS.file);
  // 메모 기본 색을 검정으로 (예전 기본값 빨강을 그대로 쓰던 경우만)
  if (st.typo && st.typo.note && st.typo.note.color === '#e8506a') st.typo.note.color = '#222222';
  // 이음선은 선 없음 · 실선 · 점선만 (예전 선만 · 원 · 화살표는 점선으로)
  if (st.typo && st.typo.note && ['line', 'dot', 'arrow'].includes(st.typo.note.mark)) st.typo.note.mark = 'dashed';
  // 메모 위치 설정이 없어짐 (자동 배치) · 선 없음이 기본
  if (st.typo && st.typo.note && ('pos' in st.typo.note || 'ipos' in st.typo.note)) {
    if (st.typo.note.mark === 'dot') st.typo.note.mark = 'none';
    delete st.typo.note.pos; delete st.typo.note.ipos;
  }
  // 이전 버전: 문단 구분 택1(간격/들여쓰기) → 들여쓰기 켜기 + 문단 간격 따로
  if (st.typo && 'paraMode' in st.typo) {
    if (st.typo.paraMode === 'indent') { st.typo.indentOn = true; st.typo.indentWhere = 'cont'; st.typo.gap = 0; }
    delete st.typo.paraMode;
  }
  // 코르크보드 배경은 없어짐
  if (st.bgRef === 'bg/cork.html') st.bgRef = '';
  delete st.cork;
  // 미니홈피 예전 예시 한마디 → 새 예시로
  if (st.hompy && (st.hompy.talk || []).map((t) => t.text).join('|').startsWith('일촌 신청 받아 주세요 ♡|다이어리 잘 보고 가요~|오늘도 들렀다 갑니다 ^^*')) {
    st.hompy.talk = [{ name: '닐', text: '뭐하냐' }, { name: '린', text: '로그 좀 올려' }, { name: '익명', text: '잘 구경했다...ㅋㅋ' }];
  }
  // 이전 버전: HTML 배경 코드를 CSS 스킨 칸에 넣었던 경우 옮겨 줌
  if (st.skin && !st.bgHtml && looksLikeHtmlBg(st.skin)) { st.bgHtml = st.skin; st.skin = ''; }
  return st;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return migrate(deepMerge(copyState(DEFAULTS), JSON.parse(raw)), JSON.parse(raw));
  } catch (e) { /* 무시 */ }
  return copyState(DEFAULTS);
}

/* ── 자동 저장: 글 · 설정은 localStorage, 사진은 IndexedDB에 따로 (localStorage 5MB 한도를 사진이 채우지 않게)
   - 설정 안의 사진 자리에는 'nnimg:<키>'만 남기고, 불러올 때 다시 사진으로 바꿔 넣음 ── */
const IMG_REF = 'nnimg:';
const imgKeyOf = new Map();      // 사진 dataURL → 저장 키 (한 번 계산한 키는 다시 계산하지 않음)
const imgStored = new Set();     // IndexedDB에 이미 들어 있는 키
let imagesRestored = false;      // 시작할 때 사진을 다 불러오기 전에는 지우기(정리)를 하지 않음
const isBigImage = (v) => typeof v === 'string' && v.length > 2048 && v.startsWith('data:image/');
function imgKey(v) {
  let k = imgKeyOf.get(v);
  if (k) return k;
  let h1 = 0x811c9dc5, h2 = 0x1b873593;
  // 긴 문자열은 앞 · 뒤 · 띄엄띄엄 뽑은 글자로 지문을 만듦 (길이도 함께 넣어 충돌 방지)
  const step = Math.max(1, Math.floor(v.length / 60000));
  for (let i = 0; i < v.length; i += (i < 4096 || i > v.length - 4096) ? 1 : step) {
    const c = v.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 16777619);
    h2 = Math.imul(h2 ^ c, 2246822507) ^ (h2 >>> 13);
  }
  k = `${(h1 >>> 0).toString(36)}${(h2 >>> 0).toString(36)}${v.length.toString(36)}`;
  imgKeyOf.set(v, k);
  return k;
}
let saveTimer;
let warnedQuota = false;
let saving = Promise.resolve();
function save() {
  if (window.extCharsSoon) window.extCharsSoon();
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { saving = saving.then(saveNow, saveNow); }, 300);
}
async function saveNow() {
  const fresh = new Map(), used = new Set();
  let json = JSON.stringify(state, (k, v) => {
    if (isBigImage(v)) { const key = imgKey(v); used.add(key); if (!imgStored.has(key)) fresh.set(key, v); return IMG_REF + key; }
    if (typeof v === 'string' && v.startsWith(IMG_REF)) used.add(v.slice(IMG_REF.length));
    return v;
  });
  try {
    for (const [key, v] of fresh) { await idb.set('img:' + key, v); imgStored.add(key); }
  } catch (e) {
    json = JSON.stringify(state); // 사진 저장소를 못 쓰는 브라우저(사생활 보호 모드 등)는 예전처럼 한 곳에
  }
  try {
    localStorage.setItem(STORE_KEY, json);
    warnedQuota = false;
  } catch (e) {
    if (!warnedQuota) {
      warnedQuota = true;
      toast('저장 공간이 꽉 차서 자동 저장이 안 됐어요. 메뉴에서 설정 파일로 내보내 두세요.', null, 4600);
    }
    return;
  }
  // 이제 어디에도 쓰이지 않는 사진은 정리
  if (imagesRestored) {
    for (const key of [...imgStored]) if (!used.has(key)) { imgStored.delete(key); idb.del('img:' + key).catch(() => {}); }
  }
}
/** 시작할 때: 설정 안의 'nnimg:' 자리를 사진으로 되돌림. 바꾼 개수를 돌려줌 */
async function restoreImages() {
  let n = 0;
  try {
    for (const k of await idb.keys()) if (String(k).startsWith('img:')) imgStored.add(String(k).slice(4));
    const refs = new Set();
    const walk = (o) => {
      if (!o || typeof o !== 'object') return;
      for (const k of Object.keys(o)) {
        const v = o[k];
        if (typeof v === 'string' && v.startsWith(IMG_REF)) refs.add(v.slice(IMG_REF.length));
        else if (v && typeof v === 'object') walk(v);
      }
    };
    walk(state);
    if (refs.size) {
      const data = new Map();
      await Promise.all([...refs].map(async (key) => { const v = await idb.get('img:' + key); if (v) { data.set(key, v); imgKeyOf.set(v, key); } }));
      const fill = (o) => {
        if (!o || typeof o !== 'object') return;
        for (const k of Object.keys(o)) {
          const v = o[k];
          if (typeof v === 'string' && v.startsWith(IMG_REF)) { o[k] = data.get(v.slice(IMG_REF.length)) || ''; n++; }
          else if (v && typeof v === 'object') fill(v);
        }
      };
      fill(state);
    }
  } catch (e) { /* 사진 저장소를 못 쓰면 그대로 */ }
  imagesRestored = true;
  return n;
}

const hist = { past: [], future: [], last: null, timer: null };
function resetHistory() {
  hist.past = []; hist.future = []; hist.last = copyState(state);
  clearTimeout(hist.timer); hist.timer = null;
  updateHistoryUI();
}
function commitSoon() {
  clearTimeout(hist.timer);
  hist.timer = setTimeout(commit, 400);
}
function commit() {
  clearTimeout(hist.timer);
  hist.timer = null;
  hist.past.push(hist.last);
  if (hist.past.length > 100) hist.past.shift();
  hist.last = copyState(state);
  hist.future = [];
  updateHistoryUI();
}
function undo() {
  if (hist.timer) commit();
  if (!hist.past.length) return;
  hist.future.push(hist.last);
  hist.last = hist.past.pop();
  state = copyState(hist.last);
  rebuildAll(); save(); updateHistoryUI();
}
function redo() {
  if (hist.timer) commit();
  if (!hist.future.length) return;
  hist.past.push(hist.last);
  hist.last = hist.future.pop();
  state = copyState(hist.last);
  rebuildAll(); save(); updateHistoryUI();
}
function updateHistoryUI() {
  $('#btn-undo').disabled = !hist.past.length && !hist.timer;
  $('#btn-redo').disabled = !hist.future.length;
}

const getPath = (p) => p.split('.').reduce((o, k) => (o == null ? o : o[k]), state);
function setPath(p, v) {
  const ks = p.split('.');
  const last = ks.pop();
  ks.reduce((o, k) => o[k], state)[last] = v;
  changed();
}
function changed() {
  save();
  scheduleRender();
  commitSoon();
  refreshConditions();
  $('#btn-undo').disabled = false;
}

/* =========================================================
   폰트
   ========================================================= */
const loadedFonts = new Set(['Pretendard']); // index.html에서 이미 불러옴
const fontName = (name, custom) => (custom || '').trim() || name;
const fontInfo = (n) => FONTS.find((x) => x.n === n);
function fontStack(name, custom) {
  const n = fontName(name, custom);
  const f = fontInfo(n);
  if (f && f.sys) return n;
  return `"${n.replace(/"/g, '')}", system-ui, sans-serif`;
}
function ensureFont(n) {
  if (loadedFonts.has(n)) return;
  const f = fontInfo(n);
  if (!f || f.sys) return;
  loadedFonts.add(n);
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.crossOrigin = 'anonymous'; // 이미지 저장 시 폰트를 읽기 위해 필요
  link.href = f.css || `https://fonts.googleapis.com/css2?family=${encodeURIComponent(n).replace(/%20/g, '+')}:wght@${f.w}&display=swap`;
  link.onload = () => document.fonts.load(`16px "${n}"`, '가나다abc').finally(scheduleRender);
  document.head.insertBefore(link, $('#gen-style'));
}
function ensureFonts() {
  ensureFont(fontName(state.typo.font, state.typo.fontCustom));
  ensureFont(fontName(state.bubble.font, state.bubble.fontCustom));
  ensureFont(fontName(state.head.font, state.head.fontCustom));
  ensureFont(fontName(state.head.creditFont, state.head.creditFontCustom));
  ensureFont(fontName(state.head.creatorFont, state.head.creatorFontCustom));
  const P = state.typo.paren;
  if (P && P.on && P.fontOn) ensureFont(fontName(P.font, P.fontCustom));
  const TL = state.typo.tl;
  if (TL && TL.fontOn) ensureFont(fontName(TL.font, TL.fontCustom));
}

/* 글꼴 목록 미리보기용: 라벨 글자만 담은 작은 폰트를 따로 불러옴 */
const pvFonts = new Map();
function previewFamily(f) {
  if (f.sys) return f.n;
  if (f.css || loadedFonts.has(f.n)) { if (f.css) ensureFont(f.n); return `"${f.n}"`; }
  return `"pv-${f.n}", system-ui`;
}
function loadPreviewFont(f, el) {
  if (f.sys || f.css || loadedFonts.has(f.n)) return;
  if (!pvFonts.has(f.n)) {
    pvFonts.set(f.n, (async () => {
      const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(f.n).replace(/%20/g, '+')}&text=${encodeURIComponent(f.label)}`;
      const css = await (await fetch(url)).text();
      const m = css.match(/url\((https:[^)]+)\)/);
      if (!m) return;
      const face = new FontFace(`pv-${f.n}`, `url(${m[1]})`);
      await face.load();
      document.fonts.add(face);
    })().catch(() => {}));
  }
  pvFonts.get(f.n).then(() => { if (el) el.style.fontFamily = previewFamily(f); });
}

/* =========================================================
   텍스트 파싱
   ========================================================= */
/* 지문 형식: 소설마다 다른 대사 표기를 골라서 인식 */
const DIALOGUE_FORMATS = [
  { id: 'dq', label: '"텍스트"', pairs: [['"', '"'], ['“', '”'], ['＂', '＂'], ['❝', '❞'], ['〝', '〞']] },
  { id: 'sq', label: "'텍스트'", pairs: [["'", "'"], ['‘', '’']] },
  { id: 'corner', label: '「텍스트」', pairs: [['「', '」']] },
  { id: 'wcorner', label: '『텍스트』', pairs: [['『', '』']] },
  { id: 'star2', label: '**텍스트**', pairs: [['**', '**']] },
  { id: 'star1', label: '*텍스트*', pairs: [['*', '*']] },
  { id: 'paren', label: '(텍스트)', pairs: [['(', ')'], ['（', '）']] },
  { id: 'angle', label: '<텍스트>', pairs: [['<', '>'], ['〈', '〉'], ['《', '》'], ['＜', '＞']] },
  { id: 'bracket', label: '[텍스트]', pairs: [['[', ']'], ['【', '】']] },
  { id: 'dash', label: '— 텍스트', prefixes: ['—', '―', '–'] },
];

function dialogueRules() {
  const P = state.parse;
  const pairs = [], prefixes = [];
  for (const f of DIALOGUE_FORMATS) {
    if (!P.formats.includes(f.id)) continue;
    if (f.pairs) pairs.push(...f.pairs);
    if (f.prefixes) prefixes.push(...f.prefixes);
  }
  for (const c of P.custom || []) {
    if (!c.open) continue;
    if (c.close) pairs.push([c.open, c.close]); else prefixes.push(c.open);
  }
  pairs.sort((a, b) => b[0].length - a[0].length); // ** 를 * 보다 먼저
  prefixes.sort((a, b) => b.length - a.length);
  return { pairs, prefixes };
}

function matchFormat(s, rules) {
  // 줄 전체가 글자색 표시 [[#색|…]] 인 경우는 [ ] 대사 형식으로 보지 않음
  if (/^\[\[#[0-9a-fA-F]{3,8}\|[\s\S]*\]\]$/.test(s)) {
    const inner = s.replace(/^\[\[#[0-9a-fA-F]{3,8}\|([\s\S]*)\]\]$/, '$1');
    const wi = wrapped(inner, rules.pairs);
    return wi ? { inner: s.replace(inner, wi.inner) } : null;
  }
  const w = wrapped(s, rules.pairs);
  if (w) return w;
  // 줄 전체를 감싼 서식(==형광펜== · **볼드** 등) 안쪽이 지문 · 대사 형식이면 서식은 살려서 그대로
  for (const m of ['==', '**', '__', '~~']) {
    if (s.length > m.length * 2 && s.startsWith(m) && s.endsWith(m)) {
      const r = matchFormat(s.slice(m.length, s.length - m.length), rules);
      if (r) return { ...r, inner: m + r.inner + m };
    }
  }
  for (const p of rules.prefixes) {
    if (s.startsWith(p) && s.length > p.length) return { inner: s.slice(p.length).trim() };
  }
  return null;
}


function nestedPairs(t, ch) {
  const pos = [];
  for (let i = 0; i < t.length; i++) if (t[i] === ch) pos.push(i);
  if (!pos.length || pos.length % 2) return false;
  return pos.every((p, k) => (k % 2 === 0
    ? p + 1 < t.length && !/\s/.test(t[p + 1]) // 여는 기호: 바로 뒤에 글자
    : p > 0 && !/\s/.test(t[p - 1]))); // 닫는 기호: 바로 앞에 글자
}
function wrapped(s, pairs) {
  for (const [o, c] of pairs) {
    if (s.length > o.length + c.length - 1 && s.startsWith(o) && s.endsWith(c)) {
      const inner = s.slice(o.length, s.length - c.length);
      // *지문* 안의 **볼드** 같은 겹친 서식 기호는 짝 세기에서 뺌
      const chk = o === c && o.length === 1 ? inner.split(o + o).join('') : inner;
      if (!chk.includes(c) && (o === c || !chk.includes(o))) return { inner: inner.trim() };
      // *지문 *기울임* 지문*: 안쪽의 같은 기호가 '열고(뒤에 글자) · 닫고(앞에 글자)' 짝으로만 나오면 겹친 서식으로 봄
      // ('*지문* 대사 *지문*'처럼 따로 떨어진 두 덩어리는 첫 기호 뒤가 띄어쓰기라 여기서 걸러짐)
      if (o === c && o.length === 1 && nestedPairs(chk, o)) return { inner: inner.trim() };
    }
  }
  return null;
}

const findChar = (name) => {
  const n = (name || '').trim();
  if (!n) return null;
  return state.chars.find((c) => c.name && c.name.trim() === n)
    || state.chars.find((c) => (c.aliases || []).some((a) => a && a.trim() === n)) || null;
};
// 말풍선에 보일 이름: 따로 정한 이름 → 캐릭터 이름 → 글에 적힌 이름
const shownName = (ch, speaker) => (ch && ((ch.display || '').trim() || (ch.name || '').trim())) || speaker || '';
const charById = (id) => state.chars.find((c) => c.id === id) || null;

function splitSpeaker(line0) {
  // 글자색 표시 [[#색|…]] 안의 | 는 '이름 | 대사' 구분 기호로 보지 않음
  const line = line0.replace(/\[\[(?:#[0-9a-fA-F]{3,8}|%(?:흐림|가림)|@[^|\]\n]+)\|/g, (x) => x.replace('|', '\u0001'));
  const r = splitSpeakerRaw(line);
  if (!r) return null;
  const back = (t) => t.replace(/\u0001/g, '|');
  return { ...r, name: back(r.name), rest: back(r.rest) };
}
function splitSpeakerRaw(line) {
  let m = line.startsWith('[[') ? null : line.match(/^\[([^\]]{1,24})\]\s*(.+)$/);
  if (m) return { name: m[1].trim(), rest: m[2].trim(), strong: true };
  // 이름 | 대사  (채팅 로그에서 흔한 형식)
  m = line.match(/^([^\s|｜ㅣ│"“「『(（'‘\[:：][^|｜ㅣ│"“「『:：]{0,29}?)\s*[|｜ㅣ│]\s*(.+)$/); // 이름에 ':'는 없음 ('세진: 둘 다 | 괜찮아'는 세진의 대사)
  if (m) return { name: m[1].trim(), rest: m[2].trim(), strong: !/[.?!。,，]$/.test(m[1].trim()) };
  m = line.match(/^([^\s:："“「『(（'‘\[][^:："“「『]{0,23}?)\s*[:：]\s*(.+)$/);
  if (m) return { name: m[1].trim(), rest: m[2].trim(), strong: false };
  m = line.match(/^(\S{1,12})\s+(\S.*)$/);
  if (m && findChar(m[1])) return { name: m[1].trim(), rest: m[2].trim(), strong: false, loose: true };
  return null;
}

/* 따옴표로 시작해서 닫힌 뒤에 글이 더 이어지는 줄: 「原文」 번역 */
function leadQuote(s, rules) {
  for (const [o, c] of rules.pairs) {
    if (!s.startsWith(o)) continue;
    const idx = s.indexOf(c, o.length);
    if (idx <= o.length) continue;
    const inner = s.slice(o.length, idx).trim();
    const rest = s.slice(idx + c.length).trim();
    if (inner && rest) return { inner, rest, quoted: s.slice(0, idx + c.length) };
  }
  return null;
}
const HAS_CJK = /[\u3040-\u30ff\u31f0-\u31ff\u3400-\u9fff\uf900-\ufaff]/;
const HAS_HANGUL = /[\uac00-\ud7a3]/;
// 언어 판단용: 메모 · 글자색 · 모자이크 · 각주 표시는 빼고 보이는 글자만 (메모 안 한국어 때문에 원문을 한국어로 보지 않게)
const plainOf = (t) => (t || '').replace(ANNO_RE, '$4').replace(TC_RE, '$2').replace(MZ_RE, '$2').replace(FN_REF_RE, '');
// 따옴표 안이 일본어 · 중국어이고 뒤가 한국어면 번역으로 봄
const looksTranslated = (lq) => { const i = plainOf(lq.inner); return HAS_CJK.test(i) && !HAS_HANGUL.test(i) && HAS_HANGUL.test(plainOf(lq.rest)); };
// 이름만 있는 줄: '쿠죠 후유카 ——', '닝 :', '닝ㅣ' (다음 줄이 대사일 때만)
// 구분 기호 없이 이름만 있는 줄: '카라츄' (짧고 문장 부호가 없을 때, 다음 줄이 대사일 때만)
function isBareName(t) {
  if (findChar(t)) return true;
  if (t.length > 16 || t.split(/\s+/).length > 3) return false;
  // 글자 · 숫자로 시작하고, 이름에 흔한 기호(. _ -)만 허용 (예: NO.25 CINCO)
  return /^[\p{L}\p{N}][\p{L}\p{N}\s._-]*$/u.test(t) && !/[.]$/.test(t);
}
// 장식 기호로 감싼 이름 줄: '⧙ **자이든 윈터스** ⧙', '▶ 닝', '【닝】'
function decoratedName(t) {
  const core = t.replace(/\*\*|__|~~|==/g, '').trim();
  const m = core.match(/^([^\p{L}\p{N}\s]+)\s*(.+?)\s*([^\p{L}\p{N}\s]*)$/u);
  if (!m) return null;
  const name = m[2].trim();
  if (!name || name.length > 24 || name.split(/\s+/).length > 4) return null;
  if (/["“”‘’「」『』()（）.?!。,，]/.test(name)) return null;
  return name;
}
const cleanName = (n) => (n || '').replace(/\*\*|__|~~|==/g, '').trim();
const FORCE_RE = /^\[(나레이션|대사|지문|말풍선)(?:\s*[:：]\s*([^\]]{1,24}))?\]\s?(.*)$/; // [대사:이름]도 · 예전 표시([지문] · [말풍선])도 그대로 인식
const NAME_LINE = /^([\p{L}\p{N}].{0,23}?)\s*(?:[—―–]+|-{2,}|[:：|｜ㅣ│▶▷»>])\s*$/u;

function parseText() {
  const P = state.parse;
  const lines = state.text.replace(/\r/g, '').split('\n');
  const out = [];
  const occ = {};
  const rules = dialogueRules();
  // 여러 줄에 걸친 따옴표: '"원문 …' ↵ '번역 … "' → 줄마다 따옴표로 감싸서 한 대사로 (가운데 줄은 같은 화자의 이어지는 말)
  // (작은따옴표 · 별표는 영어 's 나 기울임과 헷갈려서 제외)
  const contLine = new Set();
  for (let k = 0; k < lines.length; k++) {
    const t = lines[k].trim();
    const pr = rules.pairs.find(([o]) => o !== "'" && o !== '‘' && o !== '*' && t.startsWith(o));
    if (!pr) continue;
    const [o, c] = pr;
    const body = t.slice(o.length);
    if (!body.trim() || body.includes(c) || (o !== c && body.includes(o))) continue;
    let end = -1;
    for (let j = k + 1; j < lines.length && j <= k + 8; j++) {
      const u = lines[j].trim();
      if (!u) break;
      if (u.includes(o) && o !== c) break;
      const at = u.indexOf(c);
      if (at < 0) continue;
      if (at === u.length - c.length && at > 0) end = j;
      break;
    }
    if (end < 0) continue;
    lines[k] = `${o}${body.trim()}${c}`;
    for (let j = k + 1; j <= end; j++) {
      const u = lines[j].trim();
      const inner = (j === end ? u.slice(0, u.length - c.length) : u).trim();
      lines[j] = inner ? `${o}${inner}${c}` : '';
      contLine.add(j);
    }
    k = end;
  }
  const bubble = (inner, full, name, tlText) => {
    name = cleanName(name);
    // 외국어 대사 끝에 붙은 (한국어 번역) → 번역으로 분리: "Hostia, …abuelo?(세상에, …)"
    if (!tlText) {
      const m = inner.match(/^([\s\S]*?\S)\s*([(（][^()（）]*[\uac00-\ud7a3][^()（）]*[)）])$/);
      if (m && !HAS_HANGUL.test(plainOf(m[1])) && /[A-Za-z]{2,}|[\u3040-\u30ff\u3400-\u9fff]/.test(plainOf(m[1]))) {
        const at = full.lastIndexOf(m[2]);
        if (at >= 0) full = (full.slice(0, at).replace(/\s+$/, '') + full.slice(at + m[2].length));
        inner = m[1];
        tlText = m[2];
      }
    }
    const base = `speech|${inner}`;
    occ[base] = (occ[base] || 0) + 1;
    const key = `${base}|${occ[base]}`;
    if ((state.overrides[key] || {}).asText) { narr(full); out[out.length - 1].key = key; return; }
    const b = { type: 'bubble', kind: 'speech', inner, full, name: name || null, key };
    if (tlText) {
      // 번역이 ( )로 감싸져 있으면 괄호는 '기호 숨기기' 설정을 따름
      const w = wrapped(tlText, [['(', ')'], ['（', '）']]);
      b.tl = [{ inner: w ? w.inner : tlText, full: tlText }];
    }
    out.push(b);
  };
  // 이름이 붙은 대사 하나를 처리 (뒤에 번역이 이어지면 같은 말풍선에)
  const namedBubble = (rest, name) => {
    const w = matchFormat(rest, rules);
    if (w) { bubble(w.inner, rest, name); return true; }
    const lq = leadQuote(rest, rules);
    if (lq) { bubble(lq.inner, lq.quoted, name, lq.rest); return true; }
    return false;
  };
  const isDialogueLine = (t) => !!(t && (matchFormat(t, rules) || leadQuote(t, rules)));
  // 이름 줄 다음의 대사: 통째로 감싼 줄이거나, 따옴표 뒤가 번역(괄호 · 외국어 원문)일 때만
  const PARENS = [['(', ')'], ['（', '）']];
  const cleanDialogue = (t) => {
    if (!t) return false;
    if (matchFormat(t, rules)) return true;
    const lq = leadQuote(t, rules);
    return !!(lq && (looksTranslated(lq) || wrapped(lq.rest, PARENS)));
  };
  // 구분 기호 없는 이름 줄은 반복해서 나오거나 · 등록된 캐릭터이거나 · 다음 줄이 외국어 대사일 때만 이름으로
  const bareCount = {};
  for (let k = 0; k < lines.length - 1; k++) {
    const t = lines[k].trim();
    if (t && isBareName(t) && cleanDialogue(lines[k + 1].trim())) bareCount[t] = (bareCount[t] || 0) + 1;
  }
  const bareOk = (t, next) => findChar(t) || bareCount[t] >= 2 || HAS_CJK.test(plainOf(next));
  let pendingName = null;

  let curLine = -1; // 지금 읽는 원문 줄 (나레이션 지우기에서 씀)
  const narr = (text) => {
    const prev = out[out.length - 1];
    out.push({ type: 'narr', text, ind: !!prev && prev.type === 'narr', src: curLine });
  };
  let blanks = 0;
  for (let li = 0; li < lines.length; li++) {
    const line = lines[li].trim();
    curLine = li;
    if (!line) { blanks++; continue; }
    if (FN_DEF_RE.test(line)) continue;
    if (/^>>/.test(line)) {
      const mm = line.match(/^>>([\^_>]?)\s?(.*)$/);
      const nt = mm[2].trim();
      for (let k = out.length - 1; k >= 0; k--) {
        if (out[k].type === 'gap') continue;
        if (nt) out[k].note = out[k].note ? `${out[k].note}\n${nt}` : nt;
        if (mm[1] && !out[k].notePos) out[k].notePos = MEMO_POS[mm[1]];
        break;
      }
      continue;
    }
    // 빈 줄 하나는 문단 경계일 뿐, 두 줄 이상은 장면 전환(여백)으로 본다
    const adjacent = blanks === 0;
    // 빈 줄 수만큼 여백 ('para1'이면 첫 빈 줄은 문단 나눔으로만 씀)
    const gapN = P.blank === 'para1' ? blanks - 1 : blanks;
    if (gapN > 0 && out.length) out.push({ type: 'gap', n: Math.min(gapN, 20) });
    blanks = 0;
    // '[나레이션] …' · '[대사] …': 대사 형식 · 인식 설정과 상관없이 그대로 (표시를 지우면 다시 자동으로)
    const forced = line.match(FORCE_RE);
    if (forced) {
      pendingName = null;
      const body = forced[3].trim();
      if (forced[1] === '나레이션' || forced[1] === '지문') { if (body) narr(body); }
      else if (body) { const w = matchFormat(body, rules); bubble(w ? w.inner : body, body, (forced[2] || '').trim() || null); }
      continue;
    }
    // 대사 바로 아랫줄의 ( ) 는 번역 · 부연으로 보고 같은 말풍선 안에 붙임
    const prevB = out[out.length - 1];
    if (adjacent && prevB && prevB.type === 'bubble') {
      const tl = wrapped(line, [['(', ')'], ['（', '）']]);
      if (tl) {
        (prevB.tl = prevB.tl || []).push({ inner: tl.inner, full: line });
        continue;
      }
      // 외국어 대사 바로 아랫줄이 한국어 대사면 번역으로 같은 말풍선에 (그 줄이 혼자서도 대사로 인식될 때만)
      if (!prevB.tl && P.auto && HAS_HANGUL.test(line) && !HAS_HANGUL.test(plainOf(prevB.inner)) && /[A-Za-z]{2,}|[\u3040-\u30ff\u3400-\u9fff]/.test(plainOf(prevB.inner)) && !splitSpeaker(line)) {
        const w = matchFormat(line, rules);
        const asBubble = P.mode === 'plain' ? !w : !!w;
        if (asBubble) { (prevB.tl = prevB.tl || []).push({ inner: w ? w.inner : line, full: line }); continue; }
      }
    }
    if (contLine.has(li) && adjacent && prevB && prevB.type === 'bubble') {
      const w = matchFormat(line, rules);
      if (w) { bubble(w.inner, line, prevB.name); continue; }
    }
    // 장 나누기: '--- 다음 장' 줄에서 다음 카드로
    if (PB_RE.test(line)) { out.push({ type: 'pagebreak', src: li }); continue; }
    if (TBL_ROW.test(line) && tableCells(line).length >= 2) {
      const rows = [line];
      while (li + 1 < lines.length && TBL_ROW.test(lines[li + 1].trim())) rows.push(lines[++li].trim());
      out.push(Object.assign(tableBlock(rows, li - rows.length + 1), { srcs: rows.map((_, k) => li - rows.length + 1 + k) }));
      continue;
    }
    const hrm = line.match(HR_RE);
    if (hrm && (!hrm[2] || HR_BY_NAME[hrm[2]])) { out.push({ type: 'hr', kind: hrm[2] ? HR_BY_NAME[hrm[2]] : 'line', line: li, src: li }); continue; }
    const bxm = line.match(/^!\[[^\]]*\]\(box:([\w-]+)\)$/);
    if (bxm) { if (state.boxes && state.boxes[bxm[1]] && boxAllowed(state.boxes[bxm[1]])) out.push({ type: 'box', id: bxm[1], src: li }); continue; }
    const im = line.match(/^!\[([^\]]*)\]\(img:([\w-]+)\)$/);
    if (im) { if (state.images[im[2]]) out.push({ type: 'img', id: im[2], alt: im[1], src: li }); continue; }

    // 윗줄에서 이름만 따로 나온 경우
    if (pendingName) {
      const name = pendingName;
      pendingName = null;
      if (namedBubble(line, name)) continue;
      if (findChar(name)) { bubble(line, line, name); continue; }
    }
    // 이름만 있는 줄 + 바로 다음 줄이 대사 → 다음 줄의 화자로
    const nl = line.match(NAME_LINE);
    const nextLine = (lines[li + 1] || '').trim();
    if (nl && !/[.?!。…]$/.test(nl[1]) && cleanDialogue(nextLine)) {
      pendingName = nl[1].trim();
      continue;
    }
    if (P.auto && !nl && isBareName(line) && cleanDialogue(nextLine) && bareOk(line, nextLine)) {
      pendingName = line;
      continue;
    }
    // 장식 기호로 감싼 이름 줄 (그 줄 자체가 지문 형식이 아니고, 다음 줄이 깔끔한 대사일 때)
    if (P.auto && !nl && cleanDialogue(nextLine) && !matchFormat(line, rules) && !leadQuote(line, rules)) {
      const dn = decoratedName(line);
      if (dn) { pendingName = dn; continue; }
    }

    const sp = splitSpeaker(line);
    if (sp) {
      if (namedBubble(sp.rest, sp.name)) continue;
      if (sp.strong || (!sp.loose && findChar(sp.name))) {
        bubble(sp.rest, sp.rest, sp.name);
        continue;
      }
    }
    if (P.auto) {
      const w = matchFormat(line, rules);
      if (P.mode === 'plain') {
        // 기호 없는 줄이 대사, 기호로 감싼 줄은 나레이션
        if (w) narr(w.inner); else bubble(line, line);
        continue;
      }
      if (w) { bubble(w.inner, line); continue; }
      const lq = leadQuote(line, rules);
      // 외국어 원문 뒤에 (한국어 번역)이 붙은 줄: "Don't look offended."(기분 안 나빴어.)
      const tlParen = lq && wrapped(lq.rest, PARENS) && !HAS_HANGUL.test(plainOf(lq.inner)) && HAS_HANGUL.test(plainOf(lq.rest));
      if (lq && (looksTranslated(lq) || tlParen)) { bubble(lq.inner, lq.quoted, null, lq.rest); continue; }
    }
    narr(line);
  }
  while (out.length && out[out.length - 1].type === 'gap') out.pop();
  return out;
}

function resolveBubbles(blocks) {
  let last = null;
  for (const b of blocks) {
    if (b.type !== 'bubble') continue;
    const o = state.overrides[b.key] || {};
    let ch = null, name = b.name;
    if (o.speaker === '__none') { name = null; }
    else if (o.speaker) { ch = charById(o.speaker); name = ch ? ch.name : null; }
    else if (name) { ch = findChar(name); if (ch && ch.name) name = ch.name; }
    else if (b.kind === 'speech' && state.chars.length) {
      const r = state.parse.nameless;
      if (r === 'alt') {
        const i = last ? state.chars.indexOf(last) : -1;
        ch = state.chars[(i + 1) % state.chars.length];
      } else if (r !== 'none') ch = charById(r);
      name = ch ? ch.name : null;
    }
    if (ch && b.kind === 'speech') last = ch;
    b.ch = ch;
    b.speaker = name || null;
    b.side = o.side || (ch && ch.side) || state.bubble.side;
    b.shape = o.shape || (ch && ch.shape) || state.bubble.speech;
  }
}

/* =========================================================
   렌더링
   ========================================================= */
const AV_COLORS = ['#f76707', '#37b24d', '#1c7ed6', '#ae3ec9', '#e64980', '#1098ad', '#7048e8', '#f59f00'];
function colorFor(name) {
  let x = 0;
  for (const c of name) x = (x * 31 + c.codePointAt(0)) >>> 0;
  return AV_COLORS[x % AV_COLORS.length];
}
/* 사진 없는 인물의 동그라미: 인물마다 정한 방식(avMode) → 없으면 말풍선 설정(avEmpty)
   'letter' 첫 글자 · 'color' 단색 · 'none' 빼기 (인물에서 '빼기'를 고르면 사진이 있어도 뺌) */
const avModeOf = (ch) => (ch && ch.avMode) || state.bubble.avEmpty || 'letter';
const avHidden = (ch) => (ch && ch.avMode === 'none') || (!(ch && ch.avatar) && avModeOf(ch) === 'none');
const avFill = (ch, name) => (ch && /^#[0-9a-f]{3,8}$/i.test(ch.avColor || '') ? ch.avColor : avatarColor(ch, name));
// 사진이 없을 때 동그라미 채우기 (설정 화면의 미리보기 원에도 씀)
function paintAvatar(el, ch, name, asBg) {
  const mode = avModeOf(ch);
  el.textContent = mode === 'color' || isMaskedName(name) ? '' : [...(name || '?')][0];
  el.style.background = avFill(ch, name);
}
function avatarColor(ch, name) {
  // 흰색이나 아주 밝은 색이면 흰 글자가 안 보이므로 이름에 따른 색으로
  const isWhite = (c) => {
    const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(c || '');
    if (!m) return false;
    const x = m[1].length === 3 ? m[1].split('').map((d) => d + d).join('') : m[1];
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(x.slice(i, i + 2), 16));
    return 0.299 * r + 0.587 * g + 0.114 * b > 215;
  };
  if (ch && ch.custom) {
    const c = ch.border !== ch.bg && !isWhite(ch.border) ? ch.border : ch.bg;
    if (!isWhite(c)) return c;
  }
  return colorFor(name || '?');
}

function genCSS() {
  const { typo: t, bubble: b, head: hd, canvas: c } = state;
  const ar = { circle: '50%', rounded: '28%', square: '4px' }[b.avatarShape] || '50%';
  const fit = (v) => `calc(${v}px * var(--fit, 1))`;
  let css = `.card {
  --card-bg: ${c.bg};
  --overlay: ${c.bgType === 'image' && c.bgImage ? c.overlay : 0};
  --overlay-color: ${c.overlayColor};
  --pad: ${c.pad}px;${c.padSides && c.padSides.on ? `
  --pad-t: ${c.padSides.t}px; --pad-r: ${c.padSides.r}px; --pad-b: ${c.padSides.b}px; --pad-l: ${c.padSides.l}px;` : ''}
  --valign: ${c.valign};
  --accent: ${hd.accent};
  --hl: ${t.hl};
  --col-n: ${(t.cols || {}).n || 2};
  --col-gap: ${(t.cols || {}).gap ?? 28}px;
  --col-rule: ${(t.cols || {}).rule && (t.cols || {}).rule !== 'none' ? `${(t.cols || {}).ruleW || 1}px ${(t.cols || {}).rule} ${(t.cols || {}).ruleColor || '#cccccc'}` : 'none'};
  --col-fill: ${(t.cols || {}).fill === 'balance' ? 'balance' : 'auto'};
  --tbl-line: ${(t.tbl || {}).style === 'double' ? Math.max(3, (t.tbl || {}).w || 1) : ((t.tbl || {}).w || 1)}px ${(t.tbl || {}).style || 'solid'} ${(t.tbl || {}).color || '#bbbbbb'};
  --tbl-bc: ${(t.tbl || {}).color || '#bbbbbb'};
  --fn-scale: ${((t.fn || {}).scale || 80) / 100};
  --fn-line: ${(t.fn || {}).style === 'none' ? '0 none transparent' : `${(t.fn || {}).style === 'double' ? Math.max(3, (t.fn || {}).w || 1) : ((t.fn || {}).w || 1)}px ${(t.fn || {}).style || 'solid'} ${(t.fn || {}).color || '#bbbbbb'}`};
  --anno: ${t.annoColor || '#e8506a'};
  --note-w: ${(t.note && t.note.w) || 30}%;
  --note-scale: ${((t.note && t.note.scale) || 80) / 100};
  --note-color: ${(t.note && t.note.color) || '#222222'};
  --ul-style: ${t.ulStyle || 'solid'};
  --ul-color: ${t.ulColorOn ? t.ulColor : 'currentColor'};
  --hl-stop: ${{ full: '0%', under: '55%', thin: '78%' }[t.hlStyle] || '55%'};
  --text-font: ${fontStack(t.font, t.fontCustom)};
  --text-size: ${fit(t.size)};
  --text-lh: ${t.lh};
  --text-ls: ${t.ls}em;
  --text-weight: ${t.weight};
  --text-color: ${t.color};
  --text-align: ${t.align};
  --text-break: ${t.wordBreak === 'char' ? 'break-all' : t.wordBreak === 'word' ? 'keep-all' : t.align === 'justify' ? 'normal' : 'keep-all'};
  --b-break: ${t.wordBreak === 'char' ? 'break-all' : 'keep-all'};
  --text-ws: ${t.ws || 0}em;
  --text-feat: ${t.palt ? '"palt" 1' : 'normal'};
  --text-kern: ${t.kern === false ? 'none' : 'normal'};
  --text-align-last: ${t.align === 'justify' ? (t.alignLast || 'auto') : 'auto'};
  --text-measure: ${t.measure > 0 ? `calc(${t.measure} * var(--text-size))` : 'none'};
  --text-measure-ml: ${t.measure > 0 && (t.align === 'center' || t.align === 'right') ? 'auto' : '0'};
  --text-measure-mr: ${t.measure > 0 && t.align === 'center' ? 'auto' : '0'};
  --drop-lines: ${t.dropLines || 2};
  --para-gap: ${fit(t.gap)};
  --indent: ${t.indentOn ? t.indent : 0}em;
  --b-font: ${fontStack(b.font, b.fontCustom)};
  --b-size: ${fit(b.size)};
  --b-lh: ${b.lh};
  --b-ls: ${b.ls}em;
  --b-weight: ${b.weight};
  --b-bg: ${b.bg};
  --b-color: ${b.color};
  --b-border: ${b.border};
  --b-bw: ${b.bw}px;
  --b-radius: ${b.radius}px;
  --b-px: ${fit(b.px)};
  --b-py: ${fit(b.py)};
  --b-maxw: ${b.maxw}%;
  --b-shadow: ${b.shadow ? 'drop-shadow(0 2px 5px rgba(0,0,0,.09))' : 'none'};
  --msg-gap: ${fit(b.gap)};
  --avatar-size: ${fit(b.avatarSize)};
  --avatar-radius: ${ar};
  --name-size: ${fit(b.nameSize)};
  --name-color: ${b.nameColor};
  --meta-cnt: ${b.metaColor || '#e8a400'};
  --name-w: ${b.nameW > 0 ? `${fit(b.nameW)}` : 'auto'};
  --title-font: ${fontStack(hd.font, hd.fontCustom)};
  --title-size: ${fit(hd.size)};
  --title-weight: ${hd.weight};
  --title-color: ${hd.color};
  --title-align: ${hd.align};
  --sub-size: ${fit(hd.subSize || 13)};
  --sub-weight: ${hd.subWeight || 400};
  --sub-color: ${hd.subColor || '#8a857c'};
  --credit-font: ${fontStack(hd.creditFont, hd.creditFontCustom)};
  --credit-size: ${hd.creditSize}px;
  --credit-weight: ${hd.creditWeight};
  --credit-color: ${hd.creditColor};
  --creator-font: ${fontStack(hd.creatorFont, hd.creatorFontCustom)};
  --creator-size: ${hd.creatorSize}px;
  --creator-weight: ${hd.creatorWeight};
  --creator-color: ${hd.creatorColor};
  --credit-align: ${hd.creditAlign};
}`;
  const bg = backgroundCSS(c);
  css += `\n.card { background-image: ${bg.image}; background-size: ${bg.size}; background-repeat: ${bg.repeat}; background-position: ${bg.pos}; }`;
  // 서체 · 조판 탭에서 고른 값이 스킨 · 템플릿 CSS보다 우선하도록 (스킨 칸의 .narr · .bubble 규칙보다 구체적인 선택자)
  css += `
html body .card .narr:not(.placeholder) { font-family: var(--text-font); font-size: var(--text-size); line-height: var(--text-lh); letter-spacing: var(--text-ls); font-weight: var(--text-weight); text-align: var(--text-align); word-break: var(--text-break, keep-all); word-spacing: var(--text-ws, 0); }
html body .card .bubble { font-family: var(--b-font); font-size: var(--b-size); line-height: var(--b-lh); letter-spacing: var(--b-ls); font-weight: var(--b-weight); }
html body .card .name { font-size: var(--name-size); }`;
  const P = t.paren;
  if (P && P.on) {
    css += `\nhtml body .card .narr .paren, html body .card .bubble .paren { font-size: ${(P.scale || 100) / 100}em;`
      + (P.fontOn ? ` font-family: ${fontStack(P.font, P.fontCustom)};` : '')
      + (+P.weight ? ` font-weight: ${+P.weight};` : '')
      + (P.colorOn ? ` color: ${P.color};` : '')
      + (P.italic ? ' font-style: italic;' : '') + ' }';
  }
  // 번역 줄 (원문 · 번역 둘 다 보일 때만)
  const TL = t.tl || {};
  css += `\nhtml body .card .bubble .tl { display: block; font-size: ${(+TL.scale || 86) / 100}em; opacity: ${(TL.opacity ?? 72) / 100};`
    + (TL.fontOn ? ` font-family: ${fontStack(TL.font, TL.fontCustom)};` : '')
    + (+TL.weight ? ` font-weight: ${+TL.weight};` : '')
    + (TL.colorOn ? ` color: ${TL.color};` : '')
    + (TL.italic ? ' font-style: italic;' : '') + ' }'
    + `\nhtml body .card .bubble .tl.tl-first { margin-top: ${+TL.gap || 0}em;`
    + (TL.line && TL.line !== 'none' ? ` padding-top: .4em; border-top: 1px ${TL.line} currentColor;` : '') + ' }';
  return css;
}

/* 배경: 단색 · 그라데이션 · 패턴 · 이미지 */
function hexToRgba(hex, a) {
  let x = hex.replace('#', '');
  if (x.length === 3) x = x.split('').map((c) => c + c).join('');
  const n = parseInt(x.slice(0, 6), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}
const svgUrl = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

const PATTERNS = [['dots', '점'], ['grid', '격자'], ['lines', '줄 노트'], ['diagonal', '사선'], ['check', '체크'], ['plus', '플러스'], ['paper', '종이 질감'], ['manuscript', '원고지']];


function patternCSS(type, color, op, s) {
  const C = hexToRgba(color, op);
  switch (type) {
    case 'dots': {
      const r = Math.max(1, s * 0.09);
      return { image: `radial-gradient(circle, ${C} ${r}px, transparent ${r + 0.6}px)`, size: `${s}px ${s}px` };
    }
    case 'grid':
      return { image: `linear-gradient(${C} 1px, transparent 1px), linear-gradient(90deg, ${C} 1px, transparent 1px)`, size: `${s}px ${s}px` };
    case 'lines':
      return { image: `linear-gradient(transparent ${s - 1}px, ${C} ${s - 1}px)`, size: `100% ${s}px` };
    case 'diagonal':
      return { image: `repeating-linear-gradient(45deg, ${C} 0 1px, transparent 1px ${s / 2}px)`, size: 'auto' };
    case 'check':
      return { image: `conic-gradient(${C} 25%, transparent 0 50%, ${C} 0 75%, transparent 0)`, size: `${s}px ${s}px` };
    case 'plus': {
      const m = s / 2, a = Math.max(2.5, s * 0.14);
      return { image: svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}"><path d="M${m} ${m - a}v${a * 2}M${m - a} ${m}h${a * 2}" stroke="${color}" stroke-opacity="${op}" stroke-width="1.3" stroke-linecap="round"/></svg>`), size: `${s}px ${s}px` };
    }
    case 'paper': {
      const n = parseInt(color.replace('#', '').padEnd(6, '0').slice(0, 6), 16);
      const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => (v / 255).toFixed(3));
      const t = 140 + s * 4;
      return { image: svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${t}"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="${(1.4 - s / 100).toFixed(2)}" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} ${(op * 1.6).toFixed(2)} 0 0 0 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`), size: `${t}px ${t}px` };
    }
    case 'manuscript': {
      // 원고지: 정사각 칸 + 줄 사이 여백
      const cell = s, gap = Math.round(s * 0.35), hgt = cell + gap;
      return { image: svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="${cell}" height="${hgt}"><rect x=".5" y="${gap + 0.5}" width="${cell}" height="${cell - 1}" fill="none" stroke="${color}" stroke-opacity="${op}" stroke-width="1"/></svg>`), size: `${cell}px ${hgt}px` };
    }
  }
  return { image: 'none', size: 'auto' };
}

function backgroundCSS(c) {
  if (c.bgType === 'gradient') {
    const image = c.gradType === 'radial'
      ? `radial-gradient(ellipse at 50% 35%, ${c.bg} 0%, ${c.bg2} 100%)`
      : `linear-gradient(${c.gradAngle}deg, ${c.bg} 0%, ${c.bg2} 100%)`;
    return { image, size: '100% 100%', repeat: 'no-repeat', pos: 'center' };
  }
  if (c.bgType === 'pattern') {
    const p = patternCSS(c.pattern, c.patColor, c.patOpacity, c.patSize);
    return { image: p.image, size: p.size, repeat: 'repeat', pos: 'center top' };
  }
  if (c.bgType === 'image' && c.bgImage) return { image: `url("${c.bgImage}")`, size: 'cover', repeat: 'no-repeat', pos: 'center' };
  return { image: 'none', size: 'auto', repeat: 'no-repeat', pos: 'center' };
}

const GRADIENTS = [
  ['#ffe3ec', '#dff3ff', 160], ['#fbc2eb', '#a6c1ee', 135], ['#fdfcfb', '#e2d1c3', 120], ['#f6f3ea', '#e3d5bd', 180],
  ['#a1c4fd', '#c2e9fb', 180], ['#d4fc79', '#96e6a1', 135], ['#f6d365', '#fda085', 135], ['#e0c3fc', '#8ec5fc', 135],
  ['#2b2b33', '#121216', 160], ['#0f2027', '#2c5364', 160], ['#3a1c71', '#d76d77', 135], ['#141e30', '#243b55', 180],
];

/* HTML 배경: <style> + 장식 HTML을 카드 크기의 별도 문서로 그려 카드 뒤(와 data-layer="top"은 위)에 깔기
   - body가 카드 한 장 크기인 독립 문서로 그려서 앱 화면과 스타일이 섞이지 않음 */
function looksLikeHtmlBg(code) {
  if (!code || !/<[a-z]/i.test(code)) return false;
  const withoutStyle = code.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');
  if (/<(?!\/?style\b)[a-z][\s\S]*?>/i.test(withoutStyle)) return true; // 장식용 HTML 요소
  const css = [...code.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n');
  return /(^|[\s,}])(html|body)\s*[,{.:#\[]/i.test(css); // body · html 규칙
}

const htmlBg = { cache: new Map(), status: '' };
const blobToDataURL = (blob) => readFileAsDataURL(blob);
// 배경에 쓰는 외부 파일(웹폰트 · 그림 · CSS)은 한 번 받은 것을 다시 받지 않음
const inlineCache = new Map();
const textCache = new Map();
function fetchText(url) {
  if (!textCache.has(url)) textCache.set(url, fetch(url).then((r) => (r.ok ? r.text() : '')).catch(() => ''));
  return textCache.get(url);
}
async function inlineUrl(u, base) {
  if (!u || /^(data:|#)/i.test(u)) return u;
  let abs;
  try { abs = new URL(u, base || location.href).href; } catch (e) { return u; }
  if (!inlineCache.has(abs)) {
    inlineCache.set(abs, fetch(abs).then((r) => (r.ok ? r.blob().then(blobToDataURL) : null)).catch(() => null));
  }
  return (await inlineCache.get(abs)) || u;
}
async function inlineCssUrls(css, base) {
  const urls = [...new Set([...css.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g)].map((m) => m[2]))];
  const map = new Map(await Promise.all(urls.map(async (u) => [u, await inlineUrl(u, base)])));
  return css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (m, q, u) => `url("${map.get(u) || u}")`);
}
// @import 한 단계 펼치기 (웹폰트는 HTML 안 글자에 쓰이는 조각만)
async function expandImports(css, text) {
  const codes = new Set([...(text || '')].map((c) => c.codePointAt(0)));
  // url('…') 또는 '…' — 주소 안에 ; 가 있어도 따옴표 · 괄호까지 정확히 읽음 (예: wght@400;700)
  const re = /@import\s+(?:url\(\s*(['"]?)([^'")]+)\1\s*\)|(['"])([^'"]+)\3)[^;]*;/g;
  const found = [...css.matchAll(re)].map((m) => [m[0], m[2] || m[4]]);
  let out = css;
  for (const m of found) {
    let inner = '';
    try {
      inner = await fetchText(new URL(m[1], location.href).href);
      if (inner) {
        inner = inner.replace(/@font-face\s*{[^}]*}/g, (face) => {
          const ur = (face.match(/unicode-range:\s*([^;}]+)/) || [])[1];
          if (!ur) return codes.size ? face : '';
          const ranges = parseRanges(ur);
          return [...codes].some((c) => ranges.some(([a, b]) => c >= a && c <= b)) ? face : '';
        });
        inner = await inlineCssUrls(inner, m[1]);
      }
    } catch (e) { inner = ''; }
    out = out.replace(m[0], inner);
  }
  return out;
}

/* 배경 문서 준비(웹폰트 · 그림을 안에 넣는 무거운 일)는 코드 · 글자가 같으면 한 번만.
   카드 크기 · 층(아래/위)만 다를 때는 준비된 문서에 크기만 끼워 넣어 바로 그림 */
const htmlPrep = new Map();
function prepareHtmlBg(html) {
  if (!htmlPrep.has(html)) {
    if (htmlPrep.size > 12) htmlPrep.clear();
    htmlPrep.set(html, buildHtmlBgDoc(html).catch((e) => { htmlPrep.delete(html); throw e; }));
  }
  return htmlPrep.get(html);
}
async function buildHtmlBgDoc(html) {
  const doc = new DOMParser().parseFromString(html || '', 'text/html');
  doc.querySelectorAll('script, iframe, object, embed, meta, base, link:not([rel="stylesheet"])').forEach((el) => el.remove());
  const text = doc.body ? doc.body.textContent : '';
  // <link rel=stylesheet> → <style>
  for (const link of doc.querySelectorAll('link[rel="stylesheet"]')) {
    const st = doc.createElement('style');
    st.textContent = `@import url("${link.getAttribute('href')}");`;
    link.replaceWith(st);
  }
  // SVG 그림 안에서는 :root가 바깥 <svg>를 가리켜 변수가 전달되지 않으므로 html로 바꿔 줌
  for (const st of doc.querySelectorAll('style')) st.textContent = (await inlineCssUrls(await expandImports(st.textContent, text))).replace(/:root\b/g, 'html');
  for (const el of doc.querySelectorAll('[style]')) el.setAttribute('style', await inlineCssUrls(el.getAttribute('style')));
  for (const img of doc.querySelectorAll('img[src]')) img.setAttribute('src', await inlineUrl(img.getAttribute('src')));
  const baseStyle = doc.createElement('style');
  baseStyle.textContent = 'NNBASEMARK';
  doc.head.insertBefore(baseStyle, doc.head.firstChild);
  const layerStyle = doc.createElement('style');
  layerStyle.textContent = 'NNLAYERMARK';
  doc.head.appendChild(layerStyle);
  return encodeURIComponent(new XMLSerializer().serializeToString(doc.documentElement));
}
/* raster: 저장용으로 '그림 크기 = 저장 픽셀 크기'인 SVG를 만듦.
   (사파리는 SVG 그림을 캔버스에 키워 그리지 않아서, 처음부터 그 크기로 그린 그림을 그대로 옮겨야 함) */
async function buildHtmlBgURL(html, w, h, layer, raster) {
  const enc = await prepareHtmlBg(html);
  const zoomCss = raster ? `html{transform:scale(${raster});transform-origin:0 0;}` : '';
  const baseCss = `html,body{margin:0;padding:0;width:${w}px;height:${h}px;overflow:hidden;}body{position:relative;font-family:"Pretendard",sans-serif;}*{box-sizing:border-box;}${zoomCss}`;
  const layerCss = layer === 'top'
    // 위층: data-layer="top" 요소만 보이게. 숨긴 요소의 SVG 필터(질감 등)가 새어 나오지 않도록 필터 · 혼합도 끔
    ? 'html,body{background:transparent !important;}body *{visibility:hidden !important;}'
      + 'body *:not([data-layer="top"], [data-layer="top"] *){filter:none !important;mix-blend-mode:normal !important;}'
      + 'body svg:not([data-layer="top"] svg) rect[filter]{display:none !important;}'
      + '[data-layer="top"],[data-layer="top"] *{visibility:visible !important;}'
    : '[data-layer="top"]{visibility:hidden !important;}';
  // 그림 자체 해상도를 저장 배율만큼 키워서 흐릿해지지 않게 (내용 배치는 카드 크기 그대로)
  const k = Math.max(2, Math.min(4, Math.ceil(Math.max(state.canvas.scale, window.devicePixelRatio || 1))));
  const head = raster
    ? `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(w * raster)}" height="${Math.round(h * raster)}"><foreignObject x="0" y="0" width="${Math.round(w * raster)}" height="${Math.round(h * raster)}">`
    : `<svg xmlns="http://www.w3.org/2000/svg" width="${w * k}" height="${h * k}" viewBox="0 0 ${w} ${h}"><foreignObject x="0" y="0" width="${w}" height="${h}">`;
  const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(head)
    + enc.replace('NNBASEMARK', encodeURIComponent(baseCss)).replace('NNLAYERMARK', encodeURIComponent(layerCss))
    + encodeURIComponent('</foreignObject></svg>');
  await new Promise((res, rej) => { const im = new Image(); im.onload = res; im.onerror = () => rej(new Error('draw')); im.src = url; });
  return url;
}
/* HTML 배경 안의 {{제목}} · {{출처}} · {{제작자}} (또는 '제목을 입력하세요')를 발췌기 입력과 연동 */
const TITLE_TOKEN = /\{\{\s*(제목|title)\s*\}\}|제목을 입력하세요/gi;
/* 등록된 배경(프리셋)은 코드 대신 이름만 저장 · 표시하고, 코드는 필요할 때 불러와 메모리에만 둠 */
const bgCodeCache = {};
function bgCode() {
  if (state.bgRef) return bgCodeCache[state.bgRef] || '';
  return state.bgHtml || '';
}
// 'typo.note' 같은 경로로 안쪽 설정 묶음 찾기
const pathObj = (root, k) => k.split('.').reduce((a, key) => (a && typeof a[key] === 'object' ? a[key] : null), root);
async function loadBgRef(file) {
  if (!bgCodeCache[file]) bgCodeCache[file] = await (await fetch(file)).text();
  return bgCodeCache[file];
}
const bgOwnText = () => !!state.bgOwnText && bgOwnTextNeeded();
// 직접 넣은 배경 코드에 제목 · 출처 자리({{제목}} 등)가 있을 때만 스위치가 필요 (예전에 AI로 만든 코드 · 등록 배경은 해당 없음)
const bgOwnTextNeeded = () => !state.bgRef && /\{\{\s*(제목|소제목|출처|제작자|title|credit|creator)\s*\}\}/i.test(state.bgHtml || '');
const bgHasTitle = () => { if (bgOwnText()) return false; TITLE_TOKEN.lastIndex = 0; return TITLE_TOKEN.test(bgCode()); };
const bgUsesScene = () => /\{\{\s*(장소|생존|전체|place|alive|total)\s*\}\}/i.test(bgCode());
const bgUsesHompy = () => /\{\{\s*(마이룸|톡톡|프레임색)\s*\}\}/.test(bgCode());
const bgUsesDiary = () => /\{\{\s*(다이어리색|날짜|날씨)\s*\}\}/.test(bgCode());
// 직접 붙여넣은 HTML도 {{메모제목}} · {{할일}} · {{키링}}만 쓰면 그 칸만 글 탭에 보여 줌
const bgUsesMemo = () => /\{\{\s*(메모제목|할일)\s*\}\}/.test(bgCode());
const bgHidesSub = () => !!(bgCode() && bgHasTitle() && !/\{\{\s*소제목\s*\}\}/.test(bgCode()));
const bgUsesAccord = () => /\{\{\s*(소제목|캐릭터명)\s*\}\}/.test(bgCode());
const bgUsesBeads = () => /\{\{\s*키링\s*\}\}/.test(bgCode());
const WEATHERS = [['sun', '맑음', '☀\uFE0E'], ['cloud', '흐림', '☁\uFE0E'], ['rain', '비', '☂\uFE0E'], ['snow', '눈', '❄\uFE0E']];
function todayLabel() {
  const d = new Date();
  const p2 = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}. ${p2(d.getMonth() + 1)}. ${p2(d.getDate())}. ${'일월화수목금토'[d.getDay()]}`;
}
const safeColor = (v, d) => (/^#[0-9a-f]{3,8}$/i.test(v || '') ? v : d);
function bgLayout(k) {
  const sc = Math.max(0.3, Math.min(4, (+state.head.size || 19) / 19));
  const own = bgOwnText();
  const T = !own && !!(state.title || '').trim(), S = !own && !!(state.subtitle || '').trim();
  const r1 = (n) => Math.round(n * 10) / 10, pct = (n) => r1(n / 6);
  if (k === 'AC') {
    const top = 34 + (S ? 31 : 0) + (T ? 39 * sc + 17 : 0) + 26;
    return { 박스위: r1(top), 머리아래: r1(top - 26), 안전위: pct(top + 50), 최소: pct(top + 110 + 84) };
  }
  if (k === 'XM') {
    // 크리스마스: 위 양쪽 트리 · 선물 아래부터 (제목이 길거나 크면 제목 아래부터)
    const top = Math.max(156, T ? 118 + 36.4 * sc + (S ? 23 : 0) : 0);
    return { 안전위: pct(top), 최소: pct(top + 120 + 90) };
  }
  if (k === 'XP') {
    // 크리스마스 파티: 제목 아래 하얀 종이, 아래 띠(출처 · 제작자)만큼 비움
    const top = T || S ? 34 + (T ? 34 * sc : 0) + (S ? (T ? 4 : 0) + 18 : 0) + 30 : 64;
    const cred = !own && !!((state.credit || '').trim() || (state.creator || '').trim());
    const bot = cred ? 58 : 30;
    return { 박스위: r1(top), 안전위: pct(top + 40), 박스아래: bot, 안전아래: pct(bot + 40), 최소: pct(top + 140 + bot) };
  }
  if (k === 'WD') {
    // 웨딩: 아치 안 제목 아래부터 글 (제목이 없으면 아치 꼭대기 바로 아래부터)
    // 제목 없을 때: 아치 곡선이 충분히 벌어진 높이부터 (모서리에 글이 닿지 않게) · 소제목이 있으면 그만큼 아래로
    const top = T ? 136 + 39 * sc + (S ? 24 : 0) + 48 : S ? 214 : 196;
    return { 안전위: pct(top), 최소: pct(top + 160 + 102) };
  }
  if (k === 'MF') {
    // MISFIT: 머리띠 아래부터 제목, 아래 띠(작품명 · 제작자)만큼 비움
    const top = T || S ? 74 + (S ? 27 : 0) + (T ? 41 * sc + 14 : 0) + 16 : 70;
    return { 박스위: r1(top), 머리아래: r1(top - 16), 안전위: pct(top + 36), 박스아래: 64, 안전아래: pct(64 + 30), 최소: pct(top + 120 + 64) };
  }
  const top = T || S ? 97 + (S ? 28 : 0) + (T ? 44.2 * sc + 17 : 0) + 14 : 66;
  const cred = !!(((state.accord || {}).char || '').trim() || (!own && (state.creator || '').trim()));
  const bot = cred ? 88 : 40;
  return { 박스위: r1(top), 머리아래: r1(top - 14), 안전위: pct(top + 30), 박스아래: bot, 안전아래: pct(bot + 28), 최소: pct(top + 110 + bot) };
}
function fillBgTokens(html) {
  const e = (t) => esc((t || '').trim());
  const sc = state.scene || {};
  const hp = state.hompy || {};
  const dy = state.diary || {};
  const ac = state.accord || {};
  // 상황판 끄기: data-scene 이 붙은 요소를 숨김
  if (sc.show === false) html = (html || '') + '<style>[data-scene]{display:none !important}</style>';
  return (html || '')
    .replace(TITLE_TOKEN, () => (bgOwnText() ? '' : e(state.title)))
    .replace(/\{\{\s*(출처|credit)\s*\}\}/gi, () => (bgOwnText() ? '' : e(state.credit)))
    .replace(/\{\{\s*(제작자|creator)\s*\}\}/gi, () => (bgOwnText() ? '' : e(state.creator)))
    .replace(/\{\{\s*(생존비율|alivePct)\s*\}\}/gi, () => {
      const a = parseFloat(sc.alive), t = parseFloat(sc.total);
      return `${t > 0 && a >= 0 ? Math.max(0, Math.min(100, (a / t) * 100)).toFixed(2) : 0}%`;
    })
    .replace(/\{\{\s*(장소|place)\s*\}\}/gi, () => e(sc.place))
    .replace(/\{\{\s*프레임색\s*\}\}/g, () => safeColor(hp.frame, '#8fd0e6'))
    .replace(/\{\{\s*배경색\s*\}\}/g, () => safeColor(hp.bg, '#eceff3'))
    .replace(/\{\{\s*투데이\s*\}\}/g, () => e(String(hp.today ?? '')))
    .replace(/\{\{\s*토탈\s*\}\}/g, () => e(String(hp.total ?? '')))
    .replace(/\{\{\s*마이룸\s*\}\}/g, () => (hp.room ? `<img src="${hp.room.replace(/"/g, '&quot;')}" alt="">` : '')
      + ((hp.say || '').trim() ? `<div class="say">${e(hp.say)}</div>` : ''))
    .replace(/\{\{\s*소제목\s*\}\}/g, () => (bgOwnText() ? '' : e(state.subtitle)))
    // 제목 · 소제목 · 크레딧이 비면 그 자리만큼 상자를 끌어올림 (값은 카드 폭 600 기준 단위)
    .replace(/\{\{(AC|MG|WD|XM|MF|XP)(박스위|머리아래|안전위|박스아래|안전아래|최소)\}\}/g, (m, k, w) => String(bgLayout(k)[w]))
    // 꾸미기 › 서체 '제목 크기'를 배경 속 제목에도 반영 (기본 19px = 1배)
    .replace(/\{\{\s*제목배율\s*\}\}/g, () => String(Math.max(0.3, Math.min(4, (+state.head.size || 19) / 19)).toFixed(3)))
    // ACCORD 색: 밝은 모드 · 다크 모드
    .replace(/\{\{AC블루\}\}/g, () => (ac.dark ? '5b6dff' : '2438c8'))
    .replace(/\{\{AC잉크\}\}/g, () => (ac.dark ? 'e8e3d3' : '15171d'))
    .replace(/\{\{AC종이\}\}/g, () => (ac.dark ? '111318' : 'f3eedf'))
    .replace(/\{\{\s*캐릭터명\s*\}\}/g, () => e(ac.char))
    .replace(/\{\{\s*다이어리색\s*\}\}/g, () => safeColor(dy.color, '#ff8a80'))
    .replace(/\{\{\s*날짜\s*\}\}/g, () => e(String(dy.date || '').trim() || todayLabel()))
    .replace(/\{\{\s*날씨\s*\}\}/g, () => WEATHERS.map(([k, , g]) => `<i class="${k === dy.weather ? 'on' : ''}">${g}</i>`).join(''))
    .replace(/\{\{\s*메모제목\s*\}\}/g, () => e(dy.memoTitle || ''))
    .replace(/\{\{\s*할일\s*\}\}/g, () => String(dy.todo || '').split('\n').map((l) => l.trim()).filter(Boolean).slice(0, 5).map((l) => `<p>${e(l)}</p>`).join(''))
    .replace(/\{\{\s*키링\s*\}\}/g, () => [...String(dy.beads || '').replace(/\s/g, '')].slice(0, 6).map((ch) => `<span>${e(ch)}</span>`).join(''))
    .replace(/\{\{\s*키링표시\s*\}\}/g, () => (dy.keyring === false ? 'keyring-off' : ''))
    .replace(/\{\{\s*톡톡\s*\}\}/g, () => (hp.talk || []).filter((t) => (t.text || '').trim())
      .map((t) => `<li><span>${e(t.text)}</span>${(t.name || '').trim() ? `<em>${e(t.name)}</em>` : ''}</li>`).join(''))
    .replace(/\{\{\s*(생존|alive)\s*\}\}/gi, () => e(String(sc.alive ?? '')))
    .replace(/\{\{\s*(전체|total)\s*\}\}/gi, () => e(String(sc.total ?? '')));
}
// 글이 들어갈 자리: <!-- ninining-safe: 위% 오른쪽% 아래% 왼쪽%; min-height: %--> (모두 카드 가로 기준)
function bgSafeArea() {
  const m = fillBgTokens(bgCode().slice(0, 300)).match(/ninining-safe:\s*([\d.]+)%\s+([\d.]+)%\s+([\d.]+)%\s+([\d.]+)%(?:\s*;\s*min-height:\s*([\d.]+)%)?/);
  return m ? { t: +m[1], r: +m[2], b: +m[3], l: +m[4], minH: m[5] ? +m[5] : 0 } : null;
}

function htmlBgKey(w, h, layer) { return `${layer}|${w}x${h}|${state.canvas.scale}|${fillBgTokens(bgCode())}`; }
function htmlBgURL(w, h, layer) {
  const key = htmlBgKey(w, h, layer);
  if (!htmlBg.cache.has(key)) {
    if (htmlBg.cache.size > 24) htmlBg.cache.clear();
    htmlBg.cache.set(key, buildHtmlBgURL(fillBgTokens(bgCode()), w, h, layer));
  }
  return htmlBg.cache.get(key);
}
function setHtmlStatus(msg, bad) {
  htmlBg.status = msg;
  const el = $('#html-bg-status');
  if (el) { el.textContent = msg; el.classList.toggle('bad', !!bad); }
}
let htmlBgSeq = 0;
const lastBg = [];
function applyHtmlBg(pages) {
  const code = bgCode().trim();
  if (!code) { setHtmlStatus(''); return Promise.resolve(); }
  const hasTop = /data-layer\s*=\s*["']?top/i.test(code);
  const seq = ++htmlBgSeq;
  // 새로 그려야 하는 동안에는 직전 그림을 먼저 보여 줌 (깜빡임 · 끊김 방지)
  pages.forEach((p, i) => {
    if (!p.bgImg || !lastBg[i]) return;
    p.bgImg.src = lastBg[i].base; p.bgImg.hidden = false;
    // 새 배경에 위층이 없으면 이전 배경의 위층(제목 등)을 남기지 않음
    if (hasTop && lastBg[i].top && p.topImg) { p.topImg.src = lastBg[i].top; p.topImg.hidden = false; }
  });
  const uncached = pages.some((p) => !htmlBg.cache.has(htmlBgKey(p.card.offsetWidth, p.card.offsetHeight, 'base')));
  setHtmlStatus('그리는 중…');
  // 글자를 치는 동안 매번 다시 그리지 않도록 잠깐 기다렸다가 그림
  // 문서가 이미 준비돼 있으면(크기만 바뀜) 거의 바로, 처음 그리는 배경이면 입력이 멈출 때까지 잠깐 기다림
  const prepped = htmlPrep.has(fillBgTokens(code));
  const wait = uncached ? new Promise((r) => setTimeout(r, prepped ? 60 : 350)) : Promise.resolve();
  return wait.then(() => seq !== htmlBgSeq ? null : Promise.all(pages.map(async (p, i) => {
    const w = p.card.offsetWidth, hgt = p.card.offsetHeight;
    const [base, top] = await Promise.all([htmlBgURL(w, hgt, 'base'), hasTop ? htmlBgURL(w, hgt, 'top') : null]);
    if (seq !== htmlBgSeq) return;
    if (!p.bgImg || (exporting && p.bgImg.src.startsWith('data:image/png'))) return;
    p.bgImg.src = base; p.bgImg.hidden = false;
    if (p.topImg) {
      if (top) { p.topImg.src = top; p.topImg.hidden = false; } else { p.topImg.hidden = true; p.topImg.removeAttribute('src'); }
    }
    lastBg[i] = { base, top };
    return `${w} × ${hgt}px`;
  }))).then((sizes) => {
    if (sizes && seq === htmlBgSeq) setHtmlStatus(`적용됨 · 카드 크기 ${[...new Set(sizes)].join(', ')}${bgSafeArea() ? ' · 글은 배경이 정한 자리에 들어가요' : ''}`);
  }).catch((e) => {
    console.warn(e);
    if (seq === htmlBgSeq) setHtmlStatus('HTML을 그리지 못했어요. 닫는 태그나 따옴표를 확인해 주세요.', true);
  });
}
let htmlBgReady = Promise.resolve();
// HTML 배경 프리셋: 고를 때만 불러와서 사이트는 가볍게 유지
const HTML_BG_PRESETS = [
  // 언덕 시리즈: 출처 · 제작자는 비우고, 지문 형식은 '*텍스트*'를 나레이션으로
  { name: '언덕 위의 마녀', genre: true, file: 'bg/witch.html', clearCredit: true, parse: { formats: ['star1'], mode: 'plain' }, avatars: true,
    chars: ['마녀', { name: '노엘', avatar: 'bg/witch/noel.webp' }, { name: '륜', avatar: 'bg/witch/ryun.webp' }, { name: '악셀', avatar: 'bg/witch/axel.webp' }, { name: '루카', avatar: 'bg/witch/luka.webp' }] },
  { name: '언덕 위의 마왕', genre: true, file: 'bg/demon.html', clearCredit: true, parse: { formats: ['star1'], mode: 'plain' }, avatars: true,
    chars: ['마왕', { name: '체페슈', avatar: 'bg/demon/tepes.webp' }, { name: '아자젤', avatar: 'bg/demon/azazel.webp' }, { name: '노먼', avatar: 'bg/demon/norman.webp' }, { name: '빌터', avatar: 'bg/demon/wilter.webp' }, { name: '한', avatar: 'bg/demon/han.webp' }, { name: '라이케', avatar: 'bg/demon/raike.webp' }] },
  // 미니홈피: 비어 있는 칸만 예시로 채움 (이미 쓴 마이룸 · 한마디는 그대로)
  { name: '미니홈피', file: 'bg/hompy.html', hompy: { today: '25', total: '1004', say: '안녕하세요', talk: [
    { name: '닐', text: '뭐하냐' }, { name: '린', text: '로그 좀 올려' }, { name: '익명', text: '잘 구경했다...ㅋㅋ' }] } },
  { name: '다이어리', file: 'bg/diary.html' },
  { name: 'ACCORD', genre: true, file: 'bg/accord.html', canvas: { ratio: 'auto' }, sub: 'TITLE  ·  FILE 06', accord: { dark: false } },
  // 다크 모드: 같은 배경에 어두운 색 + 글 · 말풍선 색도 밝게 (밝은 ACCORD로 돌아가면 원래 색으로)
  { name: 'ACCORD 다크', genre: true, file: 'bg/accord.html', canvas: { ratio: 'auto' }, sub: 'TITLE  ·  FILE 06', accord: { dark: true },
    set: { typo: { color: '#e6e1d3' }, bubble: { bg: '#252933', color: '#ece7d8', border: '#3a3f4c', nameColor: '#a9a59a', shadow: false } } },
  { name: '웨딩', file: 'bg/wedding.html', canvas: { ratio: 'auto' } },
  // 크리스마스 파티: 소나무 초록 · 크림 종이 (왼쪽 말풍선은 연한 세이지, 오른쪽은 빨강)
  { name: '크리스마스 파티', file: 'bg/xmas.html', canvas: { ratio: 'auto' },
    bubbles: { left: { bg: '#e4eddc', color: '#1d3a2d', border: '#e4eddc' }, right: { bg: '#e0473a', color: '#fffaf0', border: '#e0473a' } },
    set: { bubble: { bg: '#e4eddc', color: '#1d3a2d', border: '#e4eddc', nameColor: '#2c5641', shadow: false }, typo: { hl: '#f6d27a' } } },
  // 크리스마스 카드: 빨강 · 하양 (왼쪽 말풍선은 연분홍, 오른쪽은 빨강)
  { name: '크리스마스 카드', file: 'bg/xmas-party.html', canvas: { ratio: 'auto' },
    bubbles: { left: { bg: '#fde6e7', color: '#5a1418', border: '#fde6e7' }, right: { bg: '#d92b33', color: '#ffffff', border: '#d92b33' } },
    set: { bubble: { bg: '#fde6e7', color: '#5a1418', border: '#fde6e7', nameColor: '#b2242b', shadow: false }, typo: { hl: '#ffc9cc' } } },
  { name: 'MENAGERIE', genre: true, file: 'bg/menagerie.html', creator: '@earth', canvas: { ratio: 'auto' }, sub: 'MERIDIAN SOLUTIONS', avatars: true,
    chars: [{ name: 'OCELOT', avatar: 'bg/menagerie/ocelot.webp' }, { name: 'LAMB', avatar: 'bg/menagerie/lamb.webp' }, { name: 'SLOTH', avatar: 'bg/menagerie/sloth.webp' }, { name: 'KAKAPO', avatar: 'bg/menagerie/kakapo.webp' }],
    // 등록 캐릭터는 공통 말풍선 색(네온)을 따름
    charStyle: { custom: false, bg: '#7ed957', color: '#0b0c0a', border: '#7ed957' },
    set: { bubble: { bg: '#7ed957', color: '#0b0c0a', border: '#7ed957' }, typo: { hl: '#7ed957' }, 'typo.note': { color: '#7ed957' } } },
  // MISFIT: 시멘트 그레이 · 블랙 (멤버는 공통 말풍선 색을 따름)
  { name: 'MISFIT', genre: true, file: 'bg/misfit.html', canvas: { ratio: 'auto' }, avatars: true,
    credit: '얼굴만보고데뷔시켰더니개쳐망했다．제발도와다오．너밖에없다．', creator: '도와줘요마마',
    chars: [{ name: '세진', avatar: 'bg/misfit/sejin.webp' }, { name: '유타', avatar: 'bg/misfit/yuta.webp' }, { name: '지오', avatar: 'bg/misfit/jio.webp' },
      // 사진 없는 멤버: 이름 첫 글자 동그라미도 검정으로 (말풍선 색은 공통과 같음)
      { name: '노아', style: { custom: true } }, { name: '포모', style: { custom: true } }],
    charStyle: { custom: false, bg: '#141514', color: '#f1f1ed', border: '#141514' },
    set: { bubble: { bg: '#141514', color: '#f1f1ed', border: '#141514', nameColor: '#141514' }, typo: { color: '#1d1e1d', hl: '#b9bbb6' }, 'typo.note': { color: '#5a5c59' } } },
];

function applySkin() {
  const src = state.skin || '';
  const styles = [...src.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]);
  $('#skin-style').textContent = styles.length ? styles.join('\n') : src.replace(/<\/?[a-z][^>]*>/gi, '');
}

let editingKey = null;

function renderBlock(b) {
  if (b.type === 'narr') {
    let drop = '';
    if (dropcapPending && !b.cont) { drop = ' dropcap'; dropcapPending = false; }
    const p = h('p', { class: 'narr' + drop + (b.ind && !b.cont ? ' ind' : '') + (b.cont ? ' cont' : '') + (b.key ? ' was-bubble' : ''), 'data-key': b.key || false, html: wrapParens(withDropcap(drop, state.typo.noOrphan === false ? fmt(b.text) : fmtNoOrphan(b.text, state.typo.align === 'justify' || state.typo.wordBreak === 'char'))) });
    if (b.floatImg && state.images[b.floatImg.id]) { p._float = inlineFigure(b.floatImg.id, b.floatImg.alt); p.prepend(p._float); }
    return p;
  }
  if (b.type === 'gap') { const g = h('div', { class: 'gap' }); g.style.setProperty('--gap-n', b.n || 1); return g; }
  if (b.type === 'hr') return h('hr', { class: `divider hr-${b.kind || 'line'}`, 'data-line': b.line ?? false, title: '눌러서 구분선 모양 바꾸기' });
  if (b.type === 'img') return inlineFigure(b.id, b.alt);
  if (b.type === 'box') return boxFigure(b.id);
  if (b.type === 'table') {
    const cols = Math.max(b.head ? b.head.length : 0, ...b.rows.map((r) => r.length));
    const cell = (tag, cd, i) => {
      const c = h(tag, { html: wrapParens(fmt((cd && cd.txt) || '')) });
      const al = (cd && cd.al) || b.aligns[i];
      if (al) c.style.textAlign = al;
      if (cd && cd.bg) c.style.background = cd.bg;
      return c;
    };
    const t = h('table', { class: `tbl${state.typo.tbl && state.typo.tbl.head === false ? ' tbl-plain' : ''}` });
    if (b.head) t.append(h('thead', {}, h('tr', {}, Array.from({ length: cols }, (_, i) => cell('th', b.head[i], i)))));
    t.append(h('tbody', {}, b.rows.map((r) => h('tr', {}, Array.from({ length: cols }, (_, i) => cell('td', r[i], i))))));
    return h('div', { class: 'tbl-wrap', 'data-line': b.line0, 'data-n': b.nLines, title: '눌러서 칸 색 · 정렬 바꾸기' }, t);
  }

  const B = state.bubble;
  const { ch, speaker, side, shape } = b;
  let tail = '';
  if (B.tail && side !== 'center') {
    if (TRI_TAIL.includes(shape)) tail = 'tail-tri';
    else if (shape === 'thought') tail = 'tail-dots';
  }
  const msg = h('div', {
    class: `msg msg-${side} kind-${b.kind} shape-${shape} ${tail}${B.showName && B.namePos === 'side' ? ` name-side${B.nameVAlign === 'bubble' ? ' name-top' : ''}` : ''}${b.key === editingKey ? ' editing' : ''}`,
    'data-key': b.key,
    'data-speaker': speaker || false,
  });
  if (ch && ch.custom) {
    msg.style.setProperty('--b-bg', ch.bg);
    msg.style.setProperty('--b-color', ch.color);
    msg.style.setProperty('--b-border', ch.border);
  }
  if (B.avatar && speaker) {
    // '빼기'여도 자리는 남겨서 다른 인물 말풍선과 줄이 맞게
    const av = h('div', { class: 'avatar' + (avHidden(ch) ? ' av-off' : '') });
    if (avHidden(ch)) { /* 빈 자리 */ } else if (ch && ch.avatar) {
      // 사진은 동그라미 배경으로 꽉 채움 (일부 브라우저 · 저장 이미지에서 <img>가 늘 꽉 차지 않아 네모 여백이 생기던 문제)
      av.classList.add('has-photo');
      av.style.setProperty('background', `center / cover no-repeat url("${ch.avatar.replace(/"/g, '%22')}")`, 'important');
      av.append(h('img', { src: ch.avatar, alt: '' }));
    }
    else {
      paintAvatar(av, ch, shownName(ch, speaker));
      if (ch && ch.avColor) av.style.setProperty('background', avFill(ch, speaker), 'important');
    }
    msg.append(av);
  } else msg.classList.add('no-avatar');
  const body = h('div', { class: 'msg-body' });
  if (B.showName && speaker) {
    const nm = h('div', { class: 'name', html: maskWords(esc(shownName(ch, speaker))) });
    if (ch && (ch.desc || '').trim()) nm.append(h('span', { class: 'name-desc' }, ch.desc.trim()));
    if (ch && ch.nameColor) nm.style.color = ch.nameColor; // 캐릭터별 이름 색
    body.append(nm);
  }
  const strip = state.parse.strip;
  let inner = fmt(strip ? b.inner : b.full);
  const show = state.parse.tlShow || 'both';
  // 번역은 '괄호 안 글자' 꾸미기를 받지 않음 (꾸미기 › 서체 › 번역에서 따로)
  const tlHtml = (t) => fmt(strip ? t.inner : t.full);
  let html;
  if (b.tl && show === 'tl') {
    // 번역만: 원문(외국어)을 빼고 번역을 본문 크기로
    html = b.tl.map(tlHtml).join('\n');
  } else {
    html = wrapParens(inner);
    // 번역 줄: 원문 아래 줄에 (말풍선 안 기호는 '기호 숨기기'를 따름)
    if (b.tl && show === 'both') b.tl.forEach((t, i) => { html += `<span class="tl${i ? '' : ' tl-first'}">${tlHtml(t)}</span>`; });
  }
  const bub = h('div', { class: 'bubble', html });
  const ov = state.overrides[b.key] || {};
  if (ov.img) {
    const box = h('span', { class: 'bimg-box', 'data-key': b.key }, h('img', { src: ov.img, alt: '', draggable: 'false' }), h('span', { class: 'stk-ui rs-handle', title: '끌어서 크기 조절' }));
    box.style.width = `${ov.imgW || 180}px`;
    bub.prepend(box);
    if (!(strip ? b.inner : b.full).trim()) bub.classList.add('img-only');
  }
  // 말풍선 옆 작은 글자: 숫자(1) · 읽음 · 시간 — 메신저처럼 말풍선 안쪽 아래에
  if (ov.count || ov.time) {
    const meta = h('span', { class: 'b-meta' },
      ov.count ? h('b', { class: 'b-cnt' }, ov.count) : null,
      ov.time ? h('span', { class: 'b-time' }, ov.time) : null);
    body.append(h('div', { class: 'b-line' }, bub, meta));
  } else body.append(bub);
  msg.append(body);
  return msg;
}

/* '이름 맞춤: 대사 글자' — 말풍선 안쪽 여백 + 테두리만큼 이름을 들여서 대사 첫 글자와 줄을 맞춤 (모양마다 여백이 달라 실제 값을 잼) */
function alignSideNames(card) {
  const sc = card.getBoundingClientRect().width / (card.offsetWidth || 1) || 1;
  const rg = document.createRange();
  const firstLine = (el) => {
    const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.data.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP) });
    const t = tw.nextNode(); if (!t) return null;
    rg.selectNodeContents(t);
    return [...rg.getClientRects()].find((r) => r.width > 0.5 && r.height > 0.5) || null;
  };
  card.querySelectorAll('.msg.name-side:not(.msg-cont):not(.msg-center)').forEach((m) => {
    const nm = m.querySelector('.msg-body > .name'), bub = m.querySelector('.bubble');
    if (!nm || !bub) return;
    nm.style.removeProperty('padding-top');
    const pad = parseFloat(getComputedStyle(nm).paddingTop) || 0;
    let d;
    if (m.classList.contains('name-top')) d = bub.getBoundingClientRect().top - nm.getBoundingClientRect().top;
    else {
      const n = firstLine(nm), t = firstLine(bub);
      if (!n || !t) return;
      d = (t.top + t.bottom) / 2 - (n.top + n.bottom) / 2;
    }
    if (Math.abs(d) < 0.5) return;
    nm.style.setProperty('padding-top', `${Math.max(0, pad + d / sc).toFixed(1)}px`, 'important');
  });
}
function alignNames(card) {
  card.querySelectorAll('.msg:not(.name-side):not(.msg-center)').forEach((m) => {
    const nm = m.querySelector('.msg-body > .name'), bub = m.querySelector('.bubble');
    if (!nm || !bub) return;
    const cs = getComputedStyle(bub);
    const right = m.classList.contains('msg-right');
    const inset = parseFloat(right ? cs.paddingRight : cs.paddingLeft) + parseFloat(right ? cs.borderRightWidth : cs.borderLeftWidth);
    const off = bub.getBoundingClientRect()[right ? 'right' : 'left'] - m.querySelector('.msg-body').getBoundingClientRect()[right ? 'right' : 'left'];
    const sc = card.getBoundingClientRect().width / (card.offsetWidth || 1) || 1;
    const px = `${(inset + (right ? -off : off) / sc).toFixed(1)}px`;
    if (right) nm.style.marginRight = px; else nm.style.marginLeft = px;
  });
}
/* 한글 자간 상한: 영문 대문자에 맞춘 넓은 자간(스킨 등)이 한글에 그대로 쓰이면 음절이 흩어져 보임
   → 한글이 들어간 제목 · 이름 · 출처 · 상자 글자는 자간을 적당한 값까지만 */
const HANGUL = /[가-힣]/;
function clampHangulTracking(card) {
  const cap = (el, max) => {
    if (!el || !HANGUL.test(el.textContent || '')) return;
    el.style.letterSpacing = '';
    const c = getComputedStyle(el);
    const fs = parseFloat(c.fontSize) || 16;
    const ls = c.letterSpacing === 'normal' ? 0 : parseFloat(c.letterSpacing) / fs;
    if (ls <= max + 0.005) return;
    el.style.letterSpacing = `${max}em`;
    // 넓은 자간을 메우려고 넣은 왼쪽 여백(가운데 맞춤 보정)도 같이 줄임
    const pl = parseFloat(c.paddingLeft) / fs;
    if (pl > 0 && Math.abs(pl - ls) < 0.03) el.style.paddingLeft = `${max}em`;
  };
  cap(card.querySelector(':scope > .card-title'), 0.1);
  cap(card.querySelector(':scope > .card-title .card-sub'), 0.06);
  card.querySelectorAll('.msg .name').forEach((el) => cap(el, 0.06));
  card.querySelectorAll('.card-footer .credit-work, .card-footer .credit-author').forEach((el) => cap(el, 0.1));
  card.querySelectorAll('.hbox .hb-root *').forEach((el) => {
    if ([...el.childNodes].some((n) => n.nodeType === 3 && HANGUL.test(n.data))) cap(el, 0.1);
  });
}
/* =========================================================
   오타 알림: 미리보기에만 물결 밑줄 (저장 이미지에는 안 나옴)
   - 서식 기호가 글자로 남은 곳(* ** == __ [[ ]] {{ }})
   - 문장 부호 · 띄어쓰기 실수 (., · 두 칸 띄움 · 쉼표 뒤 붙여 씀 …)
   - 짝이 안 맞는 괄호 · 따옴표
   - 흔한 맞춤법 실수 (말투로 일부러 쓴 경우는 '이대로 둘게요')
   ========================================================= */
const TYPO_WORDS = [
  ['됬', '됐'], ['됀', '된'], ['됄', '될'], ['돼었', '되었'], ['돼어', '되어'], ['몇일', '며칠'], ['몇 일', '며칠'], ['금새', '금세'],
  ['어떻해', '어떡해'], ['어떻할', '어떡할'], ['왠일', '웬일'], ['왠걸', '웬걸'], ['웬지', '왠지'], ['왠만', '웬만'],
  ['설겆이', '설거지'], ['일일히', '일일이'], ['깨끗히', '깨끗이'], ['곰곰히', '곰곰이'], ['오랫만', '오랜만'], ['오랜동안', '오랫동안'], ['희안', '희한'],
  ['어의없', '어이없'], ['역활', '역할'], ['되요', '돼요'], ['되서', '돼서'], ['안되요', '안 돼요'], ['뵈요', '봬요'], ['구지', '굳이'],
  ['어짜피', '어차피'], ['걸맞는', '걸맞은'], ['알맞는', '알맞은'], ['않되', '안 되'], ['않돼', '안 돼'], ['않해', '안 해'], ['않하', '안 하'],
  ['닥달', '닦달'], ['애띤', '앳된'], ['얼만큼', '얼마큼'], ['눈쌀', '눈살'], ['뒤치닥거리', '뒤치다꺼리'], ['귀뜸', '귀띔'], ['바꼈', '바뀌었'],
  ['내노라', '내로라'], ['단언컨데', '단언컨대'], ['요컨데', '요컨대'], ['숫가락', '숟가락'], ['그리고나서', '그러고 나서'], ['갯수', '개수'],
  ['촛점', '초점'], ['윗층', '위층'], ['윗쪽', '위쪽'], ['아랫쪽', '아래쪽'], ['설레임', '설렘'], ['헤메', '헤매'], ['메세지', '메시지'],
  ['어줍잖', '어쭙잖'], ['들어나', '드러나'],
];
// 문장 부호 · 띄어쓰기 [정규식, 고칠 말(함수 · 없으면 직접 확인), 설명]
const TYPO_PUNCT = [
  [/[.,?!][.,](?<!\.\.)|,[?!]|(?<!\.)\.[?!]/g, null, '문장 부호가 겹쳤어요. 하나만 남겨 주세요.'],
  [/(?<!\.)\.\.(?!\.)/g, () => '...', '말줄임표는 ‘...’이나 ‘…’로 써요.'],
  [/ {2,}/g, () => ' ', '두 칸 이상 띄어 썼어요.'],
  [/(?<=\S) (?=[,.?!](?!\.))/g, () => '', '문장 부호 앞에는 띄어 쓰지 않아요.'],
  [/,(?=[가-힣A-Za-z])/g, () => ', ', '쉼표 뒤는 한 칸 띄어 써요.'],
  [/(?<=[가-힣])[.?!](?=[가-힣])/g, (w) => w + ' ', '문장이 끝난 뒤는 한 칸 띄어 써요.'],
  [/(?<=^|\s)([가-힣]{2,})\s+\1(?=[\s.,!?…]|$)/g, (w) => w.split(/\s+/)[0], '같은 낱말이 두 번 이어졌어요.'],
  [/되(?=[.!?…"”'’]|$)/g, () => '돼', '문장 끝의 ‘되’는 ‘돼’로 써요. (예: 안 돼.)'],
  [/왠(?= )/g, () => '웬', '‘어찌 된’이라는 뜻이면 ‘웬’이에요. (예: 웬 사람)'],
];
const PAIRS = [['“', '”'], ['‘', '’'], ['(', ')'], ['（', '）'], ['「', '」'], ['『', '』'], ['[', ']'], ['《', '》'], ['〈', '〉']];
const hasRieul = (ch) => { const c = ch.charCodeAt(0) - 0xac00; return c >= 0 && c < 11172 && c % 28 === 8; };
function typoListMatches(text) {
  const out = [];
  const ign = new Set(state.typoIgnore || []);
  const add = (i, len, fix, kind, note, rule) => { const w = text.slice(i, i + len); if (!ign.has(w)) out.push({ i, len, w, fix, kind, note, rule }); };
  // 남은 서식 기호 (물결 '~~'은 말끝 늘임으로 흔히 써서 뺌)
  for (const m of text.matchAll(/\*{1,3}|={2,}|_{2,}|\[\[|\]\]|\{\{|\}\}/g)) add(m.index, m[0].length, '', 'mark', `‘${m[0]}’ 기호가 글자 그대로 보여요. 짝이 빠졌거나 하나 더 들어갔는지 확인해 주세요.`);
  // ㄹ께 → ㄹ게 (할께 · 갈께요), ㄹ꺼 → ㄹ 거 (할꺼야)
  for (const m of text.matchAll(/([가-힣])께(?=요|[\s.,!?~…'"’”」』)]|$)/g)) if (hasRieul(m[1])) add(m.index, 2, m[1] + '게', 'word');
  for (const m of text.matchAll(/([가-힣])꺼(?=야|예요|에요|다|지|라|면|든|니|[\s.,!?~…'"’”」』)]|$)/g)) if (hasRieul(m[1])) add(m.index, 2, m[1] + ' 거', 'word');
  for (const [w, fix, note] of TYPO_WORDS) {
    let i = text.indexOf(w);
    while (i !== -1) { add(i, w.length, fix, 'word', note); i = text.indexOf(w, i + w.length); }
  }
  TYPO_PUNCT.forEach(([re, fixFn, note], ri) => {
    for (const m of text.matchAll(re)) add(m.index, m[0].length, fixFn ? fixFn(m[0]) : '', fixFn ? 'word' : 'mark', note, ri);
  });
  // 짝이 안 맞는 괄호 · 따옴표
  const stack = [];
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const op = PAIRS.findIndex(([o]) => o === ch), cl = PAIRS.findIndex(([, c]) => c === ch);
    if (op >= 0 && !(ch === '‘' && /\w/.test(text[i - 1] || ''))) stack.push([op, i]);
    else if (cl >= 0) {
      const top = stack[stack.length - 1];
      if (top && top[0] === cl) stack.pop();
      // 짝 없는 닫는 기호 (영어 축약 Desmond’s · 번호 1) · 이모티콘 :) 은 뺌)
      else if (!(ch === '’' && /\w/.test(text[i - 1] || '')) && !(ch === ')' && /[\d:;^>ㅅ]/.test(text[i - 1] || ''))) add(i, 1, '', 'mark', `‘${ch}’의 여는 짝이 없어요.`);
    }
  }
  stack.forEach(([k, i]) => add(i, 1, '', 'mark', `‘${PAIRS[k][0]}’의 닫는 짝 ‘${PAIRS[k][1]}’이 없어요.`));
  const dq = [...text.matchAll(/"/g)];
  if (dq.length % 2) add(dq[dq.length - 1].index, 1, '', 'mark', '큰따옴표(")의 짝이 맞지 않아요.');
  // 겹치는 것은 앞의 하나만
  out.sort((a, b) => a.i - b.i || b.len - a.len);
  return out.filter((m, k) => !out.slice(0, k).some((x) => m.i < x.i + x.len && x.i < m.i + m.len));
}

/* ---------- 맞춤법 정밀 검사 (사전) ----------
   버튼을 누를 때만 워커에서 사전을 불러와 미리보기 글을 검사 · 끄면 워커를 닫아 평소 속도로 */
const spell = { on: false, ready: false, worker: null, cache: new Map(), pending: new Set(), busy: false, btn: null };
// 사전에 없어도 흔히 맞게 쓰는 말 · 말투
const SPELL_OK = /^(어떡|그치|그쵸|뭐래|냅둬|냅두|암튼|근데|걍|첨|맘|뭔|쟤|얘|걔|헐|대박)/;
function spellSkip(w) {
  if (SPELL_OK.test(w) || (state.typoIgnore || []).includes(w)) return true;
  // 캐릭터 이름 · 보일 이름 · 별명 (+ 조사: 닝은 · 데즈먼드에게)
  for (const c of state.chars) for (const n of [c.name, c.display, ...(c.aliases || [])]) {
    const t = (n || '').trim();
    if (t && (w === t || (w.startsWith(t) && w.length - t.length <= 3))) return true;
  }
  return false;
}
function spellPaint() {
  const b = spell.btn;
  if (!b) return;
  b.classList.toggle('on', spell.on);
  b.classList.toggle('loading', spell.on && !spell.ready);
  b.querySelector('span').textContent = !spell.on ? '정밀 검사' : spell.ready ? '정밀 검사 끄기' : '사전 준비 중…';
  b.title = !spell.on ? '맞춤법 정밀 검사: 사전으로 미리보기 글을 검사해요 (누를 때만 사전을 불러와요)' : '정밀 검사를 끄고 사전을 내려놓아요';
}
function spellRefresh() { $$('#stage .card').forEach((c) => { unmarkTypos(c); markTypos(c); }); }
function spellFlush() {
  if (!spell.ready || spell.busy || !spell.pending.size) return;
  const words = [...spell.pending].slice(0, 400);
  words.forEach((x) => spell.pending.delete(x));
  spell.busy = true;
  spell.worker.postMessage({ type: 'check', words });
}
function spellStop() {
  if (spell.worker) spell.worker.terminate();
  Object.assign(spell, { on: false, ready: false, worker: null, busy: false });
  spell.cache.clear(); spell.pending.clear();
  spellPaint(); spellRefresh();
}
function spellStart() {
  if (spell.on) return;
  let w;
  try { w = new Worker('vendor/spell-worker.js?v=1'); } catch (e) { toast('이 브라우저에서는 정밀 검사를 쓸 수 없어요'); return; }
  Object.assign(spell, { on: true, ready: false, worker: w, busy: false });
  spellPaint();
  w.onmessage = (e) => {
    if (w !== spell.worker) return;
    const m = e.data;
    if (m.type === 'ready') { spell.ready = true; spellPaint(); spellRefresh(); spellFlush(); toast('맞춤법 사전을 준비했어요 · 점선 밑줄은 사전에 없는 말이에요', null, 3200); }
    else if (m.type === 'error') { spellStop(); toast('맞춤법 사전을 불러오지 못했어요. 인터넷 연결을 확인해 주세요'); }
    else if (m.type === 'result') {
      for (const [k, v] of Object.entries(m.res)) spell.cache.set(k, v);
      spell.busy = false;
      if (Object.values(m.res).some(Boolean)) spellRefresh();
      spellFlush();
    }
  };
  w.onerror = () => { if (w === spell.worker) { spellStop(); toast('맞춤법 사전을 불러오지 못했어요'); } };
  w.postMessage({ type: 'init' });
  toast('맞춤법 사전을 불러오고 있어요 · 휴대폰은 몇 초 걸려요', null, 3200);
}
// 목록 · 문장 부호 · 짝 검사(늘 켜짐) + 정밀 검사(사전, 켰을 때만) · 겹치면 목록 쪽을 남김
function typoMatches(text) {
  const list = state.typoCheck === false ? [] : typoListMatches(text);
  if (!spell.ready) return list;
  const ign = new Set(state.typoIgnore || []);
  const dict = [];
  for (const m of text.matchAll(/[가-힣]+/g)) {
    const w = m[0];
    if (w.length < 2 || spellSkip(w)) continue;
    if (!spell.cache.has(w)) { spell.pending.add(w); continue; }
    const r = spell.cache.get(w);
    if (r && !ign.has(w)) dict.push({ i: m.index, len: w.length, w, fix: r[0] || '', kind: 'dict', sugg: r, note: '사전에 없는 말이에요. 이름이나 일부러 쓴 말투라면 그대로 두세요.' });
  }
  return [...list, ...dict.filter((d) => !list.some((x) => d.i < x.i + x.len && x.i < d.i + d.len))].sort((a, b) => a.i - b.i);
}
// 덩어리(문단 · 말풍선) 글 전체로 찾고, 한 글자 조각 안에 든 것만 밑줄 (굵게 · 기울임을 넘나드는 것은 건너뜀)
function markTypos(card) {
  if (state.typoCheck === false && !spell.ready) return;
  card.querySelectorAll('.card-title, .narr, .bubble, .tbl-wrap td, .tbl-wrap th, .fn-list li').forEach((root) => {
    // 각주 표시(* † ◆ …)는 맞춤법 · 기호 짝 검사에서 뺌
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement && n.parentElement.closest('.fn-ref, .fn-n, .mz') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
    const nodes = []; let full = '';
    while (tw.nextNode()) { nodes.push([tw.currentNode, full.length]); full += tw.currentNode.data; }
    const ms = typoMatches(full);
    if (!ms.length) return;
    nodes.forEach(([n, start]) => {
      const end = start + n.data.length;
      const mine = ms.filter((m) => m.i >= start && m.i + m.len <= end);
      if (!mine.length) return;
      const frag = document.createDocumentFragment();
      let at = 0;
      mine.forEach((m) => {
        const a = m.i - start;
        if (a > at) frag.append(n.data.slice(at, a));
        // 앞뒤 몇 글자를 같이 넣어 창에서 '요,가자 → 요, 가자'처럼 보여 줌 · 한두 글자 기호는 칸으로 눈에 띄게
        frag.append(h('span', { class: 'typo-hint' + (m.kind === 'dict' ? ' typo-dict' : m.len <= 2 && !/[가-힣]/.test(m.w) ? ' typo-sym' : ''), 'data-sugg': (m.sugg || []).join('|'), 'data-w': m.w, 'data-fix': m.fix, 'data-kind': m.kind, 'data-note': m.note || '',
          'data-rule': m.rule ?? '', 'data-pre': full.slice(Math.max(0, m.i - 4), m.i), 'data-post': full.slice(m.i + m.len, m.i + m.len + 4) }, m.w));
        at = a + m.len;
      });
      if (at < n.data.length) frag.append(n.data.slice(at));
      n.replaceWith(frag);
    });
  });  spellFlush();
}
function unmarkTypos(card) {
  card.querySelectorAll('.typo-hint').forEach((el) => el.replaceWith(el.textContent));
  card.normalize();
}
// 입력창에서 그 글자를 찾아 고르기 (미리보기 글자 앞 몇 글자로 가장 가까운 자리)
function selectInSource(word, ctx) {
  const t = src.value;
  let at = ctx ? t.indexOf(ctx) : -1;
  at = at >= 0 ? t.indexOf(word, at) : t.indexOf(word);
  if (at < 0) return false;
  setPane('text', true);
  src.focus(); src.setSelectionRange(at, at + word.length);
  const lh = parseFloat(getComputedStyle(src).lineHeight) || 20;
  src.scrollTop = Math.max(0, t.slice(0, at).split('\n').length * lh - src.clientHeight / 2);
  return true;
}
const showWs = (t) => t.replace(/ /g, '␣');
function openTypoPop(el) {
  const { w, fix, kind, note } = el.dataset;
  const pre = el.dataset.pre || '', post = el.dataset.post || '';
  const rule = el.dataset.rule === '' || el.dataset.rule == null ? null : TYPO_PUNCT[+el.dataset.rule];
  const ignore = () => { state.typoIgnore = [...new Set([...(state.typoIgnore || []), w])]; closePop(); changed(); toast(`‘${showWs(w)}’은(는) 이제 표시하지 않아요`, { label: '되돌리기', fn: undo }); };
  // 입력창에서 이 자리: 앞 글자 + 오타, 없으면 오타 + 뒤 글자, 그래도 없으면 첫 자리
  const findHere = (t) => {
    let at = pre ? t.indexOf(pre + w) : -1;
    if (at >= 0) return at + pre.length;
    at = post ? t.indexOf(w + post) : -1;
    return at >= 0 ? at : t.indexOf(w);
  };
  const look = h('button', { type: 'button', class: kind === 'mark' ? 'btn btn-primary btn-sm' : 'link-btn', onclick: () => {
    closePop();
    const at = findHere(src.value);
    if (at < 0) { toast('입력창에서 찾지 못했어요'); return; }
    setPane('text', true); src.focus(); src.setSelectionRange(at, at + w.length);
    const lh = parseFloat(getComputedStyle(src).lineHeight) || 20;
    src.scrollTop = Math.max(0, src.value.slice(0, at).split('\n').length * lh - src.clientHeight / 2);
  } }, '입력창에서 보기');
  const apply = (next, msg) => { commit(); src.value = next; state.text = src.value; changed(); commit(); closePop(); toast(msg, { label: '되돌리기', fn: undo }); };
  const fixHere = (to = fix) => {
    const t = src.value, at = findHere(t);
    if (at < 0) { toast('입력창에서 찾지 못했어요'); return; }
    apply(t.slice(0, at) + to + t.slice(at + w.length), '고쳤어요');
  };
  // 모두 고치기: 문장 부호 규칙은 같은 종류의 실수만 (쉼표 전체를 바꾸지 않게), 낱말은 같은 낱말 전부
  const allRe = rule ? new RegExp(rule[0].source, 'gm') : null;
  const count = rule ? [...src.value.matchAll(allRe)].length : src.value.split(w).length - 1;
  const fixAll = () => apply(rule ? src.value.replace(allRe, (m) => rule[1](m)) : src.value.split(w).join(fix), `${count}곳을 고쳤어요`);
  const ctx = (mid, cls) => h('span', {}, pre, h(cls, {}, showWs(mid) || '∅'), post);
  const sugg = (el.dataset.sugg || '').split('|').filter(Boolean);
  const body = kind === 'dict'
    ? [h('p', { class: 'typo-fix' }, ctx(w, 'mark')),
      h('p', { class: 'pop-note', style: 'margin:0 2px 10px' }, note),
      sugg.length ? h('div', { class: 'typo-sugg' }, h('span', {}, '이렇게 고칠까요?'), ...sugg.map((x) => h('button', { type: 'button', class: 'btn btn-sm', onclick: () => fixHere(x) }, x)))
        : h('p', { class: 'pop-note', style: 'margin:0 2px 10px' }, '사전에서 고칠 말을 찾지 못했어요.'),
      h('div', { class: 'pop-foot' }, h('button', { type: 'button', class: 'link-btn muted', onclick: ignore }, '이대로 둘게요'), h('button', { type: 'button', class: 'link-btn', onclick: () => look.click() }, '입력창에서 보기'))]
    : kind === 'mark'
    ? [h('p', { class: 'typo-fix' }, ctx(w, 'mark')),
      h('p', { class: 'pop-note', style: 'margin:0 2px 10px' }, note || `‘${w}’를 확인해 주세요.`),
      h('div', { class: 'pop-foot' }, h('button', { type: 'button', class: 'link-btn muted', onclick: ignore }, '이대로 둘게요'), look)]
    : [h('p', { class: 'typo-fix' }, ctx(w, 's'), h('span', { class: 'typo-arrow' }, ' → '), ctx(fix, 'b')),
      note ? h('p', { class: 'pop-note', style: 'margin:0 2px 8px' }, note) : null,
      h('div', { class: 'pop-foot' },
        h('div', {}, h('button', { type: 'button', class: 'link-btn muted', onclick: ignore }, '이대로 둘게요'), look),
        count > 1
          ? h('div', { class: 'typo-btns' },
            h('button', { type: 'button', class: 'btn btn-sm', onclick: () => fixHere() }, '여기만'),
            h('button', { type: 'button', class: 'btn btn-primary btn-sm', onclick: fixAll }, `${count}곳 모두`))
          : h('button', { type: 'button', class: 'btn btn-primary btn-sm', onclick: () => fixHere() }, '고치기'))];
  openPop(h('div', { class: 'typo-pop' }, h('div', { class: 'pop-title' }, '오타인가요?'), ...body), el);
}

/* 트위터 헤더: 1500×500 (가로 750 × 저장 2x)
   - 위 · 아래 55px씩은 앱 · 웹 상태 표시줄 등에 가려지고, 왼쪽 아래(가로 약 38~442 · 세로 268~500px)는 프로필 사진에 가려짐
   - 처음 고를 때만 알맞은 여백 · 정렬로 맞춰 주고, 그다음은 사용자가 자유롭게 바꿈 */
// 트위터 헤더(1500×500)에서 실제로 가려지는 곳 · 비율(가로는 너비 기준, 세로는 높이 기준) · 실제 화면 캡처로 잰 값
// 앱(아이폰 16e) · 웹(새 프로필 화면): 헤더 칸이 약 2.5:1이라 3:1 그림을 꽉 채우면서 양옆이 8~9%씩 잘림
const TW_GUIDE = {
  crop: 0.09,
  web: { crop: 0.09, profile: { l: 0.1, w: 0.188, t: 0.719 } },
  app: {
    crop: 0.082,
    profile: { l: 0.101, w: 0.173, t: 0.897 },
    buttons: [{ l: 0.116, w: 0.087 }, { l: 0.699, w: 0.087 }, { l: 0.801, w: 0.087 }], btnTop: 0.353,
    status: [{ l: 0.16, r: 0.279 }, { l: 0.696, r: 0.864 }], statusTop: 0.107, statusBottom: 0.235,
  },
};
function applyTwitterHeader() {
  commit();
  const c = state.canvas;
  c.width = 750; c.scale = 2;
  c.valign = 'center'; c.fit = true; c.twGuide = true;
  // 웹 프로필 사진 · 앱 양옆 잘림 · 앱 버튼을 모두 피하는 가운데 자리 (너비 750 기준)
  c.padSides = { on: true, t: 40, b: 40, l: 200, r: 230 };
  changed(); commit(); buildFields();
  toast('트위터 헤더(1500×500)로 맞췄어요 · 빨강은 웹, 파랑은 앱에서 가려지는 곳이에요', { label: '되돌리기', fn: undo }, 4200);
}
function twitterGuide() {
  const g = TW_GUIDE, a = g.app;
  const look = state.canvas.twLook || 'guide'; // guide: 가려지는 곳 모두 · web / app: 그 화면에서 보이는 모습
  const pct = (v) => `${(v * 100).toFixed(2)}%`;
  // 동그라미: 너비 기준 지름 → 높이는 3배(3:1이라)
  const circle = (cls, l, w, t, label) => h('div', { class: `tw-circle ${cls}`, style: `left:${pct(l)};width:${pct(w)};top:${pct(t)};height:${pct(w * 3)}` }, label ? h('span', {}, label) : null);
  const crop = (w, label) => [
    h('div', { class: 'tw-crop', style: `left:0;width:${pct(w)}` }, label ? h('span', {}, label) : null),
    h('div', { class: 'tw-crop', style: `right:0;width:${pct(w)}` })];
  if (look === 'web') {
    return h('div', { class: 'tw-guide tw-real', 'aria-hidden': 'true' },
      ...crop(g.web.crop, ''),
      circle('tw-avatar', g.web.profile.l, g.web.profile.w, g.web.profile.t, ''),
      h('div', { class: 'tw-legend' }, '웹에서 보이는 모습 · 화면 너비에 따라 조금 달라요'));
  }
  if (look === 'app') {
    return h('div', { class: 'tw-guide tw-real', 'aria-hidden': 'true' },
      ...crop(a.crop, ''),
      ...a.status.map((x, i) => h('div', { class: 'tw-sbar' + (i ? ' tw-sbar-r' : ''), style: `left:${pct(x.l)};width:${pct(x.r - x.l)};top:${pct(a.statusTop)};height:${pct(a.statusBottom - a.statusTop)}` }, i ? '▂▄▆ 100' : '9:41')),
      ...a.buttons.map((b) => circle('tw-btn', b.l, b.w, a.btnTop, '')),
      circle('tw-avatar', a.profile.l, a.profile.w, a.profile.t, ''),
      h('div', { class: 'tw-legend' }, '휴대폰 앱에서 보이는 모습 · 아이폰 기준'));
  }
  return h('div', { class: 'tw-guide', 'aria-hidden': 'true' },
    ...crop(g.crop, '앱 · 웹에서 잘림'),
    ...a.status.map((x, i) => h('div', { class: 'tw-status', style: `left:${pct(x.l)};width:${pct(x.r - x.l)};top:0;height:${pct(a.statusBottom)}` }, h('span', {}, i ? '휴대폰 배터리' : '휴대폰 시계'))),
    ...a.buttons.map((b, i) => circle('tw-app', b.l, b.w, a.btnTop, i === 1 ? '앱 버튼' : '')),
    circle('tw-app', a.profile.l, a.profile.w, a.profile.t, ''),
    circle('tw-web', g.web.profile.l, g.web.profile.w, g.web.profile.t, '웹 프로필'),
    h('div', { class: 'tw-legend' }, h('b', { class: 'tw-web' }, '웹'), ' · ', h('b', { class: 'tw-app' }, '앱'), '에서 가려지는 곳 · 저장 이미지엔 안 나와요'));
}

function ratioHeight(W) {
  const r = state.canvas.ratio;
  if (r === 'auto') return 0;
  const [a, b] = r.split(':').map(Number);
  return Math.round((W * b) / a);
}

function newPage(idx, W, H) {
  const card = h('div', { class: 'card' + (H ? '' : ' auto-h') + (state.typo.cols && state.typo.cols.on ? ' cols' : '') + (state.typo.indentOn ? ' para-indent' + (state.typo.indentWhere === 'cont' ? '' : ' indent-all') : '') });
  card.style.width = W + 'px';
  if (H) card.style.height = H + 'px';
  card.append(h('div', { class: 'card-overlay' }));
  if (state.canvas.ratio === '3:1' && state.canvas.twGuide !== false) card.append(twitterGuide());
  // HTML 배경이 있을 때만 그림 자리를 만듦 (빈 <img>는 이미지 저장을 실패시킴)
  const useHtml = !!bgCode().trim();
  const bgImg = useHtml ? h('img', { class: 'card-htmlbg', alt: '', hidden: true, 'aria-hidden': 'true' }) : null;
  const topImg = useHtml ? h('img', { class: 'card-htmltop', alt: '', hidden: true, 'aria-hidden': 'true' }) : null;
  if (bgImg) card.append(bgImg);
  if (idx === 0 && state.head.quoteMark) card.append(h('div', { class: 'quote-mark', 'aria-hidden': 'true' }, '“'));
  const subT = (state.subtitle || '').trim();
  if (idx === 0 && (state.title.trim() || subT) && !(bgCode() && bgHasTitle())) {
    const t = h('h2', { class: 'card-title' + (state.title.trim() ? '' : ' sub-only'), html: state.title.trim() ? fmt(state.title) : '' });
    // 소제목은 늘 제목 아래 줄 (스킨이 배지처럼 inline-block으로 꾸며도 제목 옆에 붙지 않게)
    if (subT) t.append(h('span', { class: 'card-sub-line' }, h('span', { class: 'card-sub', html: fmt(subT) })));
    card.append(t);
  }
  const safe = bgCode() ? bgSafeArea() : null;
  const bp = bgCode() && state.bgPad && state.bgPad.on ? state.bgPad : null;
  if (bp) {
    // 글 자리 여백을 직접 맞춘 경우 (배경이 정한 자리보다 우선)
    card.style.padding = `${bp.t}px ${bp.r}px ${bp.b}px ${bp.l}px`;
    if (!H && safe && safe.minH) card.style.minHeight = `${Math.round((safe.minH * W) / 100)}px`;
  } else if (safe) {
    // 배경이 정한 글 자리 + '바깥 여백'을 기본값(40px)보다 늘리거나 줄인 만큼 더함
    const extra = (state.canvas.pad ?? 40) - 40;
    const px = (v) => `${Math.max(0, Math.round((v * W) / 100 + extra))}px`;
    card.style.padding = `${px(safe.t)} ${px(safe.r)} ${px(safe.b)} ${px(safe.l)}`;
    if (!H && safe.minH) card.style.minHeight = px(safe.minH);
  }
  const content = h('div', { class: 'card-content' });
  const flow = h('div', { class: 'flow' });
  content.append(flow);
  card.append(content);
  // HTML 배경이 출처 · 제작자를 직접 보여 주면 카드 아래쪽 출처 줄은 생략
  const bgCredit = !bgOwnText() && /\{\{\s*(출처|credit|제작자|creator)\s*\}\}/i.test(bgCode());
  const work = bgCredit ? '' : (state.credit || '').trim(), author = bgCredit ? '' : (state.creator || '').trim();
  if (work || author || state.canvas.pageNum) {
    const foot = h('div', { class: 'card-footer' });
    const credit = h('div', { class: `credit credit-${state.head.creditLayout}` });
    if (work) credit.append(h('span', { class: 'credit-work', html: fmt(work) }));
    if (work && author && state.head.creditLayout === 'inline') credit.append(h('span', { class: 'credit-sep' }, ' · '));
    if (author) credit.append(h('span', { class: 'credit-author', html: fmt(author) }));
    foot.append(credit);
    if (state.canvas.pageNum) foot.append(h('span', { class: 'page-num' }, '0 / 0'));
    card.append(foot);
  }
  if (topImg) card.append(topImg);
  const label = h('div', { class: 'page-label' });
  const wrap = h('div', { class: 'page-wrap' }, label, card);
  return { wrap, card, content, flow, label, bgImg, topImg };
}

/* 문단이 페이지 끝에 걸리면 줄 단위로 나눠 다음 장으로 이어 붙임
   - 앞쪽에 2줄 미만만 남으면(외톨이 줄) 문단 전체를 넘김
   - 뒤쪽에 1줄만 넘어가면(과부 줄) 한 줄을 더 넘김 */
function balanceMarks(a, rest) {
  // 글자색 구간이 열린 채 잘리면 앞 조각은 닫고 뒤 조각은 같은 색으로 다시 엶
  const opens = [...a.matchAll(/\[\[(#[0-9a-fA-F]{3,8}|@[^|\]\n]+)\|/g)];
  const closes = (a.match(/\]\]/g) || []).length;
  if (opens.length > closes) { const c = opens[opens.length - 1][1]; a += ']]'; rest = `[[${c}|` + rest; }
  for (const m of ['**', '__', '~~', '==']) {
    if ((a.split(m).length - 1) % 2) { a += m; rest = m + rest; }
  }
  return [a, rest];
}
function splitParagraph(page, el, b, alone) {
  const tokens = b.text.split(/(\s+)/);
  if (tokens.length < 3) return null;
  const head = (k) => tokens.slice(0, k).join('').trimEnd();
  const tail = (k) => tokens.slice(k).join('').trimStart();
  const dc = el.classList.contains('dropcap');
  const put = (t) => { el.innerHTML = wrapParens(withDropcap(dc, fmt(t))); if (el._float) el.prepend(el._float); };
  const show = (k) => put(balanceMarks(head(k), tail(k))[0]);
  const fits = (k) => { show(k); return !overflows(page); };
  let lo = 0, hi = tokens.length - 1;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (fits(mid)) lo = mid; else hi = mid - 1;
  }
  if (lo === 0 || !tail(lo)) { put(b.text); return null; }
  show(lo);
  const lh = parseFloat(getComputedStyle(el).lineHeight) || 24;
  const lines = Math.round(el.offsetHeight / lh);
  if (lines < 2 && !alone) { put(b.text); return null; }
  // 과부 줄: 넘어갈 글이 한 줄도 안 되면 한 줄을 함께 넘김
  const restLen = tail(lo).length;
  const perLine = head(lo).length / Math.max(1, lines);
  if (lines >= 3 && restLen < perLine * 0.85) {
    const target = el.offsetHeight - lh + 1;
    let k = lo;
    while (k > 1) { k--; show(k); if (el.offsetHeight <= target) break; }
    lo = k;
    show(lo);
  }
  const [a, rest] = balanceMarks(head(lo), tail(lo));
  put(a);
  return rest;
}

/* 각주 목록 (장 아래 각주 · 글 끝 미주 공용) */
function fnList(keys) {
  const box = h('div', { class: 'fn-area' });
  const ol = h('ol', { class: 'fn-list' });
  keys.forEach((k) => ol.append(h('li', {}, h('span', { class: 'fn-n' }, fnLabel(FN.num.get(k))), h('span', { class: 'fn-t', html: fmt(FN.defs.get(k) || '') }))));
  box.append(ol);
  return box;
}
/* 이 장에 나온 각주 번호만 모아 장 아래에 */
function refreshFn(page) {
  const keys = [];
  page.flow.querySelectorAll('.fn-ref').forEach((x) => { const n = +x.dataset.fn; const k = [...FN.num].find(([, v]) => v === n); if (k && !keys.includes(k[0])) keys.push(k[0]); });
  if (page.fnEl) { page.fnEl.remove(); page.fnEl = null; }
  if (!keys.length) return;
  page.fnEl = fnList(keys);
  page.fnEl.classList.add('fn-page');
  page.content.append(page.fnEl);
  if (page.cols) page.flow.style.height = `${Math.max(40, page.content.clientHeight - page.fnEl.offsetHeight - 12)}px`;
}
const overflows = (p) => (p.cols ? p.flow.scrollWidth > p.flow.clientWidth + 1 || (p.fnEl && p.flow.offsetHeight + p.fnEl.offsetHeight + 12 > p.content.clientHeight + 0.5)
  : p.flow.offsetHeight + (p.fnEl ? p.fnEl.offsetHeight + 12 : 0) > p.content.clientHeight + 0.5);
const trimGaps = (flow) => {
  while (flow.lastElementChild && flow.lastElementChild.classList.contains('gap')) flow.lastElementChild.remove();
};

let renderQueued = false;
let exporting = false;      // 이미지를 만드는 동안에는 미리보기를 다시 그리지 않음 (만들던 카드가 바뀌지 않게)
let renderAfterExport = false;
function scheduleRender() {
  if (exporting) { renderAfterExport = true; return; }
  if (renderQueued) return;
  renderQueued = true;
  requestAnimationFrame(() => { renderQueued = false; if (exporting) { renderAfterExport = true; return; } render(); });
}

let lastStats = { bubbles: 0, pages: 1 };

/* ── 자유 배치 이미지 ── */
let selSticker = null;
function renderStickers(pages) {
  (state.stickers || []).forEach((st) => {
    const page = pages[Math.min(st.page || 0, pages.length - 1)];
    if (!page) return;
    const el = h('div', { class: `sticker layer-${st.layer || 'front'}${st.id === selSticker ? ' sel' : ''}`, 'data-sticker': st.id, title: '끌어서 옮기기 · 눌러서 그림자 · 테두리 · 자르기' },
      h('img', { src: st.src, alt: '', draggable: 'false' }),
      h('span', { class: 'stk-ui stk-handle', title: '끌어서 크기 조절' }),
      h('span', { class: 'stk-ui stk-rot', title: '끌어서 회전 (Shift: 15° 단위)', html: icon('rotate') }));
    placeSticker(el, st);
    if ((st.layer || 'front') === 'back') page.card.insertBefore(el, page.content);
    else page.card.append(el);
  });
}
/* ── 이미지 선택 시 위에 뜨는 작은 도구 막대: 그림자 · 테두리 · 자르기 · 설정 · 삭제 ── */
let selInline = null;
const imgBar = h('div', { class: 'img-bar', hidden: true, role: 'toolbar', 'aria-label': '이미지 도구' });
document.body.append(imgBar);
function selTarget() {
  if (selSticker) {
    const st = (state.stickers || []).find((x) => x.id === selSticker);
    const el = $(`#stage .sticker[data-sticker="${CSS.escape(selSticker)}"]`);
    if (st && el) return { kind: 'sticker', obj: st, el, box: el };
  }
  if (selInline) {
    const info = state.images[selInline];
    const el = $(`#stage .inline-img[data-img="${CSS.escape(selInline)}"]`);
    if (info && el) return { kind: 'inline', obj: info, el, box: el.querySelector('.img-box') || el };
  }
  return null;
}
function updSel(patch) {
  const t = selTarget();
  if (!t) return;
  if (t.kind === 'sticker') { Object.assign(t.obj, patch); placeSticker(t.el, t.obj); }
  else {
    state.images = { ...state.images, [selInline]: { ...state.images[selInline], ...patch } };
    const info = state.images[selInline];
    const im = t.el.querySelector('img');
    if (im) { im.style.filter = shadowFilter(info.sh); applyImgBorder(im, info); }
  }
  save(); commitSoon(); drawImgBar();
}
function selectImage(kind, id) {
  closePop();
  if (kind === 'inline') {
    selSticker = null; $$('#stage .sticker.sel').forEach((x) => x.classList.remove('sel'));
    selInline = id;
    $$('#stage .inline-img').forEach((x) => x.classList.toggle('sel', x.dataset.img === id));
  }
  showImgBar();
}
function deselectImage() {
  if (!selSticker && !selInline) return;
  selSticker = null; selInline = null;
  $$('#stage .sticker.sel, #stage .inline-img.sel').forEach((x) => x.classList.remove('sel'));
  imgBar.hidden = true;
}
function drawImgBar() {
  const t = selTarget();
  if (!t) { imgBar.hidden = true; return; }
  const o = t.obj;
  const btn = (ic, label, on, fn, cls = '') => h('button', { type: 'button', class: `ib-btn${on ? ' on' : ''}${cls}`, title: label, 'aria-pressed': on == null ? false : String(!!on), onclick: fn },
    h('span', { html: icon(ic) }), h('span', { class: 'ib-l' }, label));
  const panel = (title, ctl) => (ctl.classList.add('bare'), openPop(h('div', { 'aria-label': title }, ctl,
    h('div', { class: 'pop-foot' }, h('span'), h('button', { type: 'button', class: 'btn btn-primary btn-sm', onclick: closePop }, '완료'))), t.box, null, { beside: t.box }));
  imgBar.innerHTML = '';
  imgBar.append(
    btn('shadow', '그림자', o.sh && o.sh.on, () => {
      if (!(o.sh && o.sh.on)) updSel({ sh: { ...SHADOW_DEF, ...(o.sh || {}), on: true } });
      const tt = selTarget(); if (!tt) return;
      panel('그림자', shadowControls(() => selTarget() && selTarget().obj.sh, (v) => updSel({ sh: v })));
    }),
    btn('border', '테두리', o.bd && o.bd.on, () => {
      if (!(o.bd && o.bd.on)) updSel({ bd: { ...BORDER_DEF, ...(o.bd || {}), on: true } });
      panel('테두리', borderControls(() => selTarget() && selTarget().obj.bd, (v) => updSel({ bd: v })));
    }),
    btn('crop', '자르기', null, async () => {
      const src0 = o.src;
      const out = await cropImage(src0);
      if (out && out !== src0) { updSel({ src: out, round: lastCropShape === 'circle' }); changed(); commit(); }
    }),
    btn('wand', '배경 지우기', null, () => {
      const kind = t.kind;
      openBgRemove(t.box, o.src, (out, kw) => {
        commit();
        if (kind === 'sticker') { o.src = out; o.w = Math.max(20, Math.round((o.w || 200) * kw)); o.round = false; }
        else state.images = { ...state.images, [selInline]: { ...state.images[selInline], src: out, round: false } };
        changed(); commit();
        toast('배경을 지웠어요', { label: '되돌리기', fn: undo });
      });
    }),
    h('i', { class: 'ib-sep' }),
    btn('more', '설정', null, () => (t.kind === 'sticker' ? openStickerPop(t.el, o.id) : openInlineImagePop(t.el, selInline)), ' mo'),
    btn('trash', '삭제', null, () => {
      if (t.kind === 'sticker') state.stickers = state.stickers.filter((x) => x.id !== o.id);
      else removeImageToken(selInline);
      deselectImage(); closePop(); changed();
      toast('이미지를 지웠어요', { label: '되돌리기', fn: undo });
    }, ' danger mo'));
  placeImgBar();
}
function placeImgBar() {
  const t = selTarget();
  if (!t) { imgBar.hidden = true; return; }
  const r = t.el.getBoundingClientRect();
  const sr = $('#stage').getBoundingClientRect();
  if (r.bottom < sr.top || r.top > sr.bottom) { imgBar.hidden = true; return; }
  imgBar.hidden = false;
  const bw = imgBar.offsetWidth, bh = imgBar.offsetHeight;
  // 회전 손잡이와 겹치지 않게 자유 배치 이미지는 조금 더 위에
  const gap = t.kind === 'sticker' ? 50 : 10;
  let y = r.top - bh - gap;
  if (y < Math.max(8, sr.top)) y = r.bottom + 12;
  const x = Math.max(8, Math.min(r.left + r.width / 2 - bw / 2, innerWidth - bw - 8));
  imgBar.style.left = `${x}px`; imgBar.style.top = `${y}px`;
}
function showImgBar() { drawImgBar(); }
$('#stage').addEventListener('scroll', () => { if (!imgBar.hidden) placeImgBar(); }, { passive: true });
addEventListener('resize', () => { if (!imgBar.hidden) placeImgBar(); });
// 미리보기 밖(패널 등)을 누르면 선택 해제 (도구 막대 · 설정 창 · 자르기 창은 제외)
document.addEventListener('pointerdown', (e) => {
  if (e.target.closest('#stage, .img-bar, .pop, .modal')) return;
  deselectImage();
});

function placeSticker(el, st) {
  Object.assign(el.style, { left: `${st.x}px`, top: `${st.y}px`, width: `${st.w}px`, transform: `rotate(${st.rot || 0}deg)`, opacity: st.op ?? 1 });
  const im = el.querySelector('img');
  if (im) { im.style.filter = shadowFilter(st.sh, st.rot || 0); applyImgBorder(im, st); }
}

/* 이미지 그림자: { on, color, angle(0°=오른쪽 · 90°=아래), op(0~1), dist(px) } */
const SHADOW_DEF = { on: false, color: '#000000', angle: 90, op: 0.3, dist: 8 };
function shadowFilter(sh, rot = 0) {
  if (!sh || !sh.on) return '';
  const x = { ...SHADOW_DEF, ...sh };
  const m = /^#?([0-9a-f]{6})$/i.exec(x.color || '') || [0, '000000'];
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16));
  // 회전한 이미지도 그림자 방향은 화면 기준으로 유지
  const a = ((x.angle - rot) * Math.PI) / 180;
  const dx = +(Math.cos(a) * x.dist).toFixed(2), dy = +(Math.sin(a) * x.dist).toFixed(2);
  return `drop-shadow(${dx}px ${dy}px ${(x.dist * 1.2 + 3).toFixed(1)}px rgba(${r},${g},${b},${x.op}))`;
}
const SHADOW_COLORS = ['#000000', '#5b4636', '#2b3a55', '#7a2e3a', '#8a7f6a', '#ffffff'];
/** 그림자 켜기/끄기 · 색 · 각도 · 불투명도 · 거리 (켜면 아래 조절이 나타남) */
function shadowControls(getSh, setSh) {
  const wrap = h('div', { class: 'shadow-ctl' });
  const draw = () => {
    const sh = { ...SHADOW_DEF, ...(getSh() || {}) };
    wrap.innerHTML = '';
    const sw = h('input', { type: 'checkbox', class: 'switch', role: 'switch', checked: sh.on, 'aria-label': '그림자' });
    sw.addEventListener('change', () => { setSh({ ...sh, on: sw.checked }); draw(); });
    wrap.append(h('label', { class: 'pop-label row-top shadow-head' }, '그림자', sw));
    if (!sh.on) return;
    const colors = h('div', { class: 'shadow-colors' });
    SHADOW_COLORS.forEach((c) => {
      const b = h('button', { type: 'button', class: 'sc-dot' + (c.toLowerCase() === sh.color.toLowerCase() ? ' on' : ''), 'aria-label': c, title: c });
      b.style.background = c;
      b.addEventListener('click', () => { setSh({ ...sh, color: c }); draw(); });
      colors.append(b);
    });
    const nat = h('input', { type: 'color', class: 'sc-pick', value: sh.color, 'aria-label': '그림자 색 직접 고르기', title: '직접 고르기' });
    nat.addEventListener('input', () => setSh({ ...(getSh() || sh), on: true, color: nat.value }));
    colors.append(nat);
    wrap.append(h('div', { class: 'pop-label' }, '색'), colors, myPaletteRow(() => ({ ...SHADOW_DEF, ...(getSh() || {}) }).color, (c) => { setSh({ ...(getSh() || sh), on: true, color: c }); draw(); }));
    const mk = (label, k, min, max, step, unit, toV, fromV) => {
      const val = fromV(sh[k]);
      const out = h('output', {}, `${val}${unit}`);
      const sl = h('input', { type: 'range', class: 'slider', min, max, step, value: val });
      const pct = (v) => `${((v - min) / (max - min)) * 100}%`;
      sl.style.setProperty('--p', pct(val));
      sl.addEventListener('input', () => { out.textContent = `${sl.value}${unit}`; sl.style.setProperty('--p', pct(sl.value)); setSh({ ...(getSh() || sh), [k]: toV(+sl.value) }); });
      wrap.append(h('div', { class: 'pop-label row-top' }, label, out), sl);
    };
    const id = (v) => v;
    mk('각도', 'angle', 0, 360, 1, '°', id, id);
    mk('불투명도', 'op', 0, 100, 1, '%', (v) => v / 100, (v) => Math.round(v * 100));
    mk('거리', 'dist', 0, 40, 1, 'px', id, id);
  };
  draw();
  return wrap;
}

/* 이미지 테두리: { on, color, w(px) } — 원으로 자른 이미지는 동그랗게 */
const BORDER_DEF = { on: false, color: '#ffffff', w: 4 };
const BORDER_COLORS = ['#ffffff', '#000000', '#8a8f98', '#e9dcc6', '#f4b6c2', '#2b3a55'];
function applyImgBorder(im, info) {
  const bd = info && info.bd;
  if (bd && bd.on) {
    const x = { ...BORDER_DEF, ...bd };
    im.style.border = `${x.w}px solid ${x.color}`;
    im.style.boxSizing = 'border-box';
  } else { im.style.border = ''; }
  im.style.borderRadius = info && info.round ? '50%' : '';
}
function borderControls(getBd, setBd) {
  const wrap = h('div', { class: 'shadow-ctl' });
  const draw = () => {
    const bd = { ...BORDER_DEF, ...(getBd() || {}) };
    wrap.innerHTML = '';
    const sw = h('input', { type: 'checkbox', class: 'switch', role: 'switch', checked: bd.on, 'aria-label': '테두리' });
    sw.addEventListener('change', () => { setBd({ ...bd, on: sw.checked }); draw(); });
    wrap.append(h('label', { class: 'pop-label row-top shadow-head' }, '테두리', sw));
    if (!bd.on) return;
    const colors = h('div', { class: 'shadow-colors' });
    BORDER_COLORS.forEach((c) => {
      const b = h('button', { type: 'button', class: 'sc-dot' + (c.toLowerCase() === bd.color.toLowerCase() ? ' on' : ''), 'aria-label': c, title: c });
      b.style.background = c;
      b.addEventListener('click', () => { setBd({ ...bd, color: c }); draw(); });
      colors.append(b);
    });
    const nat = h('input', { type: 'color', class: 'sc-pick', value: bd.color, 'aria-label': '테두리 색 직접 고르기', title: '직접 고르기' });
    nat.addEventListener('input', () => setBd({ ...(getBd() || bd), on: true, color: nat.value }));
    colors.append(nat);
    const out = h('output', {}, `${bd.w}px`);
    const sl = h('input', { type: 'range', class: 'slider', min: 1, max: 24, step: 1, value: bd.w });
    const pct = (v) => `${((v - 1) / 23) * 100}%`;
    sl.style.setProperty('--p', pct(bd.w));
    sl.addEventListener('input', () => { out.textContent = `${sl.value}px`; sl.style.setProperty('--p', pct(sl.value)); setBd({ ...(getBd() || bd), w: +sl.value }); });
    wrap.append(h('div', { class: 'pop-label' }, '색'), colors, myPaletteRow(() => ({ ...BORDER_DEF, ...(getBd() || {}) }).color, (c) => { setBd({ ...(getBd() || bd), on: true, color: c }); draw(); }), h('div', { class: 'pop-label row-top' }, '두께', out), sl);
  };
  draw();
  return wrap;
}

function applyBleed(page, root) {
  const figs = root.matches && root.matches('.inline-img.bleed') ? [root] : [...(root.querySelectorAll ? root.querySelectorAll('.inline-img.bleed') : [])];
  if (!figs.length) return;
  const card = page.card;
  const cr = card.getBoundingClientRect();
  const sc = cr.width / (card.offsetWidth || 1) || 1;
  figs.forEach((fig) => {
    fig.style.margin = ''; fig.style.width = '';
    const fr = fig.getBoundingClientRect();
    const l = (fr.left - cr.left) / sc, r = (cr.right - fr.right) / sc;
    fig.style.marginLeft = `${-l}px`; fig.style.marginRight = `${-r}px`;
    // 글의 맨 처음(제목 없음)이면 위 끝까지, 맨 끝(출처 줄 없음)이면 아래 끝까지
    if (fig.parentElement === page.flow && !fig.previousElementSibling && !card.querySelector(':scope > .card-title')) {
      fig.style.marginTop = `${-((fr.top - cr.top) / sc)}px`;
    }
  });
}
function inlineFigure(id, alt) {
  const info = state.images[id];
  const bleed = info.wrap !== 'float' && info.bleed;
  const fig = h('figure', { class: `inline-img wrap-${info.wrap || 'block'} align-${info.align || 'center'}${bleed ? ' bleed' : ''}${id === selInline ? ' sel' : ''}`, 'data-img': id, title: '눌러서 그림자 · 테두리 · 자르기' },
    h('span', { class: 'img-box' }, h('img', { src: info.src, alt: alt || '', draggable: 'false' }), h('span', { class: 'stk-ui rs-handle', title: '끌어서 크기 조절' })));
  fig.style.setProperty('--img-w', `${bleed ? 100 : info.w || 100}%`);
  if (info.wrap === 'float') fig.style.setProperty('--img-gap', `${info.gap ?? 16}px`);
  const f = shadowFilter(info.sh);
  const im = fig.querySelector('img');
  if (f) im.style.filter = f;
  applyImgBorder(im, info);
  return fig;
}

let dropcapPending = false;
/* 드롭캡: 첫 글자(앞의 따옴표 등 문장부호 포함)를 실제 요소로 감쌈 — 이미지 저장에도 그대로 나오게 */
function withDropcap(on, html) {
  if (!on) return html;
  const m = html.match(/^((?:<[^>]+>)*)((?:&[a-z]+;|[^\s<&\p{L}\p{N}])*)([\p{L}\p{N}])/u);
  if (!m) return html;
  return m[1] + `<span class="dc">${m[2]}${m[3]}</span>` + html.slice(m[0].length);
}
/* 옆 메모 이음선: 메모를 내용의 실제 끝(글줄 끝 · 말풍선 · 이미지) 가까이로 당겨 붙이고, 그 사이를 짧은 선으로 이음.
   메모 높이에 걸치는 글줄은 피해서 겹치지 않게 함 */
function fitNoteLeads(root) {
  const items = [...root.querySelectorAll('.noted.note-side')];
  if (!items.length) return;
  const sc = root.getBoundingClientRect().width / (root.offsetWidth || 1) || 1;
  const reads = items.map((box) => {
    const block = box.firstElementChild, note = box.querySelector('.side-note');
    const br = block.getBoundingClientRect();
    const tgt = block.querySelector('.bubble') || block.querySelector('.img-box') || block.querySelector('.hb-root > *') || null;
    let rects;
    if (tgt) rects = [tgt.getBoundingClientRect()];
    else {
      const rg = document.createRange(); rg.selectNodeContents(block);
      rects = [...rg.getClientRects()].filter((x) => x.width > 0);
      if (!rects.length) rects = [br];
    }
    const top = Math.min(...rects.map((x) => x.top));
    const nr = note.getBoundingClientRect();
    const dy = Math.max(0, top - br.top); // 말풍선은 이름표 아래 높이에 맞춤
    const nTop = br.top + dy, nBot = nTop + nr.height;
    const over = rects.filter((x) => x.bottom > nTop + 1 && x.top < nBot - 1);
    const right = Math.max(...(over.length ? over : [rects[0]]).map((x) => x.right));
    const fs = parseFloat(getComputedStyle(note).fontSize) || 12;
    const want = right + fs * 1.9 * sc; // 내용 끝에서 이만큼만 떨어지게
    const shift = Math.max(0, nr.left - want);
    // 선 끝(원 · 화살표)이 글자에 붙지 않게 내용 끝에서 살짝 띄움
    return { note, dy: dy / sc, shift: shift / sc, lead: Math.max(fs * 0.8, (nr.left - shift - right) / sc - fs * 0.35) };
  });
  reads.forEach(({ note, dy, shift, lead }) => {
    note.style.setProperty('--lead', `${lead.toFixed(1)}px`);
    note.style.marginTop = dy > 1 ? `${dy.toFixed(1)}px` : '';
    note.style.marginLeft = shift > 1 ? `${(-shift).toFixed(1)}px` : '';
  });
}
/* 단어 메모 '옆': 문단 오른쪽 메모 칸에 두고, 그 단어의 줄 바로 아래 빈 틈으로 선을 그어 이음 (글자를 가리지 않게) */
function fitAnnoSide(root) {
  for (const p of root.querySelectorAll('.narr.anno-gutter')) {
    const pr = p.getBoundingClientRect();
    const sc = pr.width / (p.offsetWidth || 1) || 1;
    const cs = getComputedStyle(p);
    const gutterLeft = p.clientWidth - (parseFloat(cs.paddingRight) || 0) + (parseFloat(cs.fontSize) || 14) * 0.7;
    let lastBottom = -Infinity;
    for (const an of p.querySelectorAll('.anno-side')) {
      const t = an.querySelector('.anno-t'), n = an.querySelector('.anno-n');
      const rs = [...t.getClientRects()].filter((x) => x.width > 0);
      if (!rs.length) continue;
      const last = rs[rs.length - 1];
      const wordRight = (last.right - pr.left) / sc;
      let y = (last.bottom - pr.top) / sc + 1.5; // 그 줄 글자 바로 아래 (줄 사이 빈 틈)
      const hgt = n.offsetHeight || 12;
      if (y - hgt / 2 < lastBottom + 2) y = lastBottom + 2 + hgt / 2; // 메모끼리 겹치지 않게
      lastBottom = y + hgt / 2;
      n.style.left = `${gutterLeft.toFixed(1)}px`;
      n.style.top = `${y.toFixed(1)}px`;
      n.style.setProperty('--lead', `${Math.max(4, gutterLeft - wordRight - 2).toFixed(1)}px`);
    }
  }
}
/* =========================================================
   메모 자동 배치: 본문 위에 따로 얹는 층(.memo-layer)에 둠
   - 메모를 단 글자 · 덩어리 주변에서 글자 · 그림과 겹치지 않는 빈 곳(오른쪽 → 위 → 아래 → 왼쪽)을 찾아 바로 붙임
   - 빈 곳이 없으면: 선을 쓰는 설정이면 여백(문단 오른쪽 메모 칸 · 말풍선 옆)으로 빼고 선으로 이음,
     선 없음이면 줄 사이 틈에 작게 붙임
   ========================================================= */
function layoutMemos(card) {
  let layer = card.querySelector(':scope > .memo-layer');
  // 예전 방식이 남긴 여백 칸 · 아래 자리는 없앰 (메모는 본문 배치를 절대 바꾸지 않음)
  card.querySelectorAll('.memo-gutter').forEach((x) => x.classList.remove('memo-gutter'));
  const words = [...card.querySelectorAll('.anno')];
  const blocks = [...card.querySelectorAll('[data-memo]')];
  if (!words.length && !blocks.length) { if (layer) layer.remove(); return; }
  if (!layer) { layer = h('div', { class: 'memo-layer' }); card.append(layer); }
  layer.innerHTML = '';
  const N = state.typo.note || {};
  // 메모마다 따로 정한 모양 (없으면 공통 설정)
  const MS = state.memoStyle || {};
  const styleOf = (k) => { const x = MS[k] || {}; return { color: x.color || N.color || '#222222', scale: x.scale || N.scale || 82, mark: x.mark || N.mark || 'none', halo: x.halo || 'auto', haloColor: x.haloColor || '' }; };
  // 글자 둘레 획: 자동(글 위에 얹힐 때만) · 항상 · 없음, 색은 비우면 카드 바탕색
  const haloOf = (n, st) => { n.classList.toggle('memo-halo-on', st.halo === 'on'); n.classList.toggle('memo-nohalo', st.halo === 'off'); if (st.haloColor) n.style.setProperty('--memo-halo', st.haloColor); };
  let withLine = false, curSt = styleOf('');
  const useStyle = (k) => { curSt = styleOf(k); withLine = curSt.mark !== 'none'; return curSt; };
  const cr = card.getBoundingClientRect();
  const sc = cr.width / (card.offsetWidth || 1) || 1;
  const R = (r) => ({ l: (r.left - cr.left) / sc, t: (r.top - cr.top) / sc, r: (r.right - cr.left) / sc, b: (r.bottom - cr.top) / sc });
  const flow = card.querySelector('.flow');
  const W0 = card.offsetWidth, H0 = card.offsetHeight;
  // 피해야 할 것: 글자 줄 조각 · 그림 · 상자 · 말풍선 · 프로필 · 이름 · 제목 · 출처
  const rg = document.createRange();
  const textRectsOf = (root) => {
    const out = [];
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement.closest('.anno-n, .memo-layer, style') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
    let n;
    while ((n = tw.nextNode())) { if (!n.data.trim()) continue; rg.selectNodeContents(n); for (const x of rg.getClientRects()) if (x.width > 0 && x.height > 0) out.push(R(x)); }
    return out;
  };
  const obstacles = textRectsOf(flow);
  for (const el of flow.querySelectorAll('img, .hb-root > *, .bubble, .avatar, .name, hr')) obstacles.push({ ...R(el.getBoundingClientRect()), el });
  for (const el of card.querySelectorAll(':scope > .card-title, :scope > .card-footer, :scope > .sticker, :scope > .quote-mark')) obstacles.push(R(el.getBoundingClientRect()));
  const placed = [];
  const free = (a, skipEl) => a.l >= 4 && a.t >= 2 && a.r <= W0 - 4 && a.b <= H0 - 2
    && !obstacles.some((o) => o.el !== skipEl && a.l < o.r + 2 && a.r > o.l - 2 && a.t < o.b + 1 && a.b > o.t - 1)
    && !placed.some((o) => a.l < o.r + 3 && a.r > o.l - 3 && a.t < o.b + 2 && a.b > o.t - 2);
  const lines = [];
  const make = (html, kind, fs) => {
    const n = h('div', { class: `memo-note memo-${kind}`, html });
    n.style.fontSize = `${fs}px`;
    layer.append(n);
    return n;
  };
  const put = (n, a) => { n.style.left = `${a.l.toFixed(1)}px`; n.style.top = `${a.t.toFixed(1)}px`; placed.push(a); };
  // 가장 가까운 빈 자리 찾기: 붙여 둘 자리(바로 옆 · 위 · 아래) 먼저, 그다음 둘레를 넓혀 가며
  const nearestFree = (w, hh, tg, skip, maxDist) => {
    const g = 4, cx = (tg.l + tg.r) / 2, cy = (tg.t + tg.b) / 2;
    const adj = [
      { l: tg.r + g + 2, t: cy - hh / 2 }, { l: cx - w / 2, t: tg.t - hh - g + 1 }, { l: cx - w / 2, t: tg.b + g - 1 },
      { l: tg.l - g - 2 - w, t: cy - hh / 2 }, { l: tg.l, t: tg.t - hh - g + 1 }, { l: tg.l, t: tg.b + g - 1 },
      { l: tg.r - w, t: tg.t - hh - g + 1 }, { l: tg.r - w, t: tg.b + g - 1 },
    ];
    for (const c of adj) { const a = { l: c.l, t: c.t, r: c.l + w, b: c.t + hh }; if (free(a, skip)) return { a, d: 0 }; }
    if (!maxDist) return null;
    const cands = [];
    for (let dy = -maxDist; dy <= maxDist; dy += 4) {
      for (let x = 4; x <= W0 - 4 - w; x += 6) {
        const t = cy - hh / 2 + dy;
        const nx = Math.max(x - tg.r, tg.l - (x + w), 0), ny = Math.max(t - tg.b, tg.t - (t + hh), 0);
        const d = Math.hypot(nx, ny * 1.4);
        if (d <= maxDist) cands.push({ l: x, t, d });
      }
    }
    cands.sort((p1, p2) => p1.d - p2.d);
    for (const c of cands) { const a = { l: c.l, t: c.t, r: c.l + w, b: c.t + hh }; if (free(a, skip)) return { a, d: c.d }; }
    return null;
  };
  const link = (tg, a) => {
    // 메모 쪽 가까운 점과 글자 쪽 가까운 점을 이음
    // 글자 쪽은 위 · 아래 가장자리에서 시작 (글자 한가운데를 가로질러 지운 줄처럼 보이지 않게)
    const up = (a.t + a.b) / 2 < (tg.t + tg.b) / 2;
    const tx = Math.max(tg.l + 1, Math.min((a.l + a.r) / 2, tg.r - 1)), ty = up ? tg.t : tg.b;
    const ax = Math.max(a.l - 2, Math.min(tx, a.r + 2)), ay = Math.max(a.t - 1, Math.min(ty, a.b + 1));
    if (Math.hypot(ax - tx, ay - ty) < 4) return;
    lines.push({ x1: tx, y1: ty, x2: ax, y2: ay, col: curSt.color, mark: curSt.mark });
  };
  const memoFs = (el) => (parseFloat(getComputedStyle(el).fontSize) || 15) * 0.8 * (curSt.scale / 100);
  const lineTarget = (rs) => {
    const lastTop = Math.max(...rs.map((x) => x.t));
    const ln = rs.filter((x) => Math.abs(x.t - lastTop) < 2);
    return { l: Math.min(...ln.map((x) => x.l)), r: Math.max(...ln.map((x) => x.r)), t: lastTop, b: Math.max(...ln.map((x) => x.b)) };
  };
  const memoPos = state.memoPos || (state.memoPos = {});
  const seen = {};
  const keyOf = (k) => { seen[k] = (seen[k] || 0) + 1; return seen[k] > 1 ? `${k}#${seen[k]}` : k; };
  const overlaps = (a, tg) => a.l < tg.r && a.r > tg.l && a.t < tg.b && a.b > tg.t;
  const placeOne = (n, tg, skip, key) => {
    n.dataset.key = key; n.dataset.ax = tg.r.toFixed(1); n.dataset.ay = tg.b.toFixed(1);
    const mp = memoPos[key];
    if (mp && mp.w) { n.classList.add('memo-sized'); n.style.width = `${mp.w}px`; }
    const w = n.offsetWidth, hh = n.offsetHeight;
    // 직접 옮긴 메모: 글자 기준으로 그 자리에 (글 위여도 그대로)
    if (mp && mp.dx != null) {
      const a = { l: tg.r + mp.dx, t: tg.b + mp.dy }; a.r = a.l + w; a.b = a.t + hh;
      put(n, a);
      n.classList.add('memo-over');
      if (withLine && !overlaps(a, tg)) link(tg, a);
      return;
    }
    // 선 없음: 바로 붙일 수 있는 자리만 · 선 있음: 가까운 빈 곳까지 (선으로 이음)
    const f = nearestFree(w, hh, tg, skip, withLine ? Math.max(60, hh * 3) : 0);
    if (f) { put(n, f.a); if (f.d > 6 && withLine) link(tg, f.a); return; }
    if (withLine) {
      // 빈 곳이 없으면 바깥으로 빼지 않고 글자 위쪽에 얹고 선으로 이음 (본문은 그대로)
      // 바로 윗줄과 이 줄 사이 틈 가운데에 (글자와 최대한 덜 겹치게)
      const lh = tg.b - tg.t;
      let l = Math.max(4, Math.min((tg.l + tg.r) / 2 - w / 2, W0 - 4 - w));
      const above = obstacles.filter((o) => !o.el && o.b <= tg.t + 2 && o.r > l && o.l < l + w).reduce((m, o) => Math.max(m, o.b), -1);
      let t = above >= 0 && tg.t - above < lh * 1.5 ? (above + tg.t) / 2 - hh / 2 : tg.t - hh - 2;
      let a = { l, t, r: l + w, b: t + hh }, guard = 0;
      while (placed.some((o) => a.l < o.r + 3 && a.r > o.l - 3 && a.t < o.b + 2 && a.b > o.t - 2) && guard++ < 30) { t -= 4; a = { l, t, r: l + w, b: t + hh }; }
      if (a.t < 2) { t = tg.b + 2; a = { l, t, r: l + w, b: t + hh }; }
      put(n, a);
      n.classList.add('memo-over');
      link(tg, a);
      return;
    }
    // 선 없음 · 빈 곳이 없으면 줄 사이 틈에 작게
    n.classList.add('memo-tight');
    const w2 = n.offsetWidth, h2 = n.offsetHeight;
    const a2 = { l: Math.max(4, Math.min((tg.l + tg.r) / 2 - w2 / 2, W0 - 4 - w2)), t: tg.t - h2 + (tg.b - tg.t) * 0.06 };
    a2.r = a2.l + w2; a2.b = a2.t + h2;
    put(n, a2);
  };
  // 글 위에 얹힌 메모가 읽히도록 카드 바탕색으로 글자 둘레를 살짝 감쌈
  const bgc = getComputedStyle(card).backgroundColor;
  layer.style.setProperty('--memo-halo', !bgc || /rgba\(.*,\s*0\)$/.test(bgc) || bgc === 'transparent' ? '#ffffff' : bgc);

  for (const an of words) {
    const rs = [...an.querySelector('.anno-t').getClientRects()].filter((x) => x.width > 0).map(R);
    if (!rs.length) continue;
    const tg = rs[rs.length - 1];
    const am = new RegExp(ANNO_RE.source).exec(an.dataset.src || '');
    const st = useStyle(`w:${am ? am[3] : ''}`);
    an.style.setProperty('--note-color', st.color);
    const n = make(an.querySelector('.anno-n').innerHTML, 'word', memoFs(an));
    n.style.color = st.color;
    n.dataset.src = an.dataset.src;
    haloOf(n, st);
    placeOne(n, tg, an.closest('.bubble'), keyOf(`w:${an.dataset.src}`));
  }
  for (const el of blocks) {
    const tgEl = el.querySelector('.bubble') || el.querySelector('.img-box') || el.querySelector('.hb-root > *');
    let tg;
    if (tgEl) tg = R(tgEl.getBoundingClientRect());
    else { const rs = textRectsOf(el); if (!rs.length) continue; tg = lineTarget(rs); }
    const st = useStyle(`b:${el.dataset.memo}`);
    const n = make(fmt(el.dataset.memo), 'block', memoFs(el.querySelector('.bubble') || el));
    n.style.color = st.color;
    n.dataset.note = el.dataset.memo.split('\n')[0];
    haloOf(n, st);
    placeOne(n, tg, null, keyOf(`b:${el.dataset.memo}|${(el.textContent || '').trim().slice(0, 30)}`));
  }

  if (lines.length) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'memo-lines');
    svg.setAttribute('width', W0); svg.setAttribute('height', H0); svg.setAttribute('viewBox', `0 0 ${W0} ${H0}`);
    for (const L0 of lines) {
      const col = L0.col || N.color || '#222222', mk = L0.mark || N.mark;
      const pts = L0.pts || [[L0.x1, L0.y1], [L0.x2, L0.y2]];
      const L = { x1: pts[0][0], y1: pts[0][1], x2: pts[1][0], y2: pts[1][1] };
      const path = document.createElementNS(svg.namespaceURI, 'path');
      path.setAttribute('d', 'M' + pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' L'));
      path.setAttribute('fill', 'none'); path.setAttribute('stroke', col); path.setAttribute('stroke-width', '1');
      // 실선 · 점선
      if (mk !== 'solid') path.setAttribute('stroke-dasharray', '3 3');
      path.setAttribute('opacity', mk === 'solid' ? '.7' : '.6');
      svg.append(path);
      if (mk === 'dot') {
        const c = document.createElementNS(svg.namespaceURI, 'circle');
        c.setAttribute('cx', L.x1); c.setAttribute('cy', L.y1); c.setAttribute('r', '2.2'); c.setAttribute('fill', col);
        svg.append(c);
      } else if (mk === 'arrow') {
        const ang = Math.atan2(L.y2 - L.y1, L.x2 - L.x1);
        const p1 = [L.x1 + Math.cos(ang - 0.45) * 7, L.y1 + Math.sin(ang - 0.45) * 7];
        const p2 = [L.x1 + Math.cos(ang + 0.45) * 7, L.y1 + Math.sin(ang + 0.45) * 7];
        const a = document.createElementNS(svg.namespaceURI, 'path');
        a.setAttribute('d', `M${L.x1},${L.y1} L${p1.join(',')} L${p2.join(',')} Z`); a.setAttribute('fill', col);
        svg.append(a);
      }
    }
    layer.prepend(svg);
  }
}

/* 문장 메모 상자: [덩어리 | 메모] · 메모 위에 덩어리 · 덩어리 아래 메모 */
function wrapNote(el, note, posOverride) {
  const N = state.typo.note || {};
  const mark = ['dot', 'arrow', 'line', 'none'].includes(N.mark) ? N.mark : 'dot';
  const pos = posOverride || (['side', 'above', 'below'].includes(N.pos) ? N.pos : 'side');
  const box = h('div', { class: `noted note-${pos} note-mark-${mark}` });
  const aside = h('aside', { class: 'side-note', html: fmt(note), 'data-note': note.split('\n')[0] });
  if (pos === 'above') box.append(aside, el); else box.append(el, aside);
  return box;
}
let lastRenderMs = 0;
// 예시(어린 왕자) 인물: 처음 상태 그대로인 것만 (이름을 바꾸거나 사진을 넣었으면 남김)
const isSampleChar = (c) => (c.id === 'c1' && c.name === '어린 왕자' || c.id === 'c2' && c.name === '여우') && !c.avatar;
const hasSample = () => (state.text || '').trim() === SAMPLE.trim();
function clearSample() {
  commit();
  Object.assign(state, { text: '', title: '', subtitle: '', credit: '', creator: '', overrides: {}, memoPos: {}, memoStyle: {} });
  const before = state.chars.length;
  state.chars = state.chars.filter((c) => !isSampleChar(c));
  src.value = '';
  changed(); commit();
  buildChars(); buildFields(); buildQuickInsert();
  toast(`예시를 지웠어요${before !== state.chars.length ? ' · 어린 왕자 · 여우 인물도 지웠어요' : ''}`, { label: '되돌리기', fn: undo });
  src.focus();
}
function render() {
  const sampleBar = document.getElementById('sample-bar');
  if (sampleBar) sampleBar.hidden = !hasSample();
  const ownRow = document.getElementById('bg-own-row');
  if (ownRow) ownRow.hidden = !bgOwnTextNeeded();
  const t0 = performance.now();
  dropcapPending = !!state.typo.dropcap;
  ensureFonts();
  $('#gen-style').textContent = genCSS();
  fnPrepare();
  const blocks = parseText();
  resolveBubbles(blocks);

  const stage = $('#stage');
  const scrollTop = stage.scrollTop;
  stage.innerHTML = '';
  const c = state.canvas;
  const W = c.width;
  const H = ratioHeight(W);
  const fitMode = !!H && c.fit;
  const split = !!H && c.paginate && !fitMode;
  const fnMode = FN.num.size ? ((state.typo.fn || {}).pos === 'end' ? 'end' : 'page') : '';

  const pages = [];
  const colsFixed = !!(state.typo.cols && state.typo.cols.on) && !!H;
  const fitCols = (pg) => { if (colsFixed) { pg.cols = true; pg.flow.style.height = `${pg.content.clientHeight}px`; } };
  let page = newPage(0, W, H);
  stage.append(page.wrap);
  pages.push(page);
  fitCols(page);

  if (!blocks.length) {
    page.flow.append(h('p', { class: 'narr placeholder' }, '텍스트를 입력하면 여기에 나타나요'));
  }

  const queue = blocks.slice();
  const nextPage = () => {
    trimGaps(page.flow);
    page = newPage(pages.length, W, H);
    stage.append(page.wrap);
    pages.push(page);
    fitCols(page);
  };
  // 다음 덩어리 꺼내기 (어울림 이미지는 바로 다음 나레이션 문단 안에 띄워서 글이 옆으로 흐르게)
  const takeNext = () => {
    const b = queue.shift();
    // 어울림 이미지 다음에 말풍선이 오면: 이미지 옆으로 말풍선 · 문단이 흐르는 묶음으로
    if (b.type === 'img' && (state.images[b.id] || {}).wrap === 'float' && queue[0] && (queue[0].type === 'bubble' || (queue[0].type === 'narr' && !queue[0].floatImg && queue[1] && queue[1].type === 'bubble'))) {
      return { type: 'floatgroup', img: b };
    }
    if (b.type === 'img' && (state.images[b.id] || {}).wrap === 'float' && queue[0] && queue[0].type === 'narr' && !queue[0].floatImg) {
      queue[0] = { ...queue[0], floatImg: b };
      return null;
    }
    return b;
  };
  while (queue.length) {
    const b = takeNext();
    if (!b || (b.type === 'gap' && !page.flow.childElementCount)) continue;
    if (b.type === 'pagebreak') { if (page.flow.childElementCount) nextPage(); continue; }
    if (b.type === 'floatgroup') {
      const g = h('div', { class: 'float-group' });
      const fig = inlineFigure(b.img.id, b.img.alt);
      g.append(fig);
      page.flow.append(g);
      const taken = [];
      // 이미지 아래 끝을 넘을 때까지 다음 말풍선 · 문단을 옆에 붙임
      while (queue[0] && (queue[0].type === 'bubble' || queue[0].type === 'narr')) {
        const last = g.lastElementChild;
        if (last !== fig && last.offsetTop + last.offsetHeight >= fig.offsetTop + fig.offsetHeight) break;
        // 말풍선 묶음이 끝나고 나레이션이 시작되면 그림 아래로 (다음 문단이 그림 옆으로 밀려 들어가지 않게)
        if (last !== fig && last.classList.contains('msg') && queue[0].type === 'narr') break;
        const nb = queue.shift();
        taken.push(nb);
        const el = renderBlock(nb);
        if (nb.note) el.dataset.memo = nb.note;
        g.append(el);
      }
      if (!split || !overflows(page) || page.flow.childElementCount === 1) continue;
      g.remove();
      nextPage();
      queue.unshift(b.img, ...taken);
      continue;
    }
    const el = renderBlock(b);
    if (b.note) el.dataset.memo = b.note;
    const hasFn = fnMode === 'page' && el.querySelector && el.querySelector('.fn-ref');
    // 같은 사람이 나레이션 없이 이어서 말하면 첫 말풍선에만 사진 · 이름 (쪽이 바뀌면 다시 보임)
    if (b.type === 'bubble' && b.speaker && state.bubble.groupSame !== false) {
      const prev = page.flow.lastElementChild;
      if (prev && prev.classList.contains('msg') && prev.dataset.speaker === b.speaker && prev.classList.contains(`msg-${b.side}`)) el.classList.add('msg-cont');
    }
    page.flow.append(el);
    if (el.classList && (el.classList.contains('bleed') || (el.querySelector && el.querySelector('.inline-img.bleed')))) applyBleed(page, el);
    if (hasFn) refreshFn(page);
    if (!split || !overflows(page)) continue;
    const alone = page.flow.childElementCount === 1;
    if (b.type === 'narr') {
      const rest = splitParagraph(page, el, b, alone);
      if (rest) {
        queue.unshift({ type: 'narr', text: rest, cont: true });
        nextPage();
        continue;
      }
    }
    if (alone) continue; // 한 장보다 큰 덩어리는 그대로 둠
    el.remove();
    if (hasFn) refreshFn(page);
    nextPage();
    queue.unshift(b);
  }
  trimGaps(page.flow);
  if (fnMode === 'end' && FN.num.size) {
    const list = fnList([...FN.num.keys()]);
    list.classList.add('fn-end');
    page.flow.append(list);
    if (split && overflows(page) && page.flow.childElementCount > 1) { list.remove(); nextPage(); page.flow.append(list); }
  }

  if (fitMode && blocks.length) {
    const ok = (f) => { page.card.style.setProperty('--fit', f); return !overflows(page); };
    let lo, hi;
    if (ok(1)) { lo = 1; hi = 1.6; } else { lo = 0.3; hi = 1; }
    for (let i = 0; i < 9; i++) {
      const mid = (lo + hi) / 2;
      if (ok(mid)) lo = mid; else hi = mid;
    }
    page.card.style.setProperty('--fit', lo.toFixed(4));
  }

  pages.forEach((p, i) => {
    const pn = $('.page-num', p.card);
    if (pn) pn.textContent = `${i + 1} / ${pages.length}`;
    p.label.textContent = pages.length > 1 ? `${i + 1} / ${pages.length}` : '';
    p.wrap.classList.toggle('overflowing', !!H && overflows(p));
  });

  updateMeasure();
  updateFilePreview();
  syncNameless();
  updateAutoCard();
  scheduleAutoChars(blocks);
  lastStats = { bubbles: blocks.filter((b) => b.type === 'bubble').length, pages: pages.length };
  updateStats();
  const sc = c.scale;
  $('#page-info').textContent = `${pages.length}장 · ${W * sc}×${H ? H * sc : '높이 자동'}`;

  if (cardObserver) {
    cardObserver.disconnect();
    pages.forEach((p) => cardObserver.observe(p.card));
  }
  pages.forEach((p) => fitTails(p.card));
  pages.forEach((p) => clampHangulTracking(p.card));
  // 높이 자동 + 여러 단: 고르게 나뉜 단 높이를 그대로 고정 (이미지 저장 때 단이 다시 나뉘지 않게)
  if (state.typo.cols && state.typo.cols.on && !H) pages.forEach((p) => { p.flow.style.height = `${Math.ceil(p.flow.offsetHeight) + 2}px`; p.flow.style.columnFill = 'auto'; });
  if (state.bubble.nameAlign === 'text') pages.forEach((p) => alignNames(p.card));
  if (state.bubble.showName && state.bubble.namePos === 'side') pages.forEach((p) => alignSideNames(p.card));
  pages.forEach((p) => layoutMemos(p.card));
  pages.forEach((p) => markTypos(p.card));
  requestAnimationFrame(paintMemoSel);
  renderStickers(pages);
  htmlBgReady = applyHtmlBg(pages);
  rescale();
  if (selSticker || selInline) requestAnimationFrame(drawImgBar);
  lastRenderMs = performance.now() - t0;
  stage.scrollTop = scrollTop;
}

/* 둥근 말풍선: 꼬리가 붙는 자리의 모서리가 휘어 들어간 만큼 꼬리를 안쪽으로 당겨 틈 없이 붙임 */
function fitTails(root) {
  // 먼저 모두 읽고(측정) 나중에 한꺼번에 씀 — 말풍선마다 다시 배치를 계산하지 않도록
  const bubs = [...root.querySelectorAll('.tail-tri .bubble')];
  const inset = (r, dist) => {
    if (r <= 0 || dist >= r) return 0;
    const dy = Math.min(r, r - Math.max(0, dist));
    return r - Math.sqrt(Math.max(0, r * r - dy * dy));
  };
  const res = bubs.map((bub) => {
    const cs = getComputedStyle(bub);
    const pre = getComputedStyle(bub, '::before');
    const bw = parseFloat(cs.borderTopWidth) || 0;
    const left = bub.closest('.msg').classList.contains('msg-left');
    const h = bub.offsetHeight, w = bub.offsetWidth;
    const cap = (v) => Math.min(parseFloat(v) || 0, h / 2, w / 2);
    const rt = cap(left ? cs.borderTopLeftRadius : cs.borderTopRightRadius);
    const rb = cap(left ? cs.borderBottomLeftRadius : cs.borderBottomRightRadius);
    const y1 = (parseFloat(pre.top) || 0) + bw;
    const y2 = y1 + (parseFloat(pre.height) || 0);
    return { nob: !(bw > 0), d: Math.max(inset(rt, y1), inset(rb, h - y2)) };
  });
  bubs.forEach((bub, i) => {
    bub.classList.toggle('tail-nob', res[i].nob);
    if (res[i].d > 0.05) bub.style.setProperty('--tin', `${res[i].d.toFixed(2)}px`);
    else bub.style.removeProperty('--tin');
  });
}

/* 확대 · 축소 */
let zoom = 'fit';
const ZOOM_STEPS = [0.25, 0.33, 0.5, 0.67, 0.75, 0.9, 1, 1.25, 1.5, 2];
let currentScale = 1;

function fitScale(W, Hc) {
  const st = $('#stage');
  const cs = getComputedStyle(st);
  const availW = st.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  const availH = st.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
  const byH = state.canvas.ratio === 'auto' ? Infinity : availH / Hc;
  return Math.max(0.1, Math.min(1, availW / W, byH));
}

function rescale() {
  const wraps = $$('#stage .page-wrap');
  if (!wraps.length) return;
  const first = wraps[0].querySelector('.card');
  // 휴대폰 글 탭의 작은 미리보기 창은 늘 창에 맞춤
  const pvSmall = document.getElementById('app').classList.contains('pv-mini');
  // 작은 창: 카드 폭을 창 폭에 맞추고 (비율이 정해진 판형은 높이도 넘지 않게), 창 크기는 카드 크기 그대로
  const PV_W = Math.min(innerWidth * 0.36, 150), PV_H = Math.min(innerHeight * 0.42, 300);
  let s = zoom === 'fit' ? fitScale(first.offsetWidth, first.offsetHeight) : zoom;
  if (pvSmall) { s = PV_W / first.offsetWidth; if (state.canvas.ratio !== 'auto') s = Math.min(s, PV_H / first.offsetHeight); }
  currentScale = s;
  wraps.forEach((wrap) => {
    const card = wrap.querySelector('.card');
    const W = card.offsetWidth, Hc = card.offsetHeight;
    card.style.transform = s !== 1 ? `scale(${s})` : '';
    wrap.style.width = W * s + 'px';
    wrap.style.height = Hc * s + 'px';
  });
  $('#zoom-label').textContent = `${Math.round(s * 100)}%`;
  const area = document.getElementById('canvas-area');
  if (pvSmall) {
    const st = $('#stage');
    const w = Math.ceil(first.offsetWidth * s), hh = Math.ceil(Math.min(first.offsetHeight * s, PV_H, st.scrollHeight)); // 카드 한 장 크기 (여러 장이면 커서가 있는 장으로 넘어감)
    if (Math.abs(parseFloat(area.style.width || 0) - w) > 1) area.style.width = `${w}px`;
    if (Math.abs(parseFloat(area.style.height || 0) - hh) > 1) area.style.height = `${hh}px`;
  } else if (area.style.width || area.style.height) { area.style.width = ''; area.style.height = ''; }
  if (typeof imgBar !== 'undefined' && !imgBar.hidden) placeImgBar();
}
function stepZoom(dir) {
  const cur = currentScale;
  let next;
  if (dir > 0) next = ZOOM_STEPS.find((z) => z > cur + 0.001) || ZOOM_STEPS[ZOOM_STEPS.length - 1];
  else next = [...ZOOM_STEPS].reverse().find((z) => z < cur - 0.001) || ZOOM_STEPS[0];
  zoom = next;
  rescale();
}

const cardObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => requestAnimationFrame(rescale)) : null;

/* 인식된 새 이름을 캐릭터 목록에 자동 등록 (입력이 멈춘 뒤, 같은 이름은 한 세션에 한 번만) */
const autoTried = new Set();
let autoCharTimer;
function scheduleAutoChars(blocks) {
  if (!state.parse.autoChars) return;
  const fresh = [...new Set(blocks.filter((b) => b.type === 'bubble' && b.name && !(state.overrides[b.key] || {}).speaker).map((b) => b.name))]
    .filter((n) => !findChar(n) && !autoTried.has(n));
  clearTimeout(autoCharTimer);
  if (!fresh.length) return;
  autoCharTimer = setTimeout(() => {
    const still = new Set(parseText().filter((b) => b.type === 'bubble' && b.name).map((b) => b.name));
    const add = fresh.filter((n) => still.has(n) && !findChar(n));
    if (!add.length) return;
    add.forEach((n) => autoTried.add(n));
    const base = Date.now().toString(36);
    add.forEach((name, i) => state.chars.push({
      id: `a${base}${i}`, name, avatar: '', side: 'left', shape: '',
      custom: false, bg: '#ffffff', color: '#222222', border: '#ffffff',
    }));
    changed(); commit();
    buildChars(); buildFields(); buildQuickInsert();
    toast(add.length > 2 ? `새 캐릭터 ${add.length}명을 등록했어요` : `‘${add.join('’, ‘')}’을(를) 캐릭터에 등록했어요`, { label: '되돌리기', fn: undo }, 3200);
  }, 1500);
}

/* 나레이션 지우기: 말풍선(대사)만 남기고 나머지(나레이션 · 표 · 구분선 · 이미지 · 상자 · 장 나누기)를 글에서 지움 (되돌리기 가능)
   - 지운 줄에 달린 메모(>>)와, 남은 글에서 쓰지 않게 된 각주도 함께
   - 지운 자리에 남는 빈 줄은 정리하고, 원래 있던 장면 여백(빈 줄 두 개)은 그대로 */
function nonBubbleLines() {
  const drop = new Set();
  for (const b of parseText()) {
    if (b.type === 'bubble' || b.type === 'gap') continue;
    if (Array.isArray(b.srcs)) b.srcs.forEach((i) => drop.add(i));
    else if (b.src >= 0) drop.add(b.src);
  }
  return drop;
}
// 글에서 말풍선이 되는 줄만 남김 (지금 설정대로 판단) → { text, removed }
function keepBubbleLines(text) {
  const saved = state.text;
  state.text = text;
  let drop;
  try { drop = nonBubbleLines(); } finally { state.text = saved; }
  const lines = String(text).replace(/\r/g, '').split('\n');
  // 메모 줄(>>)은 바로 위 글줄을 따라감
  let owner = -1;
  lines.forEach((l, i) => {
    const t = l.trim();
    if (!t || FN_DEF_RE.test(t)) return;
    if (/^>>/.test(t)) { if (drop.has(owner)) drop.add(i); return; }
    owner = i;
  });
  // 남은 글에서 쓰지 않는 각주 정의는 지움
  const used = new Set();
  lines.forEach((l, i) => { if (!drop.has(i) && !FN_DEF_RE.test(l.trim())) for (const m of l.matchAll(FN_REF_RE)) used.add(m[1]); });
  lines.forEach((l, i) => { const m = l.trim().match(FN_DEF_RE); if (m && !used.has(m[1])) drop.add(i); });
  const out = [];
  let removed = false;
  lines.forEach((l, i) => {
    if (drop.has(i)) { removed = true; return; }
    if (!l.trim()) {
      if (removed && (!out.length || !out[out.length - 1].trim())) return; // 지운 자리에 빈 줄이 겹치면 하나만
    } else removed = false;
    out.push(l);
  });
  while (out.length && !out[0].trim()) out.shift();
  while (out.length && !out[out.length - 1].trim()) out.pop();
  return { text: out.join('\n'), removed: drop.size };
}
/* 말풍선만 남기기: 나레이션 · 표 · 구분선 · 이미지 · 상자 · 장 나누기를 글에서 지움 (되돌리기 가능)
   - 지운 줄에 달린 메모(>>)와, 남은 글에서 쓰지 않게 된 각주도 함께
   - 지운 자리에 남는 빈 줄은 정리하고, 원래 있던 장면 여백(빈 줄 두 개)은 그대로 */
function deleteNarration() {
  if (!nonBubbleLines().size) { toast('지울 나레이션이 없어요'); return; }
  const r = keepBubbleLines(state.text);
  commit();
  state.text = r.text;
  src.value = state.text;
  changed(); commit();
  toast(`말풍선만 남기고 ${r.removed}줄을 지웠어요`, { label: '되돌리기', fn: undo }, 4200);
}

function updateAutoCard() {
  const nb = $('#narr-btn');
  if (nb) {
    const n = nonBubbleLines().size;
    nb.disabled = !n;
    $('#narr-desc').textContent = n ? '나레이션 · 표 · 구분선 등을 모두 지워요 (되돌리기 가능)' : '말풍선 말고는 지울 게 없어요';
  }
  const btn = $('#auto-btn');
  if (!btn) return;
  const P = state.parse;
  const was = P.auto;
  P.auto = true;
  const n = parseText().filter((b) => b.type === 'bubble').length;
  P.auto = was;
  const named = parseText().filter((b) => b.type === 'bubble').length;
  if (was) {
    $('#auto-desc').textContent = n ? `대사 ${n}개가 말풍선이에요` : '형식에 맞는 대사가 없어요 · 아래에서 형식을 골라 보세요';
    btn.textContent = '글로 되돌리기';
    btn.className = 'btn btn-sm';
  } else {
    $('#auto-desc').textContent = n > named ? `말풍선으로 바꿀 대사 ${n - named}개를 찾았어요` : '형식에 맞는 대사가 없어요 · 아래에서 형식을 골라 보세요';
    btn.textContent = '전부 말풍선으로';
    btn.className = 'btn btn-primary btn-sm';
  }
}

function updateFilePreview() {
  const el = $('#file-preview');
  if (el) el.textContent = fileName(0, 1);
  const r = $('#result-filename');
  if (r && lastImages.length) r.textContent = fileName(0, lastImages.length);
}

function updateMeasure() {
  const el = $('#measure-val');
  if (!el) return;
  const t = state.typo, c = state.canvas;
  const cw = c.width - c.pad * 2;
  const n = Math.round(cw / (t.size * (1 + t.ls)));
  const good = n >= 24 && n <= 48;
  el.textContent = `약 ${n}자`;
  el.dataset.state = good ? 'good' : 'warn';
  $('#measure-hint').textContent = good ? '읽기 편한 길이예요' : n < 24 ? '조금 짧아요 · 글자를 줄이거나 가로를 넓혀 보세요' : '조금 길어요 · 글자를 키우거나 여백을 늘려 보세요';
}

function updateStats() {
  const n = state.text.replace(/\s/g, '').length;
  $('#text-stats').textContent = `${n.toLocaleString()}자 · 말풍선 ${lastStats.bubbles}개 · ${lastStats.pages}장`;
}

/* =========================================================
   설정 컨트롤
   ========================================================= */
let conditions = [];
function refreshConditions() {
  for (const { el, when, hide } of conditions) {
    if (hide) el.hidden = !when();
    else el.classList.toggle('disabled', !when());
  }
}

const fixedRatio = () => state.canvas.ratio !== 'auto';
// 글에 말풍선 번역 줄(원문 아래 번역)이 있는지
const hasTl = () => !!(state.text || '').trim() && parseText().some((b) => b.tl && b.tl.length);

// 미니홈피 프레임 · 바탕 추천 색
const HOMPY_COLORS = [
  ['하늘', '#8fd0e6', '#eceff3'], ['연두', '#a8d86a', '#e7e8e4'], ['딸기', '#f5a3b7', '#fbf0f2'],
  ['라벤더', '#b9a7e8', '#f0eef7'], ['레몬', '#f2d36b', '#f7f4ea'], ['민트', '#8fd8c0', '#ebf3f0'], ['회색', '#b5bcc4', '#f2f3f5'],
];
// 다이어리 표지 추천 색
const DIARY_COLORS = [['코랄', '#ff8a80'], ['체리', '#e8506a'], ['피치', '#ffb38a'], ['버터', '#f2c94c'], ['민트', '#6fcfb0'], ['스카이', '#7cb8f0'], ['라일락', '#b49cf0'], ['코코아', '#a47e6b'], ['차콜', '#5b5f6b']];
const SCHEMA = {
  text: [
    { sec: '대사 인식', note: '말풍선을 누르면 캐릭터 · 위치 · 모양을 바꾸거나 다시 글로 되돌릴 수 있어요.', rows: [
      { t: 'autoDialog' },
      { t: 'narrDelete' },
      { t: 'formats' },
      { t: 'mode' },
      { t: 'switch', p: 'parse.strip', l: '말풍선에서 기호 숨기기' },
      { t: 'seg', p: 'parse.tlShow', l: '원문 · 번역이 함께 있는 대사', o: [['both', '둘 다'], ['tl', '번역만'], ['orig', '원문만']], block: true },
      { t: 'switch', p: 'parse.autoChars', l: '인식된 이름을 캐릭터에 자동 등록', sub: '새 이름이 나오면 인물 탭에 알아서 추가해요' },
      { t: 'select', p: 'parse.nameless', l: '이름 없는 대사의 화자', o: () => namelessOptions() },
    ] },
    { sec: '문단', rows: [
      { t: 'select', p: 'parse.blank', l: '빈 줄(엔터)', o: [['count', '친 만큼 여백'], ['para1', '한 줄은 문단 나눔만']] },
    ] },
    { sec: '가릴 단어', note: '넣은 단어가 나오는 곳을 모두 가려요. 말풍선 위 이름도 같이 가려져요.', rows: [
      { t: 'maskWords' },
      { t: 'switch', p: 'mask.profanity', l: '비속어 자동으로 가리기', sub: '씨발 · 병신 · 미친년 · 개새끼 같은 욕을 알아서 가려요' },
    ] },
    { sec: '맞춤법', note: '글 입력 칸 도구 모음의 ‘정밀 검사’를 누르면 사전으로 더 꼼꼼히 봐요.', rows: [
      { t: 'switch', p: 'typoCheck', l: '미리보기에서 오타 알려 주기', sub: '남은 서식 기호(* == 등)와 흔한 맞춤법 실수에 물결 밑줄 · 눌러서 고쳐요 · 저장 이미지에는 안 나와요' },
    ] },
    { sec: '제목 · 출처', rows: [
      { t: 'text', p: 'title', l: '제목', ph: '비워두면 표시하지 않아요' },
      { t: 'text', p: 'subtitle', l: '소제목', ph: '예) 3화 · 귀갓길 (비워두면 숨겨요)', show: () => !bgHidesSub() },
      { t: 'text', p: 'credit', l: '출처 · 작품명', ph: '예) 채팅방 이름 · 날짜', show: () => !bgUsesAccord() },
      { t: 'text', p: 'creator', l: '출처 · 제작자', ph: '예) @내계정', show: () => !bgUsesAccord() },
    ] },
    { sec: '크레딧', note: '제목 · 소제목은 위 칸에서 바꿔요. 아래 칸은 배경 아래쪽 크레딧에 들어가요.', show: () => bgUsesAccord(), rows: [
      { t: 'text', p: 'credit', l: '작품명', ph: '예) 작품 이름', show: () => /\{\{\s*출처\s*\}\}/.test(bgCode()) },
      { t: 'text', p: 'accord.char', l: '캐릭터명', ph: '예) 닝', show: () => /\{\{\s*캐릭터명\s*\}\}/.test(bgCode()) },
      { t: 'text', p: 'creator', l: '제작자', ph: '예) @닉네임' },
    ] },
    { sec: '상황판', note: '생존 게이지는 생존 인원 ÷ 전체 인원으로 채워져요.', show: () => bgUsesScene(), rows: [
      { t: 'switch', p: 'scene.show', l: '상황판 보이기', sub: '끄면 배경에서 상황판을 숨겨요' },
      { t: 'text', p: 'scene.place', l: '현재 장소', ph: '예) 골목길', show: () => state.scene.show !== false },
      { t: 'text', p: 'scene.alive', l: '생존 인원', ph: '예) 31', show: () => state.scene.show !== false },
      { t: 'text', p: 'scene.total', l: '전체 인원', ph: '예) 31', show: () => state.scene.show !== false },
    ] },
    { sec: 'HTML 상자', note: '글 속 ![](box:…) 줄을 옮기면 상자 위치도 바뀌어요. 미리보기에서 상자를 눌러도 고칠 수 있어요.', show: () => Object.values(state.boxes || {}).some(boxAllowed), rows: [{ t: 'boxes' }] },
    { sec: '미니홈피', show: () => bgUsesHompy(), rows: [
      { t: 'color', p: 'hompy.frame', l: '프레임 색' },
      { t: 'color', p: 'hompy.bg', l: '배경 색' },
      { t: 'swatches', keys: ['hompy.frame', 'hompy.bg'], o: HOMPY_COLORS },
      { t: 'text', p: 'hompy.today', l: 'TODAY', ph: '예) 25' },
      { t: 'text', p: 'hompy.total', l: 'TOTAL', ph: '예) 1004' },
    ] },
    { sec: '다이어리', show: () => bgUsesDiary(), rows: [
      { t: 'color', p: 'diary.color', l: '다이어리 색' },
      { t: 'swatches', keys: ['diary.color'], o: DIARY_COLORS },
      { t: 'text', p: 'diary.date', l: '날짜', ph: '비워두면 오늘 날짜' },
      { t: 'seg', p: 'diary.weather', l: '날씨', o: [...WEATHERS.map(([k, l]) => [k, l]), ['none', '없음']], block: true },
    ] },
    { sec: '메모지', show: () => bgUsesMemo(), rows: [
      { t: 'text', p: 'diary.memoTitle', l: '메모 제목', ph: '예) to do ♡' },
      { t: 'area', p: 'diary.todo', l: '메모 내용', sub: '한 줄에 하나씩 · 최대 5줄', ph: '✓ 장보기\n☐ 헬스장 등록' },
    ] },
    { sec: '키링', show: () => bgUsesBeads(), rows: [
      { t: 'switch', p: 'diary.keyring', l: '키링 보이기' },
      { t: 'text', p: 'diary.beads', l: '키링 글자', ph: '예) LOVE · 이니셜 (최대 6자)', show: () => state.diary.keyring !== false },
    ] },
    { sec: '마이룸', note: '사진을 넣지 않으면 기본 방이 보여요.', show: () => bgUsesHompy(), rows: [
      { t: 'roomImg', p: 'hompy.room' },
      { t: 'text', p: 'hompy.say', l: '말풍선', ph: '예) 안녕하세요 · 비워두면 숨겨요' },
    ] },
    { sec: 'TALK! TALK!', note: '한마디를 비워 둔 줄은 보이지 않아요. 3~5줄이 가장 잘 어울려요.', show: () => bgUsesHompy(), rows: [
      { t: 'talk', p: 'hompy.talk' },
    ] },
  ],
  bubble: [
    { sec: '말풍선 모양', rows: [{ t: 'shapes', p: 'bubble.speech' }] },
    { sec: '세부 조정', rows: [
      { t: 'switch', p: 'bubble.tail', l: '꼬리 표시' },
      { t: 'seg', p: 'bubble.side', l: '화자 없는 말풍선', o: SIDES },
      { t: 'slider', p: 'bubble.maxw', l: '최대 너비', min: 30, max: 100, step: 1, u: '%' },
      { t: 'slider', p: 'bubble.radius', l: '모서리 둥글기', min: 0, max: 40, step: 1, u: 'px' },
      { t: 'slider', p: 'bubble.px', l: '안쪽 여백 · 좌우', min: 0, max: 40, step: 1, u: 'px' },
      { t: 'slider', p: 'bubble.py', l: '안쪽 여백 · 위아래', min: 0, max: 30, step: 1, u: 'px' },
      { t: 'slider', p: 'bubble.gap', l: '말풍선 사이 간격', sub: '말풍선과 나레이션 사이는 이 값과 문단 간격 중 큰 값', min: 0, max: 48, step: 1, u: 'px' },
    ] },
    { sec: '색상', note: '인물 탭에서 ‘개별 색상’을 켠 캐릭터는 그 색이 우선 적용돼요.', rows: [
      { t: 'color', p: 'bubble.bg', l: '배경' },
      { t: 'color', p: 'bubble.color', l: '글자' },
      { t: 'color', p: 'bubble.border', l: '테두리' },
      { t: 'slider', p: 'bubble.bw', l: '테두리 두께', min: 0, max: 6, step: 0.5, u: 'px' },
      { t: 'switch', p: 'bubble.shadow', l: '그림자' },
    ] },
    { sec: '프로필', rows: [
      { t: 'switch', p: 'bubble.avatar', l: '얼굴 사진' },
      { t: 'slider', p: 'bubble.avatarSize', l: '사진 크기', min: 20, max: 100, step: 1, u: 'px', when: () => state.bubble.avatar },
      { t: 'seg', p: 'bubble.avatarShape', l: '사진 모양', o: [['circle', '원'], ['rounded', '둥근 사각'], ['square', '사각']], when: () => state.bubble.avatar },
      { t: 'seg', p: 'bubble.avEmpty', l: '사진 없는 인물', sub: '인물마다 다르게 하려면 인물 탭에서 얼굴 동그라미를 눌러요', o: [['letter', '첫 글자'], ['color', '단색'], ['none', '빼기']], block: true, rebuild: true, showSub: true, when: () => state.bubble.avatar },
      { t: 'switch', p: 'bubble.showName', l: '이름' },
      { t: 'seg', p: 'bubble.namePos', l: '이름 위치', o: [['top', '말풍선 위'], ['side', '말풍선 옆']], when: () => state.bubble.showName },
      { t: 'seg', p: 'bubble.nameAlign', l: '이름 맞춤', sub: '말풍선 색을 배경과 같게 했을 때는 ‘대사 글자’가 깔끔해요', o: [['bubble', '말풍선 끝'], ['text', '대사 글자']], show: () => state.bubble.namePos !== 'side', when: () => state.bubble.showName },
      { t: 'seg', p: 'bubble.nameVAlign', l: '이름 맞춤', sub: '이름 높이를 말풍선 윗선에 맞출지, 대사 첫 줄에 맞출지', o: [['bubble', '말풍선 위'], ['text', '대사 글자']], show: () => state.bubble.namePos === 'side', when: () => state.bubble.showName },
      { t: 'slider', p: 'bubble.nameW', l: '이름 칸 너비', sub: '0이면 이름 길이에 맞춰요', min: 0, max: 160, step: 2, u: 'px', show: () => state.bubble.namePos === 'side', when: () => state.bubble.showName },
      { t: 'slider', p: 'bubble.nameSize', l: '이름 크기', min: 8, max: 24, step: 0.5, u: 'px', when: () => state.bubble.showName , pt: true },
      { t: 'color', p: 'bubble.nameColor', l: '이름 색', when: () => state.bubble.showName },
      { t: 'color', p: 'bubble.metaColor', l: '옆 숫자 색', sub: '말풍선을 눌러 넣은 숫자 · 읽음 표시 색이에요' },
      { t: 'switch', p: 'bubble.groupSame', l: '사진 · 이름은 첫 말풍선에만', sub: '같은 사람이 이어서 말하면 얼굴 사진 · 이름은 맨 위 말풍선에만 보여요', when: () => state.bubble.avatar || state.bubble.showName },
    ] },
  ],
  typo: [
    { sec: '제목', open: false, off: '제목이 없어요', show: () => !!((state.title || '').trim() || (state.subtitle || '').trim()), rows: [
      { t: 'font', p: 'head.font', c: 'head.fontCustom' },
      { t: 'slider', p: 'head.size', l: '크기', min: 12, max: 64, step: 1, u: 'px', pt: true },
      { t: 'select', p: 'head.weight', l: '굵기', o: WEIGHTS, num: true },
      { t: 'color', p: 'head.color', l: '색' },
      { t: 'seg', p: 'head.align', l: '정렬', o: ALIGN3 },
      { t: 'switch', p: 'head.quoteMark', l: '장식 따옴표', sub: '첫 장 위에 큰 따옴표를 넣어요' },
      { t: 'color', p: 'head.accent', l: '장식 색', when: () => state.head.quoteMark },
      { t: 'sub', l: '소제목' },
      { t: 'slider', p: 'head.subSize', l: '크기', min: 8, max: 32, step: 0.5, u: 'px', pt: true, when: () => !!(state.subtitle || '').trim() },
      { t: 'select', p: 'head.subWeight', l: '굵기', o: WEIGHTS, num: true, when: () => !!(state.subtitle || '').trim() },
      { t: 'color', p: 'head.subColor', l: '색', when: () => !!(state.subtitle || '').trim() },
    ] },
    { sec: '본문 글자', open: true, note: '나레이션(말풍선 밖 글)의 글자예요. 긴 글은 한 줄 25~35자, 행간 1.6~1.8일 때 가장 읽기 편해요.', rows: [
      { t: 'font', p: 'typo.font', c: 'typo.fontCustom' },
      { t: 'slider', p: 'typo.size', l: '크기', min: 10, max: 40, step: 0.5, u: 'px', pt: true },
      { t: 'select', p: 'typo.weight', l: '굵기', o: WEIGHTS, num: true },
      { t: 'color', p: 'typo.color', l: '색' },
      { t: 'slider', p: 'typo.lh', l: '행간', min: 1, max: 3, step: 0.05, u: '' },
      { t: 'slider', p: 'typo.ls', l: '자간', min: -0.1, max: 0.3, step: 0.005, u: 'em' },
      { t: 'measure' },
    ] },
    { sec: '말풍선 글자', note: '말풍선 안 글자예요. 말풍선 색 · 모양은 꾸미기 › 말풍선에서 바꿔요.', rows: [
      { t: 'font', p: 'bubble.font', c: 'bubble.fontCustom' },
      { t: 'slider', p: 'bubble.size', l: '크기', min: 10, max: 36, step: 0.5, u: 'px', pt: true },
      { t: 'select', p: 'bubble.weight', l: '굵기', o: WEIGHTS, num: true },
      { t: 'slider', p: 'bubble.lh', l: '행간', min: 1, max: 2.6, step: 0.05, u: '' },
      { t: 'slider', p: 'bubble.ls', l: '자간', min: -0.1, max: 0.3, step: 0.005, u: 'em' },
    ] },
    { sec: '번역', off: '번역이 없어요', note: '말풍선 안 원문 아래에 붙는 번역 줄만 꾸며요. 괄호 꾸미기와는 따로예요.', show: () => hasTl(), rows: [
      { t: 'slider', p: 'typo.tl.scale', l: '크기', sub: '원문 글자에 대한 비율', min: 50, max: 120, step: 1, u: '%' },
      { t: 'slider', p: 'typo.tl.opacity', l: '진하기', min: 30, max: 100, step: 1, u: '%' },
      { t: 'select', p: 'typo.tl.weight', l: '굵기', o: [[0, '원문과 같게'], ...WEIGHTS], num: true },
      { t: 'switch', p: 'typo.tl.italic', l: '기울임' },
      { t: 'switch', p: 'typo.tl.colorOn', l: '다른 색' },
      { t: 'color', p: 'typo.tl.color', l: '번역 글자 색', show: () => state.typo.tl.colorOn },
      { t: 'switch', p: 'typo.tl.fontOn', l: '다른 서체' },
      { t: 'font', p: 'typo.tl.font', c: 'typo.tl.fontCustom', l: '번역 글자 서체', show: () => state.typo.tl.fontOn },
      { t: 'slider', p: 'typo.tl.gap', l: '원문과 간격', min: 0, max: 1.5, step: 0.05, u: 'em' },
      { t: 'seg', p: 'typo.tl.line', l: '원문과 사이 구분선', o: [['none', '없음'], ['solid', '실선'], ['dashed', '점선'], ['dotted', '점']], block: true },
    ] },
    { sec: '출처', off: '출처가 없어요', note: '작품명과 제작자를 따로 꾸밀 수 있어요.', show: () => !!((state.credit || '').trim() || (state.creator || '').trim()), rows: [
      { t: 'seg', p: 'head.creditLayout', l: '배치', o: [['inline', '한 줄로'], ['stack', '두 줄로']] },
      { t: 'seg', p: 'head.creditAlign', l: '정렬', o: ALIGN3 },
      { t: 'sub', l: '작품명' },
      { t: 'font', p: 'head.creditFont', c: 'head.creditFontCustom' },
      { t: 'slider', p: 'head.creditSize', l: '크기', min: 8, max: 28, step: 0.5, u: 'px', pt: true },
      { t: 'select', p: 'head.creditWeight', l: '굵기', o: WEIGHTS, num: true },
      { t: 'color', p: 'head.creditColor', l: '색' },
      { t: 'sub', l: '제작자' },
      { t: 'font', p: 'head.creatorFont', c: 'head.creatorFontCustom' },
      { t: 'slider', p: 'head.creatorSize', l: '크기', min: 8, max: 28, step: 0.5, u: 'px', pt: true },
      { t: 'select', p: 'head.creatorWeight', l: '굵기', o: WEIGHTS, num: true },
      { t: 'color', p: 'head.creatorColor', l: '색' },
    ] },
    { sec: '문단', note: '‘이어지는 문단만’은 글 첫 문단 · 장면 전환 · 말풍선 바로 다음 문단은 들여쓰지 않아요.', rows: [
      { t: 'seg', p: 'typo.align', l: '정렬', o: ALIGN4, block: true },
      { t: 'seg', p: 'typo.alignLast', l: '양쪽 정렬 마지막 줄', o: [['auto', '왼쪽'], ['center', '가운데'], ['justify', '양쪽']], block: true, show: () => state.typo.align === 'justify' },
      { t: 'slider', p: 'typo.gap', l: '문단 간격', sub: '0이면 문단 사이를 띄우지 않아요', min: 0, max: 40, step: 1, u: 'px' },
      { t: 'switch', p: 'typo.indentOn', l: '첫 줄 들여쓰기' },
      { t: 'slider', p: 'typo.indent', l: '들여쓰기 폭', min: 0.5, max: 4, step: 0.5, u: 'em', show: () => !!state.typo.indentOn },
      { t: 'seg', p: 'typo.indentWhere', l: '들여쓸 문단', o: [['all', '모든 문단'], ['cont', '이어지는 문단만']], block: true, show: () => !!state.typo.indentOn },
      { t: 'slider', p: 'typo.measure', l: '최대 행 길이', sub: '0이면 제한 없음', min: 0, max: 60, step: 1, u: '자' },
      { t: 'switch', p: 'typo.dropcap', l: '드롭캡', sub: '첫 문단의 첫 글자를 여러 줄 높이로 크게' },
      { t: 'slider', p: 'typo.dropLines', l: '드롭캡 높이', min: 2, max: 4, step: 1, u: '줄', show: () => !!state.typo.dropcap },
    ] },
    { sec: '형광펜 · 밑줄', note: '텍스트 편집창의 형광펜 · U 버튼으로 칠한 글자의 모양이에요.', rows: [
      { t: 'color', p: 'typo.hl', l: '형광펜 색' },
      { t: 'seg', p: 'typo.hlStyle', l: '형광펜 모양', o: [['under', '밑줄형'], ['thin', '얇게'], ['full', '전체']] },
      { t: 'seg', p: 'typo.ulStyle', l: '밑줄 모양', o: [['solid', '실선'], ['double', '두 줄'], ['dotted', '점선'], ['wavy', '물결']], block: true },
      { t: 'switch', p: 'typo.ulColorOn', l: '밑줄 색 따로' },
      { t: 'color', p: 'typo.ulColor', l: '밑줄 색', show: () => !!state.typo.ulColorOn },
    ] },
    { sec: '괄호 글자', note: '( ) 안의 글자를 본문 · 말풍선과 다르게 꾸며요. 번역 줄은 번역 칸에서 따로 꾸며요.', rows: [
      { t: 'switch', p: 'typo.paren.on', l: '괄호 안 글자 따로 꾸미기', rebuild: true },
      { t: 'slider', p: 'typo.paren.scale', l: '괄호 글자 크기', sub: '둘레 글자에 대한 비율', min: 50, max: 130, step: 1, u: '%', show: () => state.typo.paren.on },
      { t: 'select', p: 'typo.paren.weight', l: '괄호 글자 굵기', o: [[0, '둘레와 같게'], ...WEIGHTS], num: true, show: () => state.typo.paren.on },
      { t: 'switch', p: 'typo.paren.italic', l: '기울임', show: () => state.typo.paren.on },
      { t: 'switch', p: 'typo.paren.colorOn', l: '다른 색', show: () => state.typo.paren.on },
      { t: 'color', p: 'typo.paren.color', l: '괄호 글자 색', show: () => state.typo.paren.on && state.typo.paren.colorOn },
      { t: 'switch', p: 'typo.paren.fontOn', l: '다른 서체', show: () => state.typo.paren.on },
      { t: 'font', p: 'typo.paren.font', c: 'typo.paren.fontCustom', l: '괄호 글자 서체', show: () => state.typo.paren.on && state.typo.paren.fontOn },
    ] },
    { sec: '단 나누기', note: '잡지처럼 본문을 여러 단으로 나눠요. 제목 · 출처는 단 위아래로 넓게 놓여요. 양쪽 정렬과 함께 쓰면 단 가장자리가 반듯해요.', rows: [
      { t: 'switch', p: 'typo.cols.on', l: '여러 단으로 배치' },
      { t: 'seg', p: 'typo.cols.n', l: '단 수', num: true, o: [[2, '2단'], [3, '3단']], show: () => state.typo.cols.on },
      { t: 'slider', p: 'typo.cols.gap', l: '단 사이 간격', min: 8, max: 80, step: 1, u: 'px', show: () => state.typo.cols.on },
      { t: 'seg', p: 'typo.cols.rule', l: '단 사이 선', o: [['none', '없음'], ['solid', '실선'], ['dashed', '점선'], ['dotted', '동그란점선']], show: () => state.typo.cols.on },
      { t: 'slider', p: 'typo.cols.ruleW', l: '선 굵기', min: 0.5, max: 4, step: 0.5, u: 'px', show: () => state.typo.cols.on && state.typo.cols.rule !== 'none' },
      { t: 'color', p: 'typo.cols.ruleColor', l: '선 색', show: () => state.typo.cols.on && state.typo.cols.rule !== 'none' },
      { t: 'seg', p: 'typo.cols.fill', l: '단 채우기', sub: '높이 자동일 때는 늘 고르게 나눠요', o: [['auto', '앞 단부터 채우기'], ['balance', '단 길이 고르게']], show: () => state.typo.cols.on && fixedRatio() },
    ] },
    { sec: '표', off: '글에 표가 없어요', show: () => hasTable(), rows: [
      { t: 'seg', p: 'typo.tbl.style', l: '선 모양', o: [['solid', '실선'], ['dashed', '점선'], ['dotted', '동그란점선'], ['double', '이중선']], block: true },
      { t: 'slider', p: 'typo.tbl.w', l: '선 굵기', min: 0.5, max: 4, step: 0.5, u: 'px' },
      { t: 'color', p: 'typo.tbl.color', l: '선 색' },
      { t: 'switch', p: 'typo.tbl.head', l: '제목 줄 강조', sub: '표 첫 줄을 굵게 · 옅은 바탕으로' },
    ] },
    { sec: '각주', off: '글에 각주가 없어요', show: () => hasFootnote(), rows: [
      { t: 'seg', p: 'typo.fn.pos', l: '각주 위치', o: [['page', '장마다 아래 (각주)'], ['end', '글 끝 (미주)']], block: true },
      { t: 'select', p: 'typo.fn.mark', l: '각주 표시', o: [['num', '숫자 · 1 2 3'], ['roman', '로마 숫자 · i ii iii'], ['alpha', '알파벳 · a b c'], ['circle', '동그라미 숫자 · ① ② ③'], ['sym', '기호 · * † ‡ §'], ['star', '별표 · * ** ***'], ['shape', '도형 · ◆ ● ▲ ■ ★ ♥']] },
      { t: 'slider', p: 'typo.fn.scale', l: '각주 글자 크기', min: 60, max: 100, step: 1, u: '%' },
      { t: 'seg', p: 'typo.fn.style', l: '구분선 모양', o: [['solid', '실선'], ['dashed', '점선'], ['dotted', '동그란점선'], ['double', '이중선'], ['none', '없음']], block: true },
      { t: 'slider', p: 'typo.fn.w', l: '구분선 굵기', min: 0.5, max: 4, step: 0.5, u: 'px', show: () => state.typo.fn.style !== 'none' },
      { t: 'color', p: 'typo.fn.color', l: '구분선 색', show: () => state.typo.fn.style !== 'none' },
    ] },
    { sec: '줄바꿈 · 세부 조판', note: '본문과 말풍선 글자에 함께 적용돼요. 대부분은 그대로 두어도 괜찮아요.', rows: [
      { t: 'seg', p: 'typo.wordBreak', l: '줄바꿈 단위', o: [['auto', '자동'], ['word', '어절'], ['char', '글자']], block: true },
      { t: 'switch', p: 'typo.noOrphan', l: '마지막 줄 외톨이 방지', sub: '문단 마지막 줄에 한 단어만 남지 않게 묶어요' },
      { t: 'slider', p: 'typo.ws', l: '단어 간격', min: -0.2, max: 0.6, step: 0.01, u: 'em' },
      { t: 'switch', p: 'typo.kern', l: '커닝', sub: '서체에 들어 있는 글자 쌍 간격 정보를 써요' },
      { t: 'switch', p: 'typo.palt', l: '문장부호 폭 맞춤', sub: '따옴표 · 마침표 같은 전각 문장부호의 빈 여백을 줄여요 (지원 서체만)' },
    ] },
  ],
  canvas: [
    { sec: '비율', rows: [{ t: 'ratio', p: 'canvas.ratio' }] },
    { sec: '크기 · 배치', rows: [
      { t: 'slider', p: 'canvas.width', l: '가로 크기', min: 320, max: 1080, step: 10, u: 'px' },
      { t: 'seg', p: 'canvas.scale', l: '저장 해상도', o: [[1, '1x'], [2, '2x'], [3, '3x']], num: true },
      { t: 'switch', p: 'canvas.fit', l: '한 장에 맞추기', sub: '글자 크기를 자동으로 조절해 한 장에 담아요', when: fixedRatio },
      { t: 'switch', p: 'canvas.paginate', l: '넘치면 다음 장으로', sub: '긴 글을 여러 장으로 나눠요', when: () => fixedRatio() && !state.canvas.fit },
      { t: 'switch', p: 'canvas.pageNum', l: '페이지 번호' },
      { t: 'seg', p: 'canvas.valign', l: '세로 정렬', o: [['flex-start', '위'], ['center', '가운데'], ['flex-end', '아래']], when: fixedRatio },
      { t: 'slider', p: 'canvas.pad', l: '바깥 여백', min: 0, max: 300, step: 2, u: 'px', show: () => !(state.canvas.padSides || {}).on },
      { t: 'switch', p: 'canvas.padSides.on', l: '네 방향 여백 따로', sub: '위 · 아래 · 왼쪽 · 오른쪽 여백을 각각 정해요' },
      { t: 'slider', p: 'canvas.padSides.t', l: '위 여백', min: 0, max: 400, step: 2, u: 'px', show: () => (state.canvas.padSides || {}).on },
      { t: 'slider', p: 'canvas.padSides.b', l: '아래 여백', min: 0, max: 400, step: 2, u: 'px', show: () => (state.canvas.padSides || {}).on },
      { t: 'slider', p: 'canvas.padSides.l', l: '왼쪽 여백', min: 0, max: 400, step: 2, u: 'px', show: () => (state.canvas.padSides || {}).on },
      { t: 'slider', p: 'canvas.padSides.r', l: '오른쪽 여백', min: 0, max: 400, step: 2, u: 'px', show: () => (state.canvas.padSides || {}).on },
      { t: 'switch', p: 'canvas.twGuide', l: '트위터에서 가려지는 곳 표시', sub: '양옆은 앱 · 웹에서 잘리고, 빨강은 웹 · 파랑은 휴대폰 앱에서 가려져요 · 저장 이미지에는 안 나와요', show: () => state.canvas.ratio === '3:1' },
      { t: 'seg', p: 'canvas.twLook', l: '미리보기', o: [['guide', '가려지는 곳'], ['web', '웹 모습'], ['app', '휴대폰 앱 모습']], block: true, show: () => state.canvas.ratio === '3:1' && state.canvas.twGuide !== false },
    ] },
  ],
  canvasbg: [
    { sec: '바탕 색 · 무늬 · 이미지', rows: [
      { t: 'seg', p: 'canvas.bgType', l: '종류', o: [['solid', '단색'], ['gradient', '그라데이션'], ['pattern', '패턴'], ['image', '이미지']], block: true, rebuild: true },
      { t: 'gradients', show: () => state.canvas.bgType === 'gradient' },
      { t: 'patterns', p: 'canvas.pattern', show: () => state.canvas.bgType === 'pattern' },
      { t: 'color', p: 'canvas.bg', l: '배경 색', show: () => state.canvas.bgType !== 'gradient' },
      { t: 'color', p: 'canvas.bg', l: '시작 색', show: () => state.canvas.bgType === 'gradient' },
      { t: 'color', p: 'canvas.bg2', l: '끝 색', show: () => state.canvas.bgType === 'gradient' },
      { t: 'seg', p: 'canvas.gradType', l: '모양', o: [['linear', '직선'], ['radial', '원형']], show: () => state.canvas.bgType === 'gradient' },
      { t: 'slider', p: 'canvas.gradAngle', l: '각도', min: 0, max: 360, step: 5, u: '°', show: () => state.canvas.bgType === 'gradient' && state.canvas.gradType === 'linear' },
      { t: 'color', p: 'canvas.patColor', l: '패턴 색', show: () => state.canvas.bgType === 'pattern' },
      { t: 'slider', p: 'canvas.patOpacity', l: '패턴 진하기', min: 0.05, max: 1, step: 0.05, u: '', show: () => state.canvas.bgType === 'pattern' },
      { t: 'slider', p: 'canvas.patSize', l: '패턴 크기', min: 6, max: 60, step: 1, u: 'px', show: () => state.canvas.bgType === 'pattern' },
      { t: 'image', p: 'canvas.bgImage', l: '배경 이미지', sub: '미리보기에 이미지를 끌어다 놓아도 돼요', show: () => state.canvas.bgType === 'image' },
      { t: 'slider', p: 'canvas.overlay', l: '덮개 진하기', min: 0, max: 0.9, step: 0.05, u: '', show: () => state.canvas.bgType === 'image', when: () => !!state.canvas.bgImage },
      { t: 'color', p: 'canvas.overlayColor', l: '덮개 색', show: () => state.canvas.bgType === 'image', when: () => !!state.canvas.bgImage },
    ] },
  ],
  save: [
    { sec: '파일 이름', note: '로그 제목을 비우면 글 탭의 제목을 써요. 여러 장일 때는 번호가 자동으로 붙어요.', rows: [
      { t: 'filePreview' },
      { t: 'switch', p: 'file.date', l: '저장 날짜', sub: '예) 20261101' },
      { t: 'text', p: 'file.pair', l: '페어명', ph: '예) 닝닝' },
      { t: 'text', p: 'file.title', l: '로그 제목', ph: '비우면 카드 제목을 써요' },
      { t: 'switch', p: 'file.number', l: '한 장이어도 번호 붙이기', sub: '예) _01' },
    ] },
    { sec: '저장 폴더', rows: [{ t: 'folder' }] },
  ],
};

const labelEl = (l, sub) => h('div', { class: 'row-label' }, l, sub ? h('small', {}, sub) : null);

function segEl(opts, val, onPick, block) {
  const seg = h('div', { class: 'seg' + (block ? ' block' : ''), role: 'radiogroup' });
  opts.forEach(([v, l]) => {
    const b = h('button', { type: 'button', role: 'radio', class: String(v) === String(val) ? 'on' : '' }, l);
    b.addEventListener('click', () => {
      $$('button', seg).forEach((x) => x.classList.toggle('on', x === b));
      onPick(v);
    });
    seg.append(b);
  });
  return seg;
}

function swatchEl(color) {
  const s = h('span', { class: 'swatch' }, h('i'));
  s.firstChild.style.background = color;
  return s;
}

function colorButton(get, set, label) {
  const sw = swatchEl(get());
  const txt = h('span', {}, label || get().toUpperCase());
  const btn = h('button', { type: 'button', class: 'color-btn', title: get().toUpperCase() }, sw, txt);
  btn.addEventListener('click', () => openColorPop(btn, get(), (v) => {
    set(v);
    sw.firstChild.style.background = v;
    btn.title = v.toUpperCase();
    if (!label) txt.textContent = v.toUpperCase();
  }));
  return btn;
}

function fieldEl(d) {
  const val = d.p ? getPath(d.p) : undefined;
  let el;
  switch (d.t) {
    case 'text':
      el = h('div', { class: 'row stack' }, labelEl(d.l),
        h('input', { type: 'text', class: 'input', value: val, placeholder: d.ph || '', oninput: (e) => setPath(d.p, e.target.value) }));
      break;

    case 'switch':
      el = h('label', { class: 'row' }, labelEl(d.l, d.sub),
        h('input', { type: 'checkbox', class: 'switch', role: 'switch', checked: val, onchange: (e) => setPath(d.p, e.target.checked) }));
      break;

    case 'sub':
      el = h('div', { class: 'row row-sub' }, d.l);
      break;

    case 'slider': {
      const show = (v) => `${+(+v).toFixed(3)}${d.u || ''}`;
      const pct = (v) => `${((v - d.min) / (d.max - d.min)) * 100}%`;
      const slider = h('input', { type: 'range', class: 'slider', min: d.min, max: d.max, step: d.step, value: val, 'aria-label': d.l });
      const num = h('input', { type: 'text', class: 'value-input', inputmode: 'decimal', value: show(val), 'aria-label': `${d.l} 값` });
      slider.style.setProperty('--p', pct(val));
      slider.addEventListener('input', () => {
        num.value = show(slider.value);
        slider.style.setProperty('--p', pct(slider.value));
        setPath(d.p, +slider.value);
      });
      num.addEventListener('focus', () => num.select());
      num.addEventListener('keydown', (e) => { if (e.key === 'Enter') num.blur(); });
      num.addEventListener('change', () => {
        let v = parseFloat(num.value);
        if (isNaN(v)) v = getPath(d.p);
        v = Math.min(d.max, Math.max(d.min, v));
        slider.value = v;
        slider.style.setProperty('--p', pct(v));
        num.value = show(v);
        setPath(d.p, v);
      });
      const ptText = (v) => `인쇄 기준 약 ${+(v * 0.75).toFixed(1)}pt`;
      const lab = labelEl(d.l, d.pt ? ptText(val) : (d.sub || null));
      if (d.pt) slider.addEventListener('input', () => { lab.querySelector('small').textContent = ptText(slider.value); });
      if (d.pt) num.addEventListener('change', () => { lab.querySelector('small').textContent = ptText(getPath(d.p)); });
      el = h('div', { class: 'row stack' }, h('div', { class: 'row-top' }, lab, num), slider);
      break;
    }

    case 'maskWords': {
      const m = state.mask || (state.mask = { words: [], kind: '모자이크' });
      const input = h('input', { type: 'text', class: 'input', placeholder: '가릴 단어 (쉼표로 여러 개)', 'aria-label': '가릴 단어' });
      const add = () => { if (addMaskWords(input.value)) { input.value = ''; buildFields(); setTimeout(() => { const i = $('.mask-add input'); if (i) i.focus(); }, 0); } };
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); add(); } });
      const chips = h('div', { class: 'chip-row mask-chips' }, (m.words || []).map((w) => h('button', { type: 'button', class: 'chip mask-chip', title: '눌러서 빼기', onclick: () => { removeMaskWord(w); buildFields(); } }, w, h('span', { class: 'mask-x', html: icon('close') }))));
      const demo = (k, l) => [k, l];
      el = h('div', { class: 'mask-box' },
        h('div', { class: 'row stack' }, h('div', { class: 'mask-add' }, input, h('button', { type: 'button', class: 'btn btn-primary btn-sm', onclick: add }, '추가'))),
        (m.words || []).length ? h('div', { class: 'row stack' }, chips) : h('p', { class: 'footnote', style: 'margin:2px 2px 8px' }, '예: 캐릭터 이름 · 장소 이름 · 닉네임'),
        h('div', { class: 'row stack' }, labelEl('가리는 모양'), segEl([demo('모자이크', '모자이크'), demo('흐림', '흐리게'), demo('가림', '단색')], m.kind || '모자이크', (v) => { setPath('mask.kind', v); })));
      break;
    }

    case 'seg': {
      const seg = segEl(d.o, val, (v) => { setPath(d.p, d.num ? +v : v); if (d.rebuild) buildFields(); if (d.p === 'bubble.avEmpty') buildChars(); }, d.block);
      el = d.block ? h('div', { class: 'row stack' }, labelEl(d.l, d.showSub && d.sub), seg) : h('div', { class: 'row' }, labelEl(d.l, d.showSub && d.sub), seg);
      break;
    }

    case 'select': {
      const opts = typeof d.o === 'function' ? d.o() : d.o;
      el = h('div', { class: 'row' }, labelEl(d.l),
        h('select', { class: 'select', value: String(val), 'aria-label': d.l, onchange: (e) => setPath(d.p, d.num ? +e.target.value : e.target.value) },
          opts.map(([v, l]) => h('option', { value: String(v) }, l))));
      break;
    }

    case 'color':
      el = h('div', { class: 'row' }, labelEl(d.l, d.sub), colorButton(() => getPath(d.p), (v) => setPath(d.p, v)));
      break;

    case 'font': {
      const n = fontName(val, getPath(d.c));
      const f = fontInfo(n);
      const btn = h('button', { type: 'button', class: 'font-btn' },
        h('span', { class: 'fb-name' }, f ? f.label : n),
        h('span', { class: 'fb-chev', html: icon('chevron') }));
      btn.firstChild.style.fontFamily = fontStack(val, getPath(d.c));
      btn.addEventListener('click', () => openFontPop(btn, d));
      el = h('div', { class: 'row stack' }, labelEl(d.l || '서체'), btn);
      break;
    }

    case 'image': {
      const thumb = h('span', { class: 'img-thumb' });
      const refresh = () => { thumb.style.backgroundImage = getPath(d.p) ? `url("${getPath(d.p)}")` : ''; clear.hidden = !getPath(d.p); };
      const input = h('input', { type: 'file', accept: 'image/*', hidden: true });
      input.addEventListener('change', async () => {
        const f = input.files[0];
        input.value = '';
        if (f) await setImagePath(d.p, f).then(refresh);
      });
      const clear = h('button', { type: 'button', class: 'icon-btn sm danger', 'aria-label': '이미지 지우기', html: icon('trash'), onclick: () => { setPath(d.p, ''); refresh(); } });
      el = h('div', { class: 'row' }, labelEl(d.l, d.sub),
        h('div', { class: 'img-field' }, clear, thumb, h('label', { class: 'btn btn-sm' }, '선택', input)));
      refresh();
      break;
    }

    case 'swatches': {
      const row = h('div', { class: 'hp-swatches' });
      d.o.forEach(([l, ...vals]) => {
        const b = h('button', { type: 'button', class: 'hp-sw', title: l, 'aria-label': `${l} 색` }, h('i'), h('span', {}, l));
        b.firstChild.style.background = vals[0];
        if (vals[1]) b.firstChild.style.boxShadow = `inset 0 0 0 4px ${vals[1]}`;
        b.addEventListener('click', () => {
          d.keys.forEach((k, i) => { const ks = k.split('.'); const last = ks.pop(); ks.reduce((o, x) => o[x], state)[last] = vals[i]; });
          changed(); commit(); buildFields();
        });
        row.append(b);
      });
      el = h('div', { class: 'row stack' }, labelEl(d.keys.length > 1 ? '추천 색 조합' : '추천 색'), row);
      break;
    }

    case 'area':
      el = h('div', { class: 'row stack' }, labelEl(d.l, d.sub),
        h('textarea', { class: 'input area-input', rows: 5, placeholder: d.ph || '', oninput: (e) => setPath(d.p, e.target.value) }, val || ''));
      break;

    case 'roomImg': {
      const thumb = h('span', { class: 'img-thumb' });
      const clear = h('button', { type: 'button', class: 'icon-btn sm danger', 'aria-label': '사진 지우기', html: icon('trash'), onclick: () => { setPath(d.p, ''); refresh(); } });
      const refresh = () => { thumb.style.backgroundImage = getPath(d.p) ? `url("${getPath(d.p)}")` : ''; clear.hidden = !getPath(d.p); };
      const input = h('input', { type: 'file', accept: 'image/*', hidden: true });
      input.addEventListener('change', async () => {
        const f = input.files[0];
        input.value = '';
        if (f) { try { setPath(d.p, await shrinkImage(f, 900, false)); commit(); } catch (e) { toast('이미지를 읽지 못했어요'); } refresh(); }
      });
      const urlIn = h('input', { type: 'url', class: 'input', placeholder: 'https://… 이미지 주소', 'aria-label': '마이룸 이미지 링크' });
      const go = async () => {
        const url = urlIn.value.trim();
        if (!/^https?:/i.test(url)) { toast('https:// 로 시작하는 이미지 링크를 넣어 주세요'); return; }
        try {
          const r = await fetch(url);
          if (!r.ok) throw new Error(r.status);
          const blob = await r.blob();
          if (!/^image\//.test(blob.type)) throw new Error('type');
          setPath(d.p, await shrinkImage(blob, 900, false));
          toast('링크의 사진을 넣었어요');
        } catch (e) {
          toast('이 링크는 외부에서 가져오는 걸 막아 두었어요 · 사진을 저장한 뒤 파일로 넣어 주세요', null, 4200);
          return;
        }
        commit(); urlIn.value = ''; refresh();
      };
      urlIn.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) go(); });
      el = h('div', { class: 'row stack' },
        h('div', { class: 'row-top' }, labelEl('마이룸 사진'), h('div', { class: 'img-field' }, clear, thumb, h('label', { class: 'btn btn-sm' }, '파일', input))),
        h('div', { class: 'photo-url' }, urlIn, h('button', { type: 'button', class: 'btn btn-sm', onclick: go }, '링크')));
      refresh();
      break;
    }

    case 'talk': {
      const list = getPath(d.p);
      while (list.length < 5) list.push({ name: '', text: '' });
      const box = h('div', { class: 'talk-rows' });
      list.slice(0, 5).forEach((t, i) => {
        box.append(h('div', { class: 'talk-row' },
          h('input', { type: 'text', class: 'input talk-text', value: t.text, placeholder: `한마디 ${i + 1}`, 'aria-label': `한마디 ${i + 1}`, oninput: (e) => { t.text = e.target.value; changed(); } }),
          h('input', { type: 'text', class: 'input talk-name', value: t.name, placeholder: '이름', 'aria-label': `한마디 ${i + 1} 이름`, oninput: (e) => { t.name = e.target.value; changed(); } })));
      });
      el = h('div', { class: 'row stack' }, box);
      break;
    }

    case 'shapes': {
      const tiles = h('div', { class: 'tiles' });
      SHAPES.forEach(([k, l]) => {
        const t = h('button', { type: 'button', class: 'tile' + (k === val ? ' on' : ''), title: l, html: shapeSvg(k) + `<span>${l}</span>` });
        t.addEventListener('click', () => { $$('.tile', tiles).forEach((x) => x.classList.toggle('on', x === t)); setPath(d.p, k); });
        tiles.append(t);
      });
      el = h('div', { class: 'row stack' }, tiles);
      break;
    }

    case 'measure': {
      el = h('div', { class: 'row' }, labelEl('한 줄 글자 수', ''), h('span', { class: 'measure', id: 'measure-val' }));
      el.querySelector('small') || el.firstChild.append(h('small', { id: 'measure-hint' }));
      break;
    }

    case 'autoDialog': {
      const desc = h('small', { id: 'auto-desc' });
      const btn = h('button', { type: 'button', class: 'btn btn-sm', id: 'auto-btn' });
      btn.addEventListener('click', () => {
        const on = !state.parse.auto;
        setPath('parse.auto', on);
        commit();
        toast(on ? '대사를 모두 말풍선으로 바꿨어요' : '말풍선을 글로 되돌렸어요', { label: '되돌리기', fn: undo });
      });
      el = h('div', { class: 'row auto-card' }, h('div', { class: 'row-label' }, h('strong', {}, '대사 → 말풍선'), desc), btn);
      break;
    }

    case 'narrDelete': {
      const desc = h('small', { id: 'narr-desc' });
      const btn = h('button', { type: 'button', class: 'btn btn-sm', id: 'narr-btn', onclick: deleteNarration }, '나레이션 지우기');
      el = h('div', { class: 'row' }, h('div', { class: 'row-label' }, '말풍선만 남기기', desc), btn);
      break;
    }

    case 'formats': {
      const row = h('div', { class: 'chip-row fmt-chips' });
      DIALOGUE_FORMATS.forEach((f) => {
        const on = state.parse.formats.includes(f.id);
        const b = h('button', { type: 'button', class: 'fchip' + (on ? ' on' : ''), 'aria-pressed': on ? 'true' : 'false' }, f.label);
        b.addEventListener('click', () => {
          const list = state.parse.formats.slice();
          const k = list.indexOf(f.id);
          if (k >= 0) list.splice(k, 1); else list.push(f.id);
          b.classList.toggle('on', k < 0);
          b.setAttribute('aria-pressed', k < 0 ? 'true' : 'false');
          setPath('parse.formats', list);
        });
        row.append(b);
      });
      // 직접 지정한 형식 (× 로 삭제)
      (state.parse.custom || []).forEach((c, idx) => {
        row.append(h('span', { class: 'fchip on custom', title: c.close ? '직접 지정한 형식' : '이 기호로 시작하는 줄 전체' }, customFmtLabel(c.open, c.close),
          h('button', { type: 'button', 'aria-label': '삭제', html: icon('close'), onclick: () => {
            const arr = state.parse.custom.slice(); arr.splice(idx, 1); setPath('parse.custom', arr); buildFields();
          } })));
      });
      const plus = h('button', { type: 'button', class: 'fchip add', 'aria-label': '지문 형식 직접 지정' }, h('span', { class: 'add-ico', html: icon('plus') }), '직접 지정');
      plus.addEventListener('click', () => openCustomFormatPop(plus));
      row.append(plus);
      el = h('div', { class: 'row stack' }, labelEl('지문 형식', '중복 선택 가능'), row);
      break;
    }

    case 'mode': {
      const isPlain = state.parse.mode === 'plain';
      const hint = h('small', { class: 'mode-hint' });
      const paint = (m) => { hint.textContent = m === 'plain' ? '고른 기호로 감싼 줄은 나레이션이 되고, 기호 없는 줄이 말풍선이 돼요' : '고른 기호로 감싼 줄이 말풍선이 되고, 나머지는 나레이션이에요'; };
      paint(isPlain ? 'plain' : 'marked');
      const seg = segEl([['marked', '대사로'], ['plain', '나레이션으로']], state.parse.mode, (v) => { setPath('parse.mode', v); paint(v); }, true);
      el = h('div', { class: 'row stack mode-row' }, h('div', { class: 'row-label' }, '위에서 고른 형식을', hint), seg);
      break;
    }

    case 'folder': {
      el = h('div', { class: 'row stack folder-row', id: 'folder-row' });
      setTimeout(updateFolderUI);
      break;
    }

    case 'boxes': {
      el = h('div', { class: 'row stack box-list' });
      // MISFIT 갤러리처럼 배경 전용 상자는 그 배경일 때만
      const ids = Object.keys(state.boxes || {}).filter((id) => state.text.includes(`(box:${id})`) && boxAllowed(state.boxes[id]));
      if (!ids.length) el.append(h('small', { class: 'muted' }, '아직 넣은 상자가 없어요'));
      ids.forEach((id) => {
        const bx = state.boxes[id];
        const pr = BOX_PRESETS[bx.preset] || BOX_PRESETS.custom;
        const btn = h('button', { type: 'button', class: 'box-item', onclick: () => {
          const f = $(`#stage .hbox[data-box="${CSS.escape(id)}"]`);
          if (f) { f.scrollIntoView({ block: 'center', behavior: 'smooth' }); setTimeout(() => openBoxPop(f, id), 250); } else openBoxPop(btn, id);
        } }, h('b', {}, pr.name), h('span', {}, (bx.head || bx.text || '').split('\n')[0].slice(0, 30) || '(내용 없음)'), h('em', {}, '고치기'));
        el.append(btn);
      });
      break;
    }

    case 'filePreview': {
      el = h('div', { class: 'row file-preview' }, h('span', { class: 'fp-ico', html: icon('image') }), h('code', { id: 'file-preview' }));
      break;
    }

    case 'gradients': {
      const grid = h('div', { class: 'grad-presets' });
      GRADIENTS.forEach(([a, b, ang]) => {
        const btn = h('button', { type: 'button', 'aria-label': `${a} → ${b}` });
        btn.style.background = `linear-gradient(${ang}deg, ${a}, ${b})`;
        btn.addEventListener('click', () => {
          Object.assign(state.canvas, { bg: a, bg2: b, gradAngle: ang, gradType: 'linear' });
          changed(); buildFields();
        });
        grid.append(btn);
      });
      el = h('div', { class: 'row stack' }, labelEl('추천 그라데이션'), grid);
      break;
    }

    case 'patterns': {
      const tiles = h('div', { class: 'tiles pattern' });
      const c = state.canvas;
      PATTERNS.forEach(([k, l]) => {
        const pv = h('span', { class: 'pat-pv' });
        const pc = patternCSS(k, c.patColor, Math.max(0.35, c.patOpacity), k === 'paper' ? 20 : 10);
        pv.style.backgroundColor = c.bg;
        pv.style.backgroundImage = pc.image;
        pv.style.backgroundSize = pc.size;
        const t = h('button', { type: 'button', class: 'tile' + (k === val ? ' on' : '') }, pv, h('span', {}, l));
        t.addEventListener('click', () => { $$('.tile', tiles).forEach((x) => x.classList.toggle('on', x === t)); setPath(d.p, k); });
        tiles.append(t);
      });
      el = h('div', { class: 'row stack' }, tiles);
      break;
    }

    case 'ratio': {
      const tiles = h('div', { class: 'tiles ratio' });
      RATIOS.forEach(([k, l]) => {
        const box = h('span', { class: 'ratio-box' });
        const i = h('i', { class: k === 'auto' ? 'auto' : '' });
        if (k === 'auto') { i.style.width = '18px'; i.style.height = '24px'; }
        else {
          const [a, b] = k.split(':').map(Number);
          const m = 24 / Math.max(a, b);
          i.style.width = `${a * m}px`; i.style.height = `${b * m}px`;
        }
        box.append(i);
        const t = h('button', { type: 'button', class: 'tile' + (k === val ? ' on' : '') }, box, h('span', {}, l));
        t.addEventListener('click', () => {
          $$('.tile', tiles).forEach((x) => x.classList.toggle('on', x === t));
          const was = getPath(d.p);
          setPath(d.p, k);
          if (k === '3:1' && was !== '3:1') applyTwitterHeader();
        });
        tiles.append(t);
      });
      el = h('div', { class: 'row stack' }, tiles);
      break;
    }
  }
  if (el && d.when) conditions.push({ el, when: d.when });
  if (el && d.show) conditions.push({ el, when: d.show, hide: true });
  return el;
}

async function setImagePath(p, file) {
  try {
    setPath(p, await shrinkImage(file, 2000, false));
  } catch (e) { toast('이미지를 읽지 못했어요'); }
}

/* 접이식 섹션: 펼침 상태는 이 브라우저에만 기억 */
const COLLAPSIBLE = { typo: true };
const UI_KEY = 'ninining-ui';
let uiState = (() => { try { return JSON.parse(localStorage.getItem(UI_KEY)) || {}; } catch (e) { return {}; } })();
const saveUi = () => { try { localStorage.setItem(UI_KEY, JSON.stringify(uiState)); } catch (e) { /* 무시 */ } };
function isOpen(pane, sec, idx, def) {
  const o = (uiState.open || {})[pane];
  return o && sec in o ? o[sec] : def !== undefined ? !!def : idx === 0;
}

/* 지문 형식 직접 지정 (칩 목록 끝의 '+ 직접 지정') */
const customFmtLabel = (o, c) => (c ? `${o} 대사 ${c}` : `${o} 대사…`);
function openCustomFormatPop(anchor) {
  const open = h('input', { type: 'text', class: 'input sym', placeholder: '⧼', maxlength: 6, 'aria-label': '여는 기호' });
  const close = h('input', { type: 'text', class: 'input sym', placeholder: '⟯', maxlength: 6, 'aria-label': '닫는 기호 (생략 가능)' });
  const preview = h('div', { class: 'sym-preview' });
  const addBtn = h('button', { type: 'button', class: 'btn btn-primary btn-sm' }, '추가');
  const paint = () => {
    const o = open.value.trim(), c = close.value.trim();
    preview.innerHTML = '';
    addBtn.disabled = !o;
    if (!o) { preview.append(h('span', { class: 'muted' }, '여는 기호를 넣으면 어떻게 인식되는지 보여 드려요')); return; }
    preview.append(h('span', { class: 'sym-ex' }, h('b', {}, o), ' 오늘은 늦었네.', c ? h('b', {}, ' ' + c) : null),
      h('span', { class: 'muted' }, c ? '→ 기호 사이의 글이 대사' : '→ 이 기호로 시작하는 줄 전체가 대사'));
  };
  const add = () => {
    const o = open.value.trim(), c = close.value.trim();
    if (!o) { open.focus(); return; }
    setPath('parse.custom', [...(state.parse.custom || []), { open: o, close: c }]);
    if (!state.parse.auto) state.parse.auto = true;
    closePop();
    buildFields();
    toast(`‘${customFmtLabel(o, c)}’ 형식을 추가했어요`);
  };
  addBtn.addEventListener('click', add);
  [open, close].forEach((x) => {
    x.addEventListener('input', paint);
    x.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) add(); });
  });
  paint();
  const cell = (input, cap, opt) => h('label', { class: 'sym-cell' }, input, h('span', { class: 'sym-cap' + (opt ? ' opt' : '') }, cap));
  openPop(h('div', { class: 'fmt-pop' },
    h('div', { class: 'pop-title' }, '지문 형식 직접 지정'),
    h('div', { class: 'sym-row' }, cell(open, '여는 기호'), h('span', { class: 'sym-mid' }, '대사'), cell(close, '닫는 기호 · 생략 가능', true), addBtn),
    preview), anchor);
  setTimeout(() => open.focus(), 30);
}

function buildFields() {
  conditions = [];
  for (const [key, secs] of Object.entries(SCHEMA)) {
    const box = $(`[data-fields="${key}"]`);
    box.innerHTML = '';
    secs.forEach((s, idx) => {
      const body = [h('div', { class: 'section' }, s.rows.map(fieldEl)), s.note ? h('p', { class: 'footnote' }, s.note) : null];
      if (!COLLAPSIBLE[key]) {
        const parts = [h('div', { class: 'section-title' }, s.sec), ...body.filter(Boolean)];
        if (s.show) parts.forEach((el) => conditions.push({ el, when: s.show, hide: true }));
        box.append(...parts);
        return;
      }
      const open = isOpen(key, s.sec, idx, s.open);
      const wrap = h('div', { class: 'sec-body' + (open ? ' open' : '') }, ...body.filter(Boolean));
      const btn = h('button', { type: 'button', class: 'sec-toggle' + (open ? ' open' : ''), 'aria-expanded': open ? 'true' : 'false' },
        h('span', {}, s.sec, s.off ? h('small', { class: 'sec-off' }, s.off) : null), h('span', { class: 'sec-chev', html: icon('chevdown') }));
      if (s.show) { conditions.push({ el: btn, when: s.show }); conditions.push({ el: wrap, when: s.show }); }
      btn.addEventListener('click', () => {
        const now = !wrap.classList.contains('open');
        wrap.classList.toggle('open', now);
        btn.classList.toggle('open', now);
        btn.setAttribute('aria-expanded', now ? 'true' : 'false');
        uiState.open = uiState.open || {};
        uiState.open[key] = { ...(uiState.open[key] || {}), [s.sec]: now };
        saveUi();
      });
      box.append(btn, wrap);
    });
    if (COLLAPSIBLE[key]) {
      box.prepend(h('div', { class: 'sec-tools' },
        h('button', { type: 'button', class: 'link-btn', onclick: () => setAllSections(key, true) }, '모두 펼치기'),
        h('button', { type: 'button', class: 'link-btn muted', onclick: () => setAllSections(key, false) }, '모두 접기')));
    }
  }
  refreshConditions();
}
function setAllSections(key, open) {
  uiState.open = uiState.open || {};
  uiState.open[key] = Object.fromEntries(SCHEMA[key].map((s) => [s.sec, open]));
  saveUi();
  buildFields();
}

/* =========================================================
   팝오버
   ========================================================= */
const pop = $('#pop');
let popAnchor = null;
let popOnClose = null;

function openPop(content, anchor, onClose, opts = {}) {
  closePop();
  pop.innerHTML = '';
  pop.append(content);
  pop.hidden = false;
  popAnchor = anchor && anchor.nodeType ? anchor : null;
  popOnClose = onClose || null;
  const sheet = isMobile();
  pop.classList.toggle('sheet', sheet);
  pop.classList.toggle('compact', !!opts.beside);
  pop.style.left = pop.style.top = '';
  if (sheet) return;
  const pr = pop.getBoundingClientRect();
  let x, y;
  if (opts.beside) {
    // 이미지 설정: 이미지를 가리지 않도록 오른쪽 → 왼쪽 → 아래 → 위 순서로 빈 곳에
    const r = opts.beside.getBoundingClientRect();
    const g = 14;
    if (r.right + g + pr.width <= innerWidth - 12) { x = r.right + g; y = r.top; }
    else if (r.left - g - pr.width >= 12) { x = r.left - g - pr.width; y = r.top; }
    else if (r.bottom + g + pr.height <= innerHeight - 12) { x = r.left + r.width / 2 - pr.width / 2; y = r.bottom + g; }
    else { x = r.left + r.width / 2 - pr.width / 2; y = r.top - g - pr.height; }
  } else if (popAnchor) {
    const r = popAnchor.getBoundingClientRect();
    x = r.right - pr.width;
    if (x < 12) x = r.left;
    y = r.bottom + 8;
    if (y + pr.height > innerHeight - 12) y = Math.max(12, r.top - pr.height - 8);
  } else {
    x = anchor.x; y = anchor.y;
  }
  pop.style.left = Math.max(12, Math.min(x, innerWidth - pr.width - 12)) + 'px';
  pop.style.top = Math.max(12, Math.min(y, innerHeight - pr.height - 12)) + 'px';
}
function closePop() {
  if (pop.hidden) return;
  pop.hidden = true;
  const cb = popOnClose;
  popOnClose = null;
  popAnchor = null;
  if (cb) cb();
}
document.addEventListener('pointerdown', (e) => {
  if (!pop.hidden && !pop.contains(e.target) && !(popAnchor && popAnchor.contains(e.target))) closePop();
  const menu = $('#menu');
  if (!menu.hidden && !menu.contains(e.target) && !$('#btn-more').contains(e.target)) menu.hidden = true;
  const nm = $('#notice-menu');
  if (nm && !nm.hidden && !nm.contains(e.target) && !$('#btn-notice').contains(e.target)) nm.hidden = true;
}, true);

/* 내 팔레트: 자주 쓰는 색을 저장해 두고 모든 색 고르기 창에서 바로 꺼내 씀 (+ 저장 · 편집으로 빼기) */
const PAL_MAX = 16;
const isHex = (c) => /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(c || '');
function myPaletteRow(getCur, onPick) {
  const row = h('div', { class: 'my-pal' });
  let edit = false;
  const keep = (e) => e.preventDefault(); // 글자 선택(글자색 · 형광펜)을 잃지 않게
  const draw = () => {
    const pal = state.palette || [];
    row.replaceChildren();
    row.append(h('div', { class: 'my-pal-head' }, h('span', {}, '내 팔레트'),
      pal.length ? h('button', { type: 'button', class: 'link-btn muted', onmousedown: keep, onclick: () => { edit = !edit; draw(); } }, edit ? '완료' : '편집') : null));
    const dots = h('div', { class: 'my-pal-dots' + (edit ? ' editing' : '') });
    const cur = String(getCur() || '').toLowerCase();
    pal.forEach((c) => {
      const b = h('button', { type: 'button', class: 'sc-dot' + (!edit && c === cur ? ' on' : ''), 'data-c': c, title: edit ? `${c.toUpperCase()} 빼기` : c.toUpperCase(), 'aria-label': edit ? `${c} 팔레트에서 빼기` : c, onmousedown: keep });
      b.style.background = c;
      b.addEventListener('click', () => {
        if (edit) { state.palette = pal.filter((x) => x !== c); save(); if (!state.palette.length) edit = false; }
        else onPick(c);
        draw();
      });
      dots.append(b);
    });
    if (!edit && pal.length < PAL_MAX) dots.append(h('button', { type: 'button', class: 'my-pal-add', title: '지금 색을 팔레트에 저장', 'aria-label': '지금 색을 팔레트에 저장', onmousedown: keep, html: icon('plus'), onclick: () => {
      const c = String(getCur() || '').trim().toLowerCase();
      if (!isHex(c)) { toast('저장할 색을 먼저 골라 주세요'); return; }
      if (pal.includes(c)) { toast('이미 팔레트에 있는 색이에요'); return; }
      state.palette = [...pal, c]; save(); draw();
    } }));
    if (!pal.length) dots.append(h('small', { class: 'my-pal-hint' }, '색을 고른 뒤 +를 누르면 여기에 저장돼요'));
    row.append(dots);
  };
  draw();
  return row;
}
function openColorPop(anchor, value, onPick) {
  let cur = value;
  const hex = h('input', { type: 'text', class: 'input', value: value.toUpperCase(), maxlength: 9, 'aria-label': '색상 코드' });
  const native = h('input', { type: 'color', value: /^#[0-9a-f]{6}$/i.test(value) ? value : '#000000', 'aria-label': '직접 고르기' });
  const grid = h('div', { class: 'palette' });
  const mark = () => $$('button', grid).forEach((b) => b.classList.toggle('on', b.dataset.c.toLowerCase() === cur.toLowerCase()));
  const pick = (v, fromHex) => {
    cur = v;
    if (!fromHex) hex.value = v.toUpperCase();
    if (/^#[0-9a-f]{6}$/i.test(v)) native.value = v;
    mark();
    onPick(v);
  };
  SWATCHES.forEach((c) => {
    const b = h('button', { type: 'button', 'data-c': c, 'aria-label': c });
    b.style.background = c;
    b.addEventListener('click', () => pick(c));
    grid.append(b);
  });
  mark();
  native.addEventListener('input', () => pick(native.value));
  hex.addEventListener('input', () => {
    let v = hex.value.trim();
    if (v && v[0] !== '#') v = '#' + v;
    if (/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(v)) pick(v, true);
  });
  hex.addEventListener('keydown', (e) => { if (e.key === 'Enter') closePop(); });
  openPop(h('div', {}, grid,
    h('div', { class: 'color-custom' }, hex, h('label', { class: 'native-color', title: '직접 고르기' }, native)),
    myPaletteRow(() => cur, (c) => pick(c))), anchor);
}

function openFontPop(anchor, d) {
  const cur = getPath(d.p);
  const custom = getPath(d.c);
  const list = h('div', { class: 'font-list' });
  let group = null;
  for (const f of FONTS) {
    if (f.g !== group) { group = f.g; list.append(h('div', { class: 'font-group' }, FONT_GROUPS[f.g])); }
    const on = !custom.trim() && f.n === cur;
    const name = h('span', {}, f.label);
    name.style.fontFamily = previewFamily(f);
    const item = h('button', { type: 'button', class: 'font-item' + (on ? ' on' : '') }, name, h('span', { class: 'ck', html: icon('check') }));
    item.addEventListener('click', () => {
      state[d.c.split('.')[0]][d.c.split('.')[1]] = '';
      setPath(d.p, f.n);
      closePop();
      buildFields();
    });
    list.append(item);
    loadPreviewFont(f, name);
  }
  const customIn = h('input', { type: 'text', class: 'input', value: custom, placeholder: '설치된 서체 또는 스킨의 @font-face 이름' });
  customIn.addEventListener('change', () => { setPath(d.c, customIn.value); buildFields(); });
  customIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') { customIn.blur(); closePop(); } });
  openPop(h('div', {}, list, h('div', { class: 'pop-label' }, '직접 입력'), customIn), anchor);
  const onEl = $('.font-item.on', pop);
  if (onEl) pop.scrollTop = Math.max(0, onEl.offsetTop - pop.clientHeight / 2);
}

/* 말풍선 개별 편집 */
function openBubbleEditor(key, anchor) {
  closePop();
  editingKey = key;
  $$('#stage .msg').forEach((m) => m.classList.toggle('editing', m.dataset.key === key));
  const label = key.split('|')[1] || '';

  const build = () => {
    const o = state.overrides[key] || {};
    const update = (k, v) => {
      const next = { ...(state.overrides[key] || {}) };
      if (v) next[k] = v; else delete next[k];
      if (Object.keys(next).length) state.overrides[key] = next; else delete state.overrides[key];
      changed();
      wrap.replaceWith(build());
    };

    const chips = h('div', { class: 'speaker-chips' });
    const chip = (v, text, ch) => {
      const b = h('button', { type: 'button', class: ((o.speaker || '') === v ? 'on' : '') + (ch ? ' has-av' : '') });
      if (ch) {
        const av = h('span', { class: 'qi-av' });
        if (ch.avatar) av.style.backgroundImage = `url("${ch.avatar}")`;
        else { av.textContent = [...(ch.name || '?')][0]; av.style.background = avatarColor(ch, ch.name); }
        b.append(av);
      }
      b.append(text);
      b.addEventListener('click', () => update('speaker', v));
      chips.append(b);
    };
    chip('', '자동');
    chip('__none', '없음');
    state.chars.forEach((c) => chip(c.id, c.name || '(이름 없음)', c));

    const tiles = h('div', { class: 'tiles' });
    [['', '자동'], ...SHAPES].forEach(([k, l]) => {
      const t = h('button', { type: 'button', class: 'tile' + ((o.shape || '') === k ? ' on' : ''), html: shapeSvg(k || 'auto') + `<span>${l}</span>` });
      t.addEventListener('click', () => update('shape', k));
      tiles.append(t);
    });

    const wrap = h('div', {},
      h('div', { class: 'pop-title' }, `“${label}”`),
      h('div', { class: 'pop-label' }, '화자'), chips,
      h('div', { class: 'pop-label' }, '위치'), segEl([['', '자동'], ...SIDES], o.side || '', (v) => update('side', v), true),
      h('div', { class: 'pop-label' }, '모양'), tiles,
      h('div', { class: 'pop-label' }, '말풍선 안 사진'),
      bubblePhotoRow(key, o, () => wrap.replaceWith(build())),
      h('div', { class: 'pop-label' }, '옆 작은 글자', h('small', { class: 'pop-sub' }, '메신저처럼 말풍선 옆에')),
      (() => {
        const setMeta = (k, v) => {
          const next = { ...(state.overrides[key] || {}) };
          if (v) next[k] = v; else delete next[k];
          if (Object.keys(next).length) state.overrides[key] = next; else delete state.overrides[key];
          changed();
        };
        const cnt = h('input', { type: 'text', class: 'input', value: o.count || '', maxlength: 8, placeholder: '숫자 · 읽음', 'aria-label': '숫자 · 읽음', oninput: (e) => setMeta('count', e.target.value.trim()) });
        const tm = h('input', { type: 'text', class: 'input', value: o.time || '', maxlength: 16, placeholder: '시간 (예: 오후 11:42)', 'aria-label': '시간', oninput: (e) => setMeta('time', e.target.value.trim()) });
        const quick = (v) => h('button', { type: 'button', class: 'chip sm', onclick: () => { cnt.value = v; setMeta('count', v); } }, v);
        return h('div', { class: 'b-meta-edit' }, h('div', { class: 'b-meta-in' }, cnt, tm), h('div', { class: 'chip-row' }, quick('1'), quick('2'), quick('읽음')));
      })(),
      h('div', { class: 'pop-foot' },
        h('div', {},
          h('button', { type: 'button', class: 'link-btn', onclick: () => { delete state.overrides[key]; changed(); wrap.replaceWith(build()); } }, '초기화'),
          h('button', { type: 'button', class: 'link-btn danger', onclick: () => { state.overrides[key] = { asText: true }; changed(); closePop(); toast('말풍선을 글로 되돌렸어요', { label: '되돌리기', fn: undo }); } }, '말풍선 해제')),
        h('button', { type: 'button', class: 'btn btn-primary btn-sm', onclick: closePop }, '완료')));
    return wrap;
  };

  openPop(build(), anchor, () => {
    editingKey = null;
    $$('#stage .msg.editing').forEach((m) => m.classList.remove('editing'));
  });
}

$('#stage').addEventListener('click', (e) => {
  if (e.target.closest('.sticker') || e.target.closest('.rs-handle')) return;
  const th = e.target.closest('.typo-hint');
  if (th) { e.stopPropagation(); openTypoPop(th); return; }
  const fig = e.target.closest('.inline-img');
  if (fig) { selectImage('inline', fig.dataset.img); return; }
  if (e.target.closest('.memo-note')) return; // 메모 고르기 · 옮기기는 memoMove에서
  const memo = e.target.closest('.anno');
  if (memo) { editMemoFromPreview(memo); return; }
  const tw = e.target.closest('.tbl-wrap[data-line]');
  if (tw) { openTableEdit(tw, +tw.dataset.line, +tw.dataset.n); return; }
  const hr = e.target.closest('hr.divider[data-line]');
  if (hr) {
    const li = +hr.dataset.line;
    const cur = (hr.className.match(/hr-(\w+)/) || [])[1];
    openHrPop(hr, cur, (k) => {
      const lines = src.value.split('\n');
      if (!HR_RE.test((lines[li] || '').trim())) return;
      commit(); lines[li] = hrLine(k); src.value = lines.join('\n'); state.text = src.value; changed(); commit();
    });
    return;
  }
  const hb = e.target.closest('.hbox');
  if (hb) { openBoxPop(hb, hb.dataset.box); return; }
  const wb = e.target.closest('.narr.was-bubble');
  if (wb) {
    const key = wb.dataset.key;
    openPop(h('div', {},
      h('div', { class: 'pop-title' }, '글로 되돌린 대사예요'),
      h('button', { type: 'button', class: 'btn btn-primary btn-block', onclick: () => {
        const o = { ...(state.overrides[key] || {}) }; delete o.asText;
        if (Object.keys(o).length) state.overrides[key] = o; else delete state.overrides[key];
        changed(); closePop();
      } }, '다시 말풍선으로')), wb);
    return;
  }
  const msg = e.target.closest('.msg');
  if (!msg) return;
  openBubbleEditor(msg.dataset.key, msg.querySelector('.bubble') || { x: e.clientX + 12, y: e.clientY + 12 });
});

/* =========================================================
   패널: 탭 · 텍스트 · 템플릿 · 캐릭터 · 스킨
   ========================================================= */
let activePane = 'text';

const tabOf = (paneId) => TABS.find((t) => t.id === paneId || t.subs.includes(paneId)) || TABS[0];
let activeTab = 'write';
function buildRail() {
  const rail = $('#rail');
  rail.innerHTML = '';
  TABS.forEach((t) => rail.append(h('button', { type: 'button', class: 'rail-item', 'data-pane': t.id, html: icon(t.icon) + `<span>${t.label}</span>`, onclick: () => setPane(t.id, true) })));
  // 패널 맨 위: 설정 찾기 + 탭 이름 + 하위 탭
  if (!$('#tab-head')) $('#panel-scroll').prepend(h('div', { id: 'tab-head', class: 'tab-head' }));
  buildSettingSearch();
}
function paintTabHead() {
  const head = $('#tab-head');
  if (!head) return;
  const t = tabOf(activePane);
  const pane = PANES.find((x) => x.id === activePane) || {};
  let box = $('.tab-title', head);
  if (!box) { box = h('div', { class: 'tab-title' }); head.append(box); }
  box.replaceChildren(...[
    h('div', { class: 'tab-title-row' }, h('h2', {}, t.label),
      h('button', { type: 'button', class: 'find-toggle', 'aria-label': '설정 찾기', title: '설정 찾기', html: icon('search'), onclick: () => openSettingFind() })),
    t.subs.length > 1 ? h('div', { class: 'sub-tabs', role: 'tablist' }, ...t.subs.map((id) => h('button', { type: 'button', role: 'tab', class: id === activePane ? 'on' : '', 'aria-selected': id === activePane ? 'true' : 'false', onclick: () => setPane(id, false) }, (PANES.find((x) => x.id === id) || {}).label))) : null,
    pane.desc ? h('p', {}, pane.desc) : null].filter(Boolean));
}

function setPane(id, fromUser) {
  // 큰 탭 id면 그 탭에서 마지막으로 본 하위 화면으로
  const tab = tabOf(id);
  if (id === tab.id) id = (uiState.lastSub || {})[tab.id] && tab.subs.includes(uiState.lastSub[tab.id]) ? uiState.lastSub[tab.id] : tab.subs[0];
  const same = id === activePane && tab.id === activeTab;
  activePane = id; activeTab = tab.id;
  uiState.lastSub = { ...(uiState.lastSub || {}), [tab.id]: id }; saveUi();
  $$('.rail-item').forEach((b) => b.classList.toggle('on', b.dataset.pane === tab.id));
  $$('.pane').forEach((p) => p.classList.toggle('on', p.dataset.pane === id));
  paintTabHead();
  if (!same) $('#panel-scroll').scrollTop = 0;
  if (fromUser && isMobile()) setSheet(!(same && sheetOpen()));
  if (typeof pvUpdate === 'function') pvUpdate();
}

/* ---------- 설정 찾기: 이름 · 묶음 · 비슷한 말로 찾아 그 자리로 ---------- */
const FIND_SYN = [
  ['행간', '줄 간격 줄간격 줄높이'], ['자간', '글자 간격 글자간격'], ['크기', '글자 크기 사이즈'], ['굵기', '볼드 두께'],
  ['글꼴', '서체 폰트'], ['색', '컬러 색깔'], ['정렬', '가운데 왼쪽 오른쪽'], ['여백', '패딩 간격 마진'], ['배경', '바탕'], ['바탕', '배경'],
  ['비율', '사이즈 판형 크기'], ['말풍선', '버블 대사'], ['사진', '프로필 아바타 얼굴'], ['형광펜', '하이라이트 강조'], ['그림자', '쉐도우'],
];
const FIND_PANE = { text: 'text', bubble: 'bubble', typo: 'typo', canvas: 'canvas', canvasbg: 'skin', save: 'template' };
// 설정 칸 말고도 찾을 수 있는 곳
const FIND_EXTRA = [
  ['템플릿', 'tpl', '#template-grid', '디자인 한 번에 바꾸기 테마'],
  ['나레이션 지우기', 'text', '#narr-btn', '지문 삭제 대사만 말풍선만 남기기 나레이션 삭제'],
  ['캐릭터 추가', 'chars', '#btn-add-char', '사람 인물 등장인물'],
  ['캐릭터 한 번에 여러 명', 'chars', '#bulk-names', '사람 이름 쉼표'],
  ['캐릭터 별명 · 보일 이름', 'chars', '#chars-list', '닉네임 다른 이름 설명'],
  ['등록 배경 (웨딩 · 크리스마스 · 장르)', 'skin', '#html-presets', 'HTML 배경 스킨 테마'],
  ['HTML 배경 코드', 'skin', '#html-bg', '배경 코드 직접'],
  ['CSS 스킨', 'skin', '#skin-css', '스킨 코드 모양'],
  ['내 스킨 만들기 (AI)', 'skin', '#ai-skin-help', 'AI 프롬프트 스킨 만들기 저장'],
  ['글 자리 여백', 'skin', '#bg-pad', '테두리 겹침 여백'],
  ['프리셋 저장 · 불러오기', 'template', '#style-name', '내 양식 설정 저장'],
  ['설정 파일 내려받기', 'template', '#btn-style-file', '백업 내보내기'],
  ['정밀 검사 (맞춤법)', 'text', '.ft-spell', '오타 맞춤법 사전'],
  ['찾아 바꾸기', 'text', '#fmt-bar', '찾기 바꾸기'],
];
function settingIndex() {
  const out = [];
  for (const [key, secs] of Object.entries(SCHEMA)) {
    const pane = FIND_PANE[key];
    if (!pane) continue;
    secs.forEach((sc) => {
      // 지금 배경 · 글에서 보이지 않는 묶음 · 칸은 빼고 찾음
      if (sc.show && !sc.show() && !sc.off) return;
      out.push({ label: sc.sec, where: sc.sec, pane, key, sec: sc.sec, kind: 'sec' });
      sc.rows.forEach((d) => {
        if (d.show && !d.show()) return;
        const label = d.l || (d.t === 'font' ? '글꼴' : d.t === 'shapes' ? '말풍선 모양' : d.t === 'ratio' ? '비율' : '');
        if (label) out.push({ label, sub: d.sub || '', where: sc.sec, pane, key, sec: sc.sec, kind: 'row', find: label });
      });
    });
  }
  FIND_EXTRA.forEach(([label, pane, sel, words]) => out.push({ label, sub: '', where: '', pane, sel, words, kind: 'extra' }));
  return out;
}
const normFind = (t) => (t || '').toLowerCase().replace(/[\s·.,()]/g, '');
function findSettings(q) {
  const n = normFind(q);
  if (!n) return [];
  return settingIndex().map((it) => {
    let hay = `${it.label} ${it.where} ${it.sub || ''} ${it.words || ''}`;
    FIND_SYN.forEach(([w, syn]) => { if (hay.includes(w)) hay += ` ${syn}`; });
    const h0 = normFind(hay), l0 = normFind(it.label);
    const score = l0.startsWith(n) ? 3 : l0.includes(n) ? 2 : h0.includes(n) ? 1 : 0;
    return { it, score };
  }).filter((x) => x.score).sort((a, b) => b.score - a.score || (a.it.kind === 'sec' ? -1 : 1)).slice(0, 12).map((x) => x.it);
}
function goSetting(it) {
  setPane(it.pane, false);
  if (isMobile()) setSheet(true);
  requestAnimationFrame(() => {
    let el = null;
    if (it.sel) el = $(it.sel);
    else {
      const box = $(`[data-fields="${it.key}"]`);
      // 접힌 묶음이면 펼침
      const btn = [...box.querySelectorAll('.sec-toggle')].find((b) => b.firstElementChild && b.firstElementChild.firstChild && b.firstElementChild.firstChild.textContent === it.sec);
      if (btn && !btn.classList.contains('open')) btn.click();
      if (it.kind === 'row') el = [...box.querySelectorAll('.row-label, .pop-label, .row > label')].find((x) => (x.firstChild && x.firstChild.textContent || '').trim() === it.find);
      if (!el) el = btn || [...box.querySelectorAll('.section-title')].find((x) => x.textContent.trim() === it.sec);
    }
    if (!el) return;
    if (el.closest('[hidden]') || getComputedStyle(el).display === 'none') { toast('지금 설정에서는 보이지 않는 항목이에요'); return; }
    const row = el.closest('.row, .section, details, .sec-toggle') || el;
    if (row.tagName === 'DETAILS') row.open = true;
    row.scrollIntoView({ block: 'center', behavior: 'smooth' });
    row.classList.remove('find-flash'); void row.offsetWidth; row.classList.add('find-flash');
  });
}
function buildSettingSearch() {
  const head = $('#tab-head');
  if (!head || $('.set-find', head)) return;
  const input = h('input', { type: 'search', class: 'input set-find-in', placeholder: '설정 찾기 (예: 줄 간격, 이름 색, 배경)', 'aria-label': '설정 찾기', autocomplete: 'off' });
  const list = h('div', { class: 'set-find-list', role: 'listbox', hidden: true });
  let items = [], sel = 0;
  const TAB_NAME = (pane) => { const t = tabOf(pane); const sub = PANES.find((x) => x.id === pane); return t.subs.length > 1 ? `${t.label} › ${sub ? sub.label : ''}` : t.label; };
  const paint = () => {
    items = findSettings(input.value);
    list.hidden = !input.value.trim();
    list.replaceChildren(...(items.length ? items.map((it, i) => h('button', { type: 'button', role: 'option', class: 'set-find-item' + (i === sel ? ' on' : ''), onmousedown: (e) => e.preventDefault(), onclick: () => pick(it) },
      h('b', {}, it.label), h('small', {}, [TAB_NAME(it.pane), it.where && it.where !== it.label ? it.where : null].filter(Boolean).join(' › ')))) : [h('div', { class: 'set-find-none' }, '찾는 설정이 없어요')]));
  };
  const closeFind = () => { input.value = ''; list.hidden = true; head.classList.remove('finding'); };
  const pick = (it) => { closeFind(); input.blur(); goSetting(it); };
  input.addEventListener('input', () => { sel = 0; paint(); });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(items.length - 1, sel + 1); paint(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); paint(); }
    else if (e.key === 'Enter' && items[sel]) { e.preventDefault(); pick(items[sel]); }
    else if (e.key === 'Escape') { closeFind(); input.blur(); }
  });
  input.addEventListener('blur', () => setTimeout(() => { list.hidden = true; if (!input.value.trim()) head.classList.remove('finding'); }, 120));
  input.addEventListener('focus', () => { if (input.value.trim()) paint(); });
  head.prepend(h('div', { class: 'set-find' }, h('span', { class: 'set-find-ico', html: icon('search') }), input,
    h('button', { type: 'button', class: 'set-find-x', onmousedown: (e) => e.preventDefault(), onclick: () => { closeFind(); input.blur(); } }, '취소'), list));
}
function openSettingFind() {
  const head = $('#tab-head');
  if (!head) return;
  head.classList.add('finding');
  const input = $('.set-find-in', head);
  if (input) input.focus();
}

const sheetOpen = () => $('#app').classList.contains('sheet-open');
function setSheet(open) { $('#app').classList.toggle('sheet-open', open); if (!open) $('#app').classList.remove('sheet-full'); }
const setSheetFull = (on) => { $('#app').classList.toggle('sheet-full', on); if (on) $('#app').classList.add('sheet-open'); };

/* 편집 패널 너비: 오른쪽 가장자리를 끌어서 조절 (데스크톱), 더블클릭하면 원래대로 */
(function panelResizer() {
  const ws = $('.workspace');
  const grip = $('#panel-resizer');
  const MIN = 320, MAX = 760, DEF = 392;
  const apply = (w) => ws.style.setProperty('--panel-w', `${Math.round(Math.min(MAX, Math.max(MIN, w)))}px`);
  if (uiState.panelW) apply(uiState.panelW);
  let x0 = null, w0 = 0;
  grip.addEventListener('pointerdown', (e) => {
    if (isMobile()) return;
    x0 = e.clientX; w0 = $('#panel').offsetWidth;
    grip.setPointerCapture(e.pointerId);
    document.body.classList.add('resizing');
  });
  grip.addEventListener('pointermove', (e) => { if (x0 != null) apply(w0 + e.clientX - x0); });
  const end = () => {
    if (x0 == null) return;
    x0 = null;
    document.body.classList.remove('resizing');
    uiState.panelW = $('#panel').offsetWidth; saveUi();
  };
  grip.addEventListener('pointerup', end);
  grip.addEventListener('pointercancel', end);
  grip.addEventListener('dblclick', () => { apply(DEF); uiState.panelW = DEF; saveUi(); });
  grip.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    apply($('#panel').offsetWidth + (e.key === 'ArrowRight' ? 24 : -24));
    uiState.panelW = $('#panel').offsetWidth; saveUi();
  });
})();

(function sheetGestures() {
  const handle = $('#sheet-handle');
  const panel = $('#panel');
  let y0 = null, dy = 0, h0 = 0;
  const full = () => $('#app').classList.contains('sheet-full');
  handle.addEventListener('pointerdown', (e) => {
    y0 = e.clientY; dy = 0; h0 = panel.offsetHeight;
    handle.setPointerCapture(e.pointerId);
    panel.style.transition = 'none';
  });
  handle.addEventListener('pointermove', (e) => {
    if (y0 == null) return;
    dy = e.clientY - y0;
    // 위로: 시트가 따라 커짐 · 아래로: 시트가 따라 내려감
    if (dy < 0) { panel.style.height = `${Math.min(window.innerHeight * 0.92, h0 - dy)}px`; panel.style.transform = 'none'; }
    else { panel.style.height = ''; panel.style.transform = `translateY(${dy}px)`; }
  });
  const end = () => {
    if (y0 == null) return;
    panel.style.transition = '';
    panel.style.transform = '';
    panel.style.height = '';
    if (Math.abs(dy) < 4) setSheetFull(!full()); // 누르기: 크게 ↔ 보통
    else if (dy < -50) setSheetFull(true);
    else if (dy > 70) { if (full()) setSheetFull(false); else setSheet(false); }
    y0 = null;
  };
  handle.addEventListener('pointerup', end);
  handle.addEventListener('pointercancel', end);
})();

/* 텍스트 편집 */
const src = $('#src');
let srcTimer;
// 휴대폰: 글을 쓰려고 누르면 시트를 크게 (키보드가 올라와도 쓰는 칸이 보이게)
src.addEventListener('focus', () => { if (isMobile()) setSheetFull(true); });
src.addEventListener('input', () => {
  state.text = src.value;
  updateStats();
  refreshConditions();
  clearTimeout(srcTimer);
  // 긴 글이라 그리는 데 오래 걸리면 입력이 멈출 때까지 조금 더 기다렸다 그림 (글자 입력이 끊기지 않게)
  srcTimer = setTimeout(changed, Math.min(450, 120 + lastRenderMs * 2));
});
dropTarget($('.editor-card'), isTextFile, async (f) => insertSnippet(await f.text(), '', false));

/* 입력창 글자 바꾸기 (가능하면 브라우저 기본 실행 취소 기록에 남김) */
function replaceRange(s, e, text) {
  src.focus();
  src.setSelectionRange(s, e);
  let ok = false;
  try { ok = text ? document.execCommand('insertText', false, text) : document.execCommand('delete'); } catch (err) { ok = false; }
  if (!ok) { src.setRangeText(text, s, e, 'end'); src.dispatchEvent(new Event('input')); }
}

/* 구분선 모양 고르기: 넣을 때 · 미리보기에서 구분선을 눌렀을 때 */
function openHrPop(anchor, cur, onPick) {
  const grid = h('div', { class: 'hr-pick' });
  HR_KINDS.forEach(([k, name]) => {
    const b = h('button', { type: 'button', class: 'hr-opt' + (k === cur ? ' on' : ''), onmousedown: (e) => e.preventDefault(), onclick: () => { closePop(); onPick(k); } },
      h('span', { class: 'hr-demo' }, h('hr', { class: `divider hr-${k}` })), h('small', {}, name));
    grid.append(b);
  });
  openPop(h('div', {}, h('div', { class: 'pop-title' }, cur ? '구분선 모양 바꾸기' : '구분선 넣기'), grid), anchor);
}
/* 표 편집: 칸을 골라 색 · 정렬 바꾸기 (글 속 | {#색 =} 내용 | 으로 저장) */
const CELL_COLORS = ['#fff3bf', '#ffe3e3', '#e3fafc', '#d3f9d8', '#e5dbff', '#f1f3f5', '#ffd8a8', '#7ed957'];
function openTableEdit(anchor, line0, nLines) {
  const read = () => {
    const lines = src.value.split('\n');
    const rows = [];
    for (let i = 0; i < nLines; i++) {
      const l = (lines[line0 + i] || '').trim();
      if (!TBL_ROW.test(l)) return null;
      if (i === 1 && TBL_SEP.test(l.replace(/\s+/g, ''))) continue;
      rows.push({ li: line0 + i, cells: tableCells(l) });
    }
    return { lines, rows };
  };
  if (!read()) return;
  const sel = new Set();
  const grid = h('div', { class: 'tbe-grid' });
  const draw = () => {
    const r = read(); if (!r) { closePop(); return; }
    grid.innerHTML = '';
    const cols = Math.max(...r.rows.map((x) => x.cells.length));
    grid.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
    r.rows.forEach((row, ri) => { for (let ci = 0; ci < cols; ci++) {
      const cd = cellParse(row.cells[ci] || '');
      const key = `${ri}:${ci}`;
      const b = h('button', { type: 'button', class: 'tbe-cell' + (sel.has(key) ? ' on' : ''), onclick: () => { sel.has(key) ? sel.delete(key) : sel.add(key); draw(); } },
        (cd.txt.replace(/\[\[[^|]*\||\]\]|\*\*|__|==/g, '') || ' ').slice(0, 8));
      if (cd.bg) b.style.background = cd.bg;
      if (cd.al) b.style.textAlign = cd.al;
      grid.append(b);
    } });
  };
  const apply = (fn) => {
    if (!sel.size) { toast('바꿀 칸을 먼저 눌러 골라 주세요'); return; }
    const r = read(); if (!r) return;
    sel.forEach((key) => {
      const [ri, ci] = key.split(':').map(Number);
      const row = r.rows[ri]; if (!row) return;
      while (row.cells.length <= ci) row.cells.push('');
      const cd = cellParse(row.cells[ci]);
      fn(cd);
      const pre = cd.bg || cd.mk ? `{${[cd.bg, cd.mk].filter(Boolean).join(' ')}} ` : '';
      row.cells[ci] = pre + cd.txt.trim();
    });
    r.rows.forEach((row) => { r.lines[row.li] = `| ${row.cells.join(' | ')} |`; });
    commit(); src.value = r.lines.join('\n'); state.text = src.value; changed(); commit();
    draw();
  };
  const colors = h('div', { class: 'shadow-colors' });
  CELL_COLORS.forEach((c) => { const b = h('button', { type: 'button', class: 'sc-dot', 'aria-label': c, onclick: () => apply((cd) => { cd.bg = c; }) }); b.style.background = c; colors.append(b); });
  const pick = h('input', { type: 'color', class: 'sc-pick', value: '#fff3bf', 'aria-label': '직접 고르기', onchange: (e) => apply((cd) => { cd.bg = e.target.value; }) });
  colors.append(pick, h('button', { type: 'button', class: 'link-btn muted', style: 'margin-left:4px', onclick: () => apply((cd) => { cd.bg = ''; }) }, '색 없음'));
  const alBtn = (mk, lab) => h('button', { type: 'button', class: 'btn btn-sm', onclick: () => apply((cd) => { cd.mk = mk; }) }, lab);
  draw();
  openPop(h('div', { class: 'tbe-pop' },
    h('div', { class: 'pop-title' }, '표 칸 꾸미기'),
    h('p', { class: 'memo-tip', style: 'margin:0 2px 8px' }, '바꿀 칸을 눌러 고르고(여러 칸 가능) 색이나 정렬을 눌러요.'),
    grid,
    h('div', { class: 'tbe-tools' },
      h('button', { type: 'button', class: 'link-btn', onclick: () => { const r = read(); if (!r) return; r.rows.forEach((row, ri) => row.cells.forEach((_, ci) => sel.add(`${ri}:${ci}`))); draw(); } }, '모두 고르기'),
      h('button', { type: 'button', class: 'link-btn muted', onclick: () => { sel.clear(); draw(); } }, '고르기 풀기')),
    h('div', { class: 'pop-label' }, '칸 색'), colors, myPaletteRow(() => pick.value, (c) => { pick.value = /^#[0-9a-f]{6}$/i.test(c) ? c : pick.value; apply((cd) => { cd.bg = c; }); }),
    h('div', { class: 'pop-label' }, '정렬'),
    h('div', { class: 'tbe-al' }, alBtn('<', '왼쪽'), alBtn('=', '가운데'), alBtn('>', '오른쪽'), alBtn('', '기본')),
    h('div', { class: 'pop-foot' }, h('span'), h('button', { type: 'button', class: 'btn btn-primary btn-sm', onclick: closePop }, '완료'))), anchor, null, { beside: anchor });
}
/* 표 넣기: 줄 · 칸 수를 골라 | 칸 | 칸 | 틀을 넣음 */
function openTablePop(anchor) {
  const st = { r: 3, c: 3, head: true };
  const num = (k, lab, min, max) => {
    const out = h('output', {}, String(st[k]));
    const sl = h('input', { type: 'range', class: 'slider', min, max, step: 1, value: st[k], 'aria-label': lab });
    const pct = (v) => `${((v - min) / (max - min)) * 100}%`;
    sl.style.setProperty('--p', pct(sl.value));
    sl.addEventListener('input', () => { st[k] = +sl.value; out.textContent = sl.value; sl.style.setProperty('--p', pct(sl.value)); });
    return [h('div', { class: 'pop-label row-top' }, lab, out), sl];
  };
  const ok = () => {
    closePop();
    const row = (t) => `| ${Array.from({ length: st.c }, (_, i) => t(i)).join(' | ')} |`;
    const lines = [];
    if (st.head) { lines.push(row((i) => `제목${i + 1}`)); lines.push(row(() => '---')); }
    for (let i = 0; i < st.r; i++) lines.push(row(() => '  '));
    insertSnippet(lines.join('\n') + '\n', '', true);
  };
  openPop(h('div', {},
    h('div', { class: 'pop-title' }, '표 넣기'),
    ...num('r', '줄 수', 1, 10), ...num('c', '칸 수', 2, 6),
    h('p', { class: 'memo-tip', style: 'margin:8px 2px 0' }, '칸 사이는 | 로 나뉘어요. 넣은 뒤 미리보기에서 표를 누르면 칸 색 · 정렬을 바꿀 수 있어요.'),
    h('div', { class: 'pop-foot' }, h('span'), h('button', { type: 'button', class: 'btn btn-primary btn-sm', onclick: ok }, '넣기'))), anchor);
}
/* 각주 달기: 커서 자리에 [^n], 글 맨 끝에 '[^n]: 내용' */
function openFootnotePop(anchor) {
  const s0 = src.selectionStart, e0 = src.selectionEnd;
  const inp = h('textarea', { class: 'input area-input', rows: 3, placeholder: '예) 1화에서 처음 나온 장소' });
  const ok = () => {
    const txt = inp.value.replace(/\n+/g, ' ').trim();
    if (!txt) { inp.focus(); return; }
    closePop();
    const v = src.value;
    const used = [...v.matchAll(/\[\^(\d+)\]/g)].map((m) => +m[1]);
    const n = (used.length ? Math.max(...used) : 0) + 1;
    const body = v.slice(0, e0) + `[^${n}]` + v.slice(e0);
    commit();
    src.value = body.replace(/\s*$/, '') + `\n\n[^${n}]: ${txt}`;
    state.text = src.value;
    src.focus(); src.setSelectionRange(e0 + `[^${n}]`.length, e0 + `[^${n}]`.length);
    changed(); commit();
    toast(`${n}번 각주를 달았어요 · 내용은 글 맨 끝 [^${n}]: 줄에서 고쳐요`, { label: '되돌리기', fn: undo });
  };
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); ok(); } });
  openPop(h('div', { class: 'memo-pop' },
    h('div', { class: 'pop-title' }, '각주 달기'),
    inp,
    h('p', { class: 'memo-tip', style: 'margin:8px 2px 0' }, '커서 자리에 번호가 붙고, 내용은 장 아래(각주)나 글 끝(미주)에 모여요. 위치는 꾸미기 › 서체 ‘표 · 각주’에서 골라요.'),
    h('div', { class: 'pop-foot' }, h('span'), h('button', { type: 'button', class: 'btn btn-primary btn-sm', onclick: ok }, '달기'))), anchor);
  inp.focus();
}
function insertSnippet(before, after = '', block = true) {
  const s = src.selectionStart, e = src.selectionEnd, v = src.value;
  const sel = v.slice(s, e);
  let pre = before;
  if (block && s > 0 && v[s - 1] !== '\n') pre = '\n' + pre;
  replaceRange(s, e, pre + sel + after);
  const caret = sel ? s + pre.length + sel.length + after.length : s + pre.length;
  src.setSelectionRange(caret, caret);
}

/* 서식 켜고 끄기: 선택한 글자를 기호로 감싸거나 이미 감싸져 있으면 풀기 */
const MARKS = ['**', '__', '~~', '==', '*'];
function markTokens(run, base) {
  const out = [];
  let i = 0;
  while (i < run.length) {
    const m = MARKS.find((k) => run.startsWith(k, i));
    if (!m) break;
    out.push([base + i, m]);
    i += m.length;
  }
  return out;
}
function toggleWrap(mk) {
  const s = src.selectionStart, e = src.selectionEnd, v = src.value;
  const sel = v.slice(s, e);
  const L = mk.length;
  // 이미 같은 서식으로 감싸져 있으면(다른 서식 기호가 사이에 있어도) 해당 기호만 제거
  const lm = v.slice(0, s).match(/(?:\*\*|__|~~|==|\*)+$/);
  const rm = v.slice(e).match(/^(?:\*\*|__|~~|==|\*)+/);
  if (sel && lm && rm) {
    const left = markTokens(lm[0], s - lm[0].length).filter((t) => t[1] === mk).pop();
    const right = markTokens(rm[0], e).find((t) => t[1] === mk);
    if (left && right) {
      replaceRange(right[0], right[0] + L, '');
      replaceRange(left[0], left[0] + L, '');
      src.setSelectionRange(s - L, e - L);
      return;
    }
  }
  if (sel.length > 2 * L && sel.startsWith(mk) && sel.endsWith(mk)) {
    const inner = sel.slice(L, -L);
    replaceRange(s, e, inner);
    src.setSelectionRange(s, s + inner.length);
    return;
  }
  if (!sel) {
    replaceRange(s, e, mk + mk);
    src.setSelectionRange(s + L, s + L);
    return;
  }
  if (!sel.includes('\n')) {
    replaceRange(s, e, mk + sel + mk);
    src.setSelectionRange(s + L, s + L + sel.length); // 안쪽 글자를 선택해 두어 서식을 겹쳐 적용하기 쉽게
    return;
  }
  // 여러 줄이면 줄마다 따로 감쌈 (서식은 줄 단위로 적용됨)
  const out = sel.split('\n').map((line) => {
    const m = line.match(/^(\s*)(.*?)(\s*)$/);
    return m[2] ? m[1] + mk + m[2] + mk + m[3] : line;
  }).join('\n');
  replaceRange(s, e, out);
  src.setSelectionRange(s, s + out.length);
}

const FORMAT_TOOLS = [
  { mk: '**', label: 'B', title: '굵게', key: 'b', cls: 'ft-b' },
  { mk: '*', label: 'I', title: '기울임', key: 'i', cls: 'ft-i' },
  { mk: '__', label: 'U', title: '밑줄', key: 'u', cls: 'ft-u' },
  { mk: '~~', label: 'S', title: '취소선', key: 'x', shift: true, cls: 'ft-s' },
];
const HL_COLORS = ['#ffe58a', '#ffd8a8', '#ffc9c9', '#fcc2d7', '#d0bfff', '#a5d8ff', '#b2f2bb', '#e9ecef'];
const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
const modName = isMac ? '⌘' : 'Ctrl';

function buildFmtBar() {
  const bar = $('#fmt-bar');
  bar.innerHTML = '';
  const keep = (e) => e.preventDefault(); // 선택 영역 유지
  FORMAT_TOOLS.forEach((t) => {
    bar.append(h('button', {
      type: 'button', class: `ft ${t.cls}`, title: `${t.title} (${modName}${t.shift ? '+Shift' : ''}+${t.key.toUpperCase()})`, 'aria-label': t.title,
      onmousedown: keep, onclick: () => toggleWrap(t.mk),
    }, t.label));
  });
  bar.append(h('span', { class: 'ft-sep' }));
  // 형광펜: 누르면 칠하기, 옆 화살표로 색 · 모양 바꾸기
  const sw = h('span', { class: 'hl-sw' });
  sw.style.background = state.typo.hl;
  const hlMain = h('button', { type: 'button', class: 'ft ft-hl', title: `형광펜 (${modName}+Shift+H)`, 'aria-label': '형광펜', onmousedown: keep, onclick: () => toggleWrap('==') },
    h('span', { class: 'hl-ico', html: icon('marker') }), sw);
  const hlMore = h('button', { type: 'button', class: 'ft ft-more', title: '형광펜 색 · 모양', 'aria-label': '형광펜 색 바꾸기', onmousedown: keep, html: icon('chevdown') });
  hlMore.addEventListener('click', () => openHighlightPop(hlMore));
  bar.append(h('span', { class: 'ft-group' }, hlMain, hlMore));
  // 글자색: 누르면 고른 부분에 칠하기, 옆 화살표로 색 고르기 · 지우기
  const tcSw = h('span', { class: 'tc-bar' });
  tcSw.style.background = state.typo.tc || '#e8506a';
  const tcMain = h('button', { type: 'button', class: 'ft ft-tc', title: '글자색 (고른 부분)', 'aria-label': '글자색', onmousedown: keep, onclick: () => applyTextColor(state.typo.tc || '#e8506a') },
    h('span', { class: 'tc-a' }, 'A'), tcSw);
  const tcMore = h('button', { type: 'button', class: 'ft ft-more', title: '글자색 고르기', 'aria-label': '글자색 고르기', onmousedown: keep, html: icon('chevdown') });
  tcMore.addEventListener('click', () => openTextColorPop(tcMore));
  bar.append(h('span', { class: 'ft-group' }, tcMain, tcMore));
  const mzBtn = h('button', { type: 'button', class: 'ft ft-text', title: '모자이크 (고른 글자 흐리게 · 단색으로 가리기)', onmousedown: keep }, '모자이크');
  mzBtn.addEventListener('click', () => openMosaicPop(mzBtn));
  bar.append(mzBtn);
  const annoBtn = h('button', { type: 'button', class: 'ft ft-img', title: '메모 (고른 단어 · 구 또는 커서가 있는 문장 · 말풍선 · 이미지에)', 'aria-label': '메모', onmousedown: keep, html: icon('pen') + '<span>메모</span>' });
  annoBtn.addEventListener('click', () => openMemoPop(annoBtn));
  bar.append(annoBtn);
  bar.append(h('span', { class: 'ft-sep' }));
  bar.append(h('button', { type: 'button', class: 'ft ft-text', title: '이름 없는 대사', onmousedown: keep, onclick: () => insertSnippet('"', '"') }, '“대사”'));
  const hrBtn = h('button', { type: 'button', class: 'ft ft-text', title: '구분선 넣기 (모양 고르기)', onmousedown: keep }, '구분선');
  hrBtn.addEventListener('click', () => openHrPop(hrBtn, null, (k) => insertSnippet(hrLine(k) + '\n', '', true)));
  bar.append(hrBtn);
  bar.append(h('button', { type: 'button', class: 'ft ft-text', title: '장 나누기 (여기서 다음 장으로, 카드에는 안 보여요)', onmousedown: keep, onclick: () => insertSnippet('--- 다음 장\n', '', true) }, '장 나누기'));
  const tblBtn = h('button', { type: 'button', class: 'ft ft-text', title: '표 넣기', onmousedown: keep }, '표');
  tblBtn.addEventListener('click', () => openTablePop(tblBtn));
  bar.append(tblBtn);
  const fnBtn = h('button', { type: 'button', class: 'ft ft-text', title: '각주 · 미주 달기 (커서 자리에 번호)', onmousedown: keep }, '각주');
  fnBtn.addEventListener('click', () => openFootnotePop(fnBtn));
  bar.append(fnBtn);
  const imgBtn = h('button', { type: 'button', class: 'ft ft-img', title: '이미지 넣기', 'aria-label': '이미지 넣기', onmousedown: keep, html: icon('image') + '<span>이미지</span>' });
  imgBtn.addEventListener('click', () => openImageInsertPop(imgBtn));
  bar.append(imgBtn);
  const boxBtn = h('button', { type: 'button', class: 'ft ft-img', title: 'HTML 상자 넣기 (코르크판 · 삐삐 · 포스트잇 등)', 'aria-label': 'HTML 상자 넣기', onmousedown: keep, html: icon('frame') + '<span>상자</span>' });
  boxBtn.addEventListener('click', () => openBoxInsertPop(boxBtn));
  bar.append(boxBtn);
  bar.append(h('button', { type: 'button', class: 'ft ft-img', title: `찾아 바꾸기 (${modName}+F)`, 'aria-label': '찾아 바꾸기', onclick: () => openFind(), html: icon('findtext') + '<span>찾기</span>' }));
  spell.btn = h('button', { type: 'button', class: 'ft ft-img ft-spell', 'aria-label': '맞춤법 정밀 검사', onmousedown: (e) => e.preventDefault(), onclick: () => (spell.on ? spellStop() : spellStart()), html: icon('check') + '<span>정밀 검사</span>' });
  bar.append(spell.btn); spellPaint();
  ctxBar(bar);
}
/* 모바일: 도구를 상황에 따라 한 줄로 (글자를 고르면 꾸미기, 아니면 넣기 · 찾기와 검사는 오른쪽에 늘)
   - 버튼과 기능은 그대로, 묶어서 보이고 숨기기만 함 (PC는 묶음 상자가 display: contents라 예전 모양 그대로) */
function ctxBar(bar) {
  const kids = [...bar.children];
  const seps = kids.filter((k) => k.classList.contains('ft-sep'));
  const utilFrom = kids.length - 2; // 찾기 · 정밀 검사
  const scroll = h('div', { class: 'ft-scroll' });
  const util = h('div', { class: 'ft-util' });
  let g = 'fmt';
  kids.forEach((k, i) => {
    if (k === seps[1]) g = 'ins';
    if (i >= utilFrom) { util.append(k); return; }
    k.dataset.g = k.textContent.trim() === '“대사”' ? 'both' : g; // 고른 글 감싸기 · 빈 따옴표 넣기 둘 다 되는 버튼
    scroll.append(k);
  });
  const keep = (e) => e.preventDefault();
  const modeBtn = (m, lbl, html, title) => h('button', { type: 'button', class: 'ft ft-mode-b', 'data-m': m, title, 'aria-label': title, onmousedown: keep, html: html || lbl,
    onclick: () => { fmtMode.manual = m; paintFmtMode(); scroll.scrollLeft = 0; } });
  const mode = h('div', { class: 'ft-mode', role: 'group', 'aria-label': '도구 묶음' },
    modeBtn('ins', '', icon('plus'), '넣기 도구 (구분선 · 표 · 이미지 …)'),
    modeBtn('fmt', 'Aa', '', '꾸미기 도구 (굵게 · 형광펜 · 메모 …)'));
  bar.append(mode, scroll, util);
  paintFmtMode();
}
const fmtMode = { sel: false, manual: null };
function paintFmtMode() {
  const bar = $('#fmt-bar');
  if (!bar) return;
  const m = fmtMode.manual || 'ins';
  bar.dataset.mode = m;
  bar.querySelectorAll('.ft-mode-b').forEach((b) => { const on = b.dataset.m === m; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
}
// 입력창에서 고른 글자가 생기거나 없어지면 묶음을 바꿈 (버튼을 누르느라 입력창을 잠깐 떠난 동안은 그대로)
document.addEventListener('selectionchange', () => {
  const ta = document.getElementById('src');
  if (!ta || document.activeElement !== ta) return;
  const sel = ta.selectionStart !== ta.selectionEnd;
  if (sel === fmtMode.sel) return;
  fmtMode.sel = sel;
  if (typeof fmtPopSync === 'function') fmtPopSync();
});


/* =========================================================
   HTML 상자: 글 사이에 직접 만든 HTML(코르크판 · 삐삐 등)을 넣고, 그 안 글은 따로 씀
   - 상자 CSS는 그 상자 안에서만 쓰이도록 선택자 앞에 상자 이름을 붙임
   - {{머리글}} · {{내용}} 자리에 상자마다 입력한 글이 들어감
   ========================================================= */
const BOX_PRESETS = {
  status: { name: '상태창', head: '클로드', text: '칭호: 캘리포니아 상원의원\n상태: 짜증',
    // 상자 편집 창에 나오는 입력 칸: [키, 이름, 기본값] (한 줄에 둘씩)
    fields: [
      [['lv', '레벨', '39']],
      [['hp', 'HP', '123'], ['hpMax', 'HP 최대', '150']],
      [['mp', 'MP', '55'], ['mpMax', 'MP 최대', '100']],
      [['exp', 'EXP (%)', '93']],
      [['s1', '능력치 1', '매력'], ['v1', '값', '999']],
      [['s2', '능력치 2', '귀여움'], ['v2', '값', '∞']],
      [['s3', '능력치 3', '체력'], ['v3', '값', '12']],
      [['s4', '능력치 4', '행운'], ['v4', '값', '77']],
    ],
    code: `<style>
  .x-st { max-width: 22em; margin: 0 auto; padding: .28em; border-radius: 1.1em;
    background: linear-gradient(135deg, #ffd3e6, #dcd3ff 55%, #cdeeff); box-shadow: 0 .45em 1.1em rgba(150,110,200,.28); }
  .x-in { padding: .9em 1em 1em; border-radius: .9em; background: rgba(255,255,255,.88); color: #4a3a5c; }
  .x-top { display: flex; align-items: center; gap: .65em; margin-bottom: .75em; }
  .x-av { display: grid; place-items: center; flex: none; width: 2.6em; height: 2.6em; border-radius: 50%; color: #ff6f9f;
    background: radial-gradient(circle at 35% 30%, #fff, #ffd0e2); box-shadow: inset 0 0 0 .14em #fff, 0 0 0 .12em #f6a6c4; }
  .x-name { font-weight: 800; font-size: 1.05em; color: #5b3a7a; }
  .x-name:empty::before { content: 'PLAYER'; }
  .x-lv { margin-left: auto; padding: .18em .65em; border-radius: 1em; font-size: .72em; font-weight: 800; color: #fff;
    background: linear-gradient(180deg, #b892ff, #8f68e8); box-shadow: 0 .1em 0 #6d4cc4; }
  .x-bar { display: flex; align-items: center; gap: .5em; margin: .32em 0; font-size: .74em; font-weight: 800; }
  .x-bar b { width: 2.4em; letter-spacing: .04em; }
  .x-bar i { position: relative; flex: 1; height: .75em; border-radius: 1em; background: #eee6f5; box-shadow: inset 0 .08em .12em rgba(0,0,0,.08); overflow: hidden; }
  .x-bar i::after { content: ''; position: absolute; inset: 0 auto 0 0; width: var(--v); border-radius: 1em; background: var(--c); }
  .x-bar span { width: 4.6em; text-align: right; color: #8a7a9c; font-variant-numeric: tabular-nums; }
  .x-hp { --c: linear-gradient(90deg, #ff8fb1, #ff5f8f); }
  .x-mp { --c: linear-gradient(90deg, #8fd0ff, #5b9dff); }
  .x-ex { --c: linear-gradient(90deg, #ffe48a, #ffc23d); }
  .x-stat { display: grid; grid-template-columns: 1fr 1fr; gap: .3em .9em; margin: .75em 0 .2em; padding-top: .65em; border-top: .1em dashed #e3d8ef; font-size: .82em; }
  .x-stat div { display: flex; justify-content: space-between; }
  .x-stat em { font-style: normal; font-weight: 800; color: #ff6f9f; }
  .x-txt { margin-top: .7em; padding: .6em .8em; border-radius: .6em; background: #f7f1ff; white-space: pre-wrap; line-height: 1.6; font-size: .9em; }
</style>
<div class="x-st"><div class="x-in">
  <div class="x-top"><span class="x-av">♥</span><span class="x-name">{{머리글}}</span><span class="x-lv">Lv.{{lv}}</span></div>
  <div class="x-bar x-hp" style="--v: {{%hp/hpMax}}"><b>HP</b><i></i><span>{{hp}}/{{hpMax}}</span></div>
  <div class="x-bar x-mp" style="--v: {{%mp/mpMax}}"><b>MP</b><i></i><span>{{mp}}/{{mpMax}}</span></div>
  <div class="x-bar x-ex" style="--v: {{%exp/100}}"><b>EXP</b><i></i><span>{{exp}}%</span></div>
  <div class="x-stat"><div>{{s1}} <em>{{v1}}</em></div><div>{{s2}} <em>{{v2}}</em></div><div>{{s3}} <em>{{v3}}</em></div><div>{{s4}} <em>{{v4}}</em></div></div>
  <div class="x-txt">{{내용}}</div>
</div></div>` },
  pager: { name: '삐삐', head: '1004', text: '8282 보고 싶어\n486', code: `<style>
  .x-pager { max-width: 22em; margin: 0 auto; padding: 1em 1.1em 1.1em; border-radius: 1.4em;
    background: linear-gradient(160deg, #474d55, #2b2f35); box-shadow: inset 0 .1em 0 rgba(255,255,255,.12), 0 .4em 1em rgba(0,0,0,.25); }
  .x-top { display: flex; justify-content: space-between; margin-bottom: .7em; font: 700 .68em/1 'Courier New', monospace; letter-spacing: .16em; color: #9aa4ad; }
  .x-lcd { padding: .9em 1em; border-radius: .45em; color: #26321d;
    background: repeating-linear-gradient(0deg, rgba(38,50,29,.05) 0 1px, transparent 1px 3px), linear-gradient(180deg, #c3d1ad, #aebd96);
    box-shadow: inset 0 .15em .4em rgba(0,0,0,.35); }
  .x-txt { font-family: 'Courier New', monospace; font-weight: 700; white-space: pre-wrap; line-height: 1.55; letter-spacing: .05em; }
  .x-btns { display: flex; justify-content: center; gap: .8em; margin-top: .9em; }
  .x-btns i { width: 2.2em; height: .65em; border-radius: 1em; background: #555c65; box-shadow: inset 0 .1em 0 rgba(255,255,255,.15); }
</style>
<div class="x-pager"><div class="x-top"><span>{{머리글}}</span><span>▮▮▮ 12:00</span></div><div class="x-lcd"><div class="x-txt">{{내용}}</div></div><div class="x-btns"><i></i><i></i><i></i></div></div>` },
  sticky: { name: '포스트잇', head: '', text: '잊지 말기!\n오늘 저녁 7시', code: `<style>
  .x-post { position: relative; max-width: 18em; margin: .6em auto 0; padding: 1.5em 1.3em 1.3em; color: #4a3d2c;
    background: linear-gradient(170deg, rgba(255,255,255,.3), transparent 45%, rgba(0,0,0,.04)), #fff1a8;
    transform: rotate(1.4deg); box-shadow: 0 .1em .15em rgba(0,0,0,.12), 0 .6em 1em -.4em rgba(0,0,0,.3); }
  .x-tape { position: absolute; top: -.65em; left: 50%; width: 5.5em; height: 1.4em; transform: translateX(-50%) rotate(-3deg);
    background: rgba(255,255,255,.55); box-shadow: 0 0 0 1px rgba(0,0,0,.04); }
  .x-head { font-weight: 700; margin-bottom: .4em; }
  .x-head:empty { display: none; }
  .x-body { white-space: pre-wrap; line-height: 1.7; }
</style>
<div class="x-post"><i class="x-tape"></i><div class="x-head">{{머리글}}</div><div class="x-body">{{내용}}</div></div>` },
  noti: { name: '문자 알림', head: '랑해', text: '지금 어디냐고', code: `<style>
  .x-noti { display: flex; gap: .75em; padding: .85em 1em; border-radius: 1.1em; color: #1c1c1e;
    background: rgba(246,246,248,.96); box-shadow: 0 .1em .2em rgba(0,0,0,.06), 0 .5em 1.2em rgba(0,0,0,.12); }
  .x-ico { position: relative; flex: none; width: 2.2em; height: 2.2em; border-radius: .6em; background: linear-gradient(#6ce27f, #2fbf4f); }
  .x-ico::after { content: ''; position: absolute; left: .45em; top: .55em; width: 1.3em; height: 1em; border-radius: 50%; background: #fff; }
  .x-main { flex: 1; min-width: 0; }
  .x-meta { display: flex; justify-content: space-between; font-size: .75em; color: #8a8f98; margin-bottom: .2em; }
  .x-from { font-weight: 700; font-size: .92em; }
  .x-from:empty { display: none; }
  .x-txt { white-space: pre-wrap; line-height: 1.5; font-size: .95em; }
</style>
<div class="x-noti"><i class="x-ico"></i><div class="x-main"><div class="x-meta"><span>메시지</span><span>지금</span></div><div class="x-from">{{머리글}}</div><div class="x-txt">{{내용}}</div></div></div>` },
  letter: { name: '편지지', head: 'Dear.', text: '잘 지내고 있지?\n오늘은 네 생각이 많이 났어.', code: `<style>
  .x-letter { padding: 1.4em 1.6em 1.5em; color: #4a3f36; border-radius: .3em;
    background: #fbf6ec;
    box-shadow: 0 .1em .2em rgba(0,0,0,.08), 0 .6em 1.2em -.4em rgba(0,0,0,.25); }
  .x-head { font-weight: 700; margin-bottom: .55em; letter-spacing: .02em; }
  .x-head:empty { display: none; }
  /* 줄마다 밑줄: 글 줄 높이와 같은 간격으로 */
  .x-body { white-space: pre-wrap; line-height: 1.75em;
    background: repeating-linear-gradient(180deg, transparent 0 calc(1.75em - 1px), rgba(170,140,110,.35) calc(1.75em - 1px) 1.75em); }
</style>
<div class="x-letter"><div class="x-head">{{머리글}}</div><div class="x-body">{{내용}}</div></div>` },
  quest: { name: '퀘스트 알림', head: '새로운 퀘스트', text: '친구 추가하기\n보상: 경험치 +100', code: `<style>
  .x-quest { max-width: 24em; margin: 0 auto; padding: .9em 1.2em 1em; text-align: center; color: #3b2a10; border-radius: .4em;
    background: linear-gradient(180deg, #fff6d8, #f3dfa6); border: .14em solid #b98a2e;
    box-shadow: inset 0 0 0 .22em #fff3cc, 0 .35em .9em rgba(80,50,0,.25); }
  .x-head { display: inline-block; margin-bottom: .55em; padding: .2em 1em; font-size: .78em; font-weight: 800; letter-spacing: .12em;
    color: #fff; background: #b98a2e; border-radius: 1em; }
  .x-head:empty { display: none; }
  .x-head::before { content: '! '; }
  .x-txt { white-space: pre-wrap; line-height: 1.65; font-weight: 600; }
</style>
<div class="x-quest"><div class="x-head">{{머리글}}</div><div class="x-txt">{{내용}}</div></div>` },
  receipt: { name: '영수증', head: '니니닝 상점', text: '아이스 아메리카노   4,500\n조각 케이크         6,800\n----------------------\n합계               11,300', code: `<style>
  .x-rc { max-width: 18em; margin: 0 auto; padding: 1.2em 1.2em 1.6em; color: #2a2a2a; background: #fdfdf8;
    font-family: 'Courier New', monospace; box-shadow: 0 .3em .8em rgba(0,0,0,.12);
    -webkit-mask: radial-gradient(circle at 50% 100%, transparent .35em, #000 .37em) 0 100% / .9em .7em repeat-x, linear-gradient(#000 0 0) 0 0 / 100% calc(100% - .6em) no-repeat;
    mask: radial-gradient(circle at 50% 100%, transparent .35em, #000 .37em) 0 100% / .9em .7em repeat-x, linear-gradient(#000 0 0) 0 0 / 100% calc(100% - .6em) no-repeat; }
  .x-head { text-align: center; font-weight: 700; letter-spacing: .15em; padding-bottom: .6em; margin-bottom: .6em; border-bottom: .1em dashed #999; }
  .x-head:empty { display: none; }
  .x-txt { white-space: pre-wrap; font-size: .88em; line-height: 1.6; }
  .x-foot { margin-top: .8em; text-align: center; font-size: .72em; letter-spacing: .2em; color: #777; }
</style>
<div class="x-rc"><div class="x-head">{{머리글}}</div><div class="x-txt">{{내용}}</div><div class="x-foot">THANK YOU</div></div>` },
  chalk: { name: '칠판', head: '오늘의 한마디', text: '포기하지 말자!', code: `<style>
  .x-board { padding: 1.3em 1.4em 1.5em; color: #f2f4ef; text-align: center; border-radius: .3em;
    background: radial-gradient(ellipse at 30% 20%, rgba(255,255,255,.07), transparent 60%), #2f4a3a;
    box-shadow: inset 0 0 0 .55em #8a6440, inset 0 0 0 .65em rgba(0,0,0,.2), 0 .4em 1em rgba(0,0,0,.2); }
  .x-head { font-size: .8em; letter-spacing: .1em; opacity: .75; margin-bottom: .5em; }
  .x-head:empty { display: none; }
  .x-txt { white-space: pre-wrap; line-height: 1.6; font-size: 1.15em; text-shadow: 0 0 .06em rgba(255,255,255,.6); }
</style>
<div class="x-board"><div class="x-head">{{머리글}}</div><div class="x-txt">{{내용}}</div></div>` },
  dice: { name: 'D20 다이스', head: '판정', text: '목표 달성!',
    fields: [[['n', '숫자', '20']], [['c', '색', '#7048e8', 'color']]],
    code: `<style>
  .x-dice { display: flex; align-items: center; gap: .9em; max-width: 22em; margin: 0 auto; padding: .7em 1.1em .7em .8em;
    border-radius: 1em; background: #ffffff; box-shadow: 0 .3em .9em rgba(0,0,0,.12), inset 0 0 0 .08em rgba(0,0,0,.06); }
  .x-d { flex: none; width: 4.4em; height: 4.4em; filter: drop-shadow(0 .18em .2em rgba(0,0,0,.25)); }
  .x-d svg { display: block; width: 100%; height: 100%; overflow: visible; }
  .x-d text { font: 800 24px/1 'Pretendard', sans-serif; fill: #fff; paint-order: stroke; stroke: rgba(0,0,0,.25); stroke-width: 2px; }
  .x-side { min-width: 0; }
  .x-head { font-size: .72em; font-weight: 700; letter-spacing: .08em; color: currentColor; opacity: .85; margin-bottom: .15em; }
  .x-head:empty { display: none; }
  .x-txt { font-size: 1.15em; font-weight: 800; line-height: 1.35; color: #1d1d22; white-space: pre-wrap; word-break: keep-all; }
</style>
<div class="x-dice" style="color: {{c}}">
  <div class="x-d"><svg viewBox="0 0 100 104">
    <polygon points="50,2 93,27 93,77 50,102 7,77 7,27" fill="currentColor"/>
    <polygon points="50,2 7,27 50,24" fill="#fff" fill-opacity=".32"/>
    <polygon points="50,2 93,27 50,24" fill="#fff" fill-opacity=".12"/>
    <polygon points="7,27 22,70 50,24" fill="#fff" fill-opacity=".06"/>
    <polygon points="93,27 50,24 78,70" fill="#000" fill-opacity=".08"/>
    <polygon points="7,27 7,77 22,70" fill="#000" fill-opacity=".12"/>
    <polygon points="93,27 93,77 78,70" fill="#000" fill-opacity=".26"/>
    <polygon points="7,77 22,70 50,102" fill="#000" fill-opacity=".28"/>
    <polygon points="22,70 78,70 50,102" fill="#000" fill-opacity=".18"/>
    <polygon points="78,70 93,77 50,102" fill="#000" fill-opacity=".36"/>
    <polygon points="50,24 78,70 22,70" fill="#fff" fill-opacity=".2"/>
    <path d="M50 2 93 27 93 77 50 102 7 77 7 27Z M50 2 50 24 M7 27 50 24 93 27 M7 27 22 70 7 77 M93 27 78 70 93 77 M22 70 78 70 M22 70 50 102 78 70 M50 24 22 70 M50 24 78 70" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.2" stroke-linejoin="round"/>
    <text x="50" y="62" text-anchor="middle" dominant-baseline="middle">{{n}}</text>
  </svg></div>
  <div class="x-side"><div class="x-head">{{머리글}}</div><div class="x-txt">{{내용}}</div></div>
</div>` },
  phone: { name: '폰 화면', group: '장르', sub: 'MENAGERIE', head: '', text: '',
    fields: [[['bar', '폰 상단바 · 날짜', 'on', 'switch']], [['emo_on', '카오모지 · 속마음', 'on', 'switch']], [['msg_on', '메신저', 'on', 'switch']], [['iv_on', '인터뷰', 'on', 'switch']],
      [['time', '시간', '14:20'], ['net', '통신사', 'RT-9']], [['date', '날짜', '2049.04.25.목요일'], ['place', '장소', '기지 정비소 구석']],
      [['emo', '카오모지', '']], [['note', '속마음', '', 'area']],
      [['msgs', '메신저 · 한 줄에 말풍선 하나 (앞에 > 를 붙이면 보낸 말풍선)', '', 'area']],
      [['who', '인터뷰 대상', '']], [['q', '질문 (Q)', '', 'area']], [['a', '답 (A)', '', 'area']]],
    code: `<style>
  /* 한 화면에 붙어 있는 칸들: 칸 사이 가는 선은 바탕색이 비쳐서 생김 (끈 칸은 선도 같이 사라짐) */
  .x-ph { display: flex; flex-direction: column; gap: .07em; overflow: hidden; border-radius: .9em;
    background: #272b24; color: #f2f2ee; font-family: 'Pretendard', sans-serif;
    box-shadow: 0 .4em 1em rgba(0,0,0,.25); }
  .x-ph > * { background: #0e100d; }
  .x-ph.bar-on { border-radius: 1.9em 1.9em .9em .9em; }
  .s-off { display: none !important; }

  /* 상단바: 가장 작고 조용하게 */
  .x-top { background: #0e100d; }
  .x-bar { position: relative; display: flex; justify-content: space-between; align-items: center; height: 2.4em; padding: .3em 1.6em 0;
    font: 800 .78em/1 'Archivo', 'Pretendard', sans-serif; letter-spacing: .02em; color: #f2f2ee; }
  .x-notch { position: absolute; left: 50%; top: .6em; width: 5.4em; height: 1.55em; transform: translateX(-50%); border-radius: 1em; background: #000; }
  .x-net { display: flex; align-items: center; gap: .5em; font-size: .86em; color: rgba(242,242,238,.55); }
  .x-bat { position: relative; width: 1.75em; height: .95em; border: .11em solid #7ed957; border-radius: .28em; box-sizing: border-box; }
  .x-bat::before { content: ''; position: absolute; left: .13em; top: .13em; bottom: .13em; width: 62%; border-radius: .08em; background: #7ed957; }
  .x-bat::after { content: ''; position: absolute; right: -.32em; top: .24em; width: .16em; height: .3em; border-radius: 0 .1em .1em 0; background: #7ed957; }
  .x-hd { display: flex; justify-content: space-between; align-items: center; gap: 1em; padding: .78em 1.65em .8em;
    border-top: .07em solid rgba(242,242,238,.07); font: 700 .78em/1.2 'Pretendard', sans-serif; color: rgba(242,242,238,.5); }
  .x-pl { color: #7ed957; text-align: right; }
  .x-hd:has(span:empty + span:empty) { display: none; }

  /* 카오모지 · 속마음: 가장 크게 (화면의 주인공) */
  .x-note { padding: 1.45em 1.5em 1.4em; text-align: center; }
  .x-emo { font: 900 1.6em/1.25 'Pretendard', sans-serif; letter-spacing: .02em; color: #7ed957; white-space: pre-wrap; }
  .x-nt { margin: .55em 0 0; font-size: .92em; font-weight: 700; line-height: 1.72; color: rgba(242,242,238,.72); white-space: pre-wrap; word-break: keep-all; overflow-wrap: anywhere; }
  .x-emo:empty, .x-nt:empty { display: none; }
  .x-emo:empty + .x-nt { margin-top: 0; }
  .x-note:has(.x-emo:empty):has(.x-nt:empty) { display: none; }

  /* 메신저 */
  .x-msgs { padding: 1.1em 1.3em 1.25em; }
  .x-cap { margin: 0 0 .9em .1em; font: 800 .6em/1 'Archivo', 'Pretendard', sans-serif; letter-spacing: .16em; color: rgba(242,242,238,.4); }
  .x-list { display: flex; flex-direction: column; align-items: flex-start; gap: .38em; }
  .x-b { max-width: 84%; padding: .46em .88em; border-radius: 1.1em; background: #1f2b1a; color: #e9f1e2;
    font-size: .92em; font-weight: 600; line-height: 1.6; word-break: keep-all; overflow-wrap: anywhere; }
  .x-b.me { align-self: flex-end; background: #7ed957; color: #0b0c0a; }
  .x-msgs:has(.x-list:empty) { display: none; }

  /* 인터뷰 (기존 인터뷰와 같은 모양, 한 칸 밝은 바탕) */
  .x-iv { padding: 1.15em 1.3em 1.25em; background: #141612; }
  .x-ivt { display: flex; justify-content: space-between; align-items: baseline; gap: 1em; margin-bottom: .85em; }
  .x-tag { font: 800 .6em/1 'Archivo', 'Pretendard', sans-serif; letter-spacing: .16em; color: rgba(242,242,238,.4); }
  .x-who { font: 800 .6em/1 'Archivo', 'Pretendard', sans-serif; letter-spacing: .1em; color: rgba(242,242,238,.4); text-transform: uppercase; }
  .x-row { display: flex; gap: .8em; align-items: baseline; }
  .x-row b { flex: none; width: 1.6em; font: 900 1.12em/1.4 'Archivo', 'Pretendard', sans-serif; color: #7ed957; }
  .x-row p { margin: 0; font-weight: 700; line-height: 1.75; white-space: pre-wrap; word-break: keep-all; overflow-wrap: anywhere; }
  .x-row p:empty::before { content: '\\00a0'; }
  .x-line { height: 0; margin: .85em 0; border-top: .07em solid rgba(242,242,238,.14); }
</style>
<div class="x-ph bar-{{bar}}">
  <div class="x-top s-{{bar}}">
    <div class="x-bar"><span>{{time}}</span><i class="x-notch"></i><span class="x-net">{{net}}<i class="x-bat"></i></span></div>
    <div class="x-hd"><span>{{date}}</span><span class="x-pl">{{place}}</span></div>
  </div>
  <div class="x-note s-{{emo_on}}"><div class="x-emo">{{emo}}</div><p class="x-nt">{{note}}</p></div>
  <div class="x-msgs s-{{msg_on}}"><div class="x-cap">MESSAGES</div><div class="x-list">{{줄:msgs}}</div></div>
  <div class="x-iv s-{{iv_on}}">
    <div class="x-ivt"><span class="x-tag">INTERVIEW</span><span class="x-who">{{who}}</span></div>
    <div class="x-row"><b>Q.</b><p>{{q}}</p></div>
    <div class="x-line"></div>
    <div class="x-row"><b>A.</b><p>{{a}}</p></div>
  </div>
</div>` },
  transcript: { name: '대화 기록', group: '장르', sub: 'ACCORD', head: 'LOG', text: '',
    code: `<style>
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans+KR:wght@400;600&display=swap');
  .x-tr { position: relative; color: #f3eedf; background: #181b23; border: .07em solid #4a5068; box-shadow: inset 0 0 0 .3em rgba(91,109,255,.04);
    font-family: 'IBM Plex Mono', 'IBM Plex Sans KR', monospace;
    clip-path: polygon(0 0, 100% 0, 100% calc(100% - .9em), calc(100% - .9em) 100%, 0 100%); }
  .x-top { display: flex; align-items: center; gap: .7em; padding: .62em 1em; border-bottom: .07em solid #3a3f52;
    font-size: .68em; letter-spacing: .26em; color: #a7a395; }
  .x-rec { display: inline-flex; align-items: center; gap: .55em; color: #e5604f; }
  .x-rec::before { content: ''; width: .8em; height: .8em; border-radius: 50%; background: #e5604f; box-shadow: 0 0 .6em rgba(229,96,79,.7); }
  .x-dash { flex: 1; height: 0; border-top: .1em dashed #3a3f52; }
  .x-head { color: #6f7590; }
  .x-head:empty { display: none; }
  .x-log { --lh: 2.15em; padding: .45em 1em .55em 1.05em; line-height: var(--lh); font-weight: 600; font-size: .98em;
    font-family: 'IBM Plex Sans KR', 'IBM Plex Mono', monospace; letter-spacing: .02em; }
  .x-l { position: relative; padding-left: 1.15em; word-break: keep-all; overflow-wrap: anywhere;
    background: repeating-linear-gradient(transparent 0 calc(var(--lh) - .07em), #2c3040 calc(var(--lh) - .07em) var(--lh)); }
  .x-l::before { content: ''; position: absolute; left: 0; top: calc(var(--lh) / 2 - .2em); width: .4em; height: .4em; background: #5b6dff; }
  .x-l b { font-family: 'IBM Plex Mono', 'IBM Plex Sans KR', monospace; font-weight: 600; color: #b9c2ff; }
  .x-log:empty::before { content: '대화를 입력하면 여기에 나와요'; color: #6f7590; font-weight: 400; }
  .x-end { padding: .6em 1em .75em; border-top: .07em solid #3a3f52; text-align: center; font-size: .66em; letter-spacing: .38em; color: #6f7590; }
</style>
<div class="x-tr">
  <div class="x-top"><span class="x-rec">REC</span><span>TRANSCRIPT</span><i class="x-dash"></i><span class="x-head">{{머리글}}</span></div>
  <div class="x-log">{{로그}}</div>
  <div class="x-end">— END OF TRANSMISSION —</div>
</div>` },
  // ── 구일오 (홍콩 · 기사부 테마) ──
  // ── MISFIT 전용 (MISFIT 배경일 때만 보이고 · 넣을 수 있음) ──
  misfit_gall: { name: '힙합 갤러리', group: '장르', sub: 'MISFIT', only: 'bg/misfit.html', head: '힙합 갤러리', text: '',
    code: `<style>
  .x-g { --blue: #3b4890; --line: #d6d6d6; --soft: #f3f3f3; --gray: #999; --ink: #333;
    background: #fff; color: var(--ink); border: .07em solid #c9c9c9; font-family: 'Pretendard', 'Apple SD Gothic Neo', sans-serif; letter-spacing: -.01em; }
  .x-gh { display: flex; align-items: center; justify-content: space-between; gap: .8em; padding: .62em .95em; background: var(--blue); color: #fff; }
  .x-gh b { font-size: 1.02em; font-weight: 800; letter-spacing: -.02em; }
  .x-gh span { padding: .3em .7em; border: .1em solid rgba(255,255,255,.55); border-radius: .3em; font-size: .66em; font-weight: 700; }
  .x-gtab { display: flex; gap: 1.1em; padding: .5em .95em; border-bottom: .14em solid var(--blue); font-size: .72em; font-weight: 700; color: #777; }
  .x-gtab i { font-style: normal; color: var(--blue); }
  .x-gp + .x-gp { border-top: .5em solid #eceef4; }
  .x-gt { padding: .95em .95em .55em; border-bottom: .07em solid var(--line); }
  .x-gt h4 { margin: 0; font-size: 1.06em; font-weight: 800; line-height: 1.45; word-break: keep-all; overflow-wrap: anywhere; }
  .x-gt h4 em { font-style: normal; color: var(--gray); font-weight: 600; margin-right: .3em; }
  .x-gm { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .3em .8em; margin-top: .5em; font-size: .72em; color: #777; }
  .x-gm b { color: var(--ink); font-weight: 700; }
  .x-gm u { text-decoration: none; color: var(--gray); }
  .x-gm s { text-decoration: none; margin-left: .7em; }
  .x-gm s:first-child { margin-left: 0; }
  .x-gb { padding: 1em .95em 1.1em; font-size: .92em; line-height: 1.8; white-space: pre-wrap; word-break: keep-all; overflow-wrap: anywhere; }
  .x-gr { display: flex; justify-content: center; gap: .9em; padding: 0 0 1.05em; }
  .x-gr div { display: grid; place-items: center; width: 3.6em; height: 3.6em; border-radius: 50%; border: .1em solid var(--line); font-size: .74em; color: #777; line-height: 1.2; text-align: center; }
  .x-gr div b { display: block; font-size: 1.35em; font-weight: 800; }
  .x-gr .up { border-color: var(--blue); color: var(--blue); }
  .x-gr .up b { color: #d31900; }
  .x-gc { background: var(--soft); border-top: .07em solid var(--line); }
  .x-gch { padding: .55em .95em; font-size: .74em; font-weight: 700; border-bottom: .07em solid var(--line); }
  .x-gch i { font-style: normal; color: #d31900; }
  .x-c { display: grid; grid-template-columns: auto 1fr; gap: .15em .6em; padding: .55em .95em; border-bottom: .07em solid #e3e3e3; font-size: .82em; line-height: 1.6; }
  .x-c:last-child { border-bottom: 0; }
  .x-c .n { font-weight: 700; white-space: nowrap; }
  .x-c .n u { text-decoration: none; color: var(--gray); font-weight: 500; font-size: .9em; }
  .x-c .t { word-break: keep-all; overflow-wrap: anywhere; }
  .x-c.re { padding-left: 2.1em; background: #ebebeb; position: relative; }
  .x-c.re::before { content: 'ㄴ'; position: absolute; left: 1em; top: .55em; color: var(--gray); }
  .x-gempty { padding: 1.4em .95em; font-size: .82em; color: var(--gray); text-align: center; }
</style>
<div class="x-g">
  <div class="x-gh"><b>{{머리글}}</b><span>글쓰기</span></div>
  <div class="x-gtab"><i>전체글</i><span>개념글</span><span>공지</span></div>
  {{갤러리}}
</div>` },
  gu_header: { name: '기사부 표지', group: '장르', sub: '구일오', head: '', text: '',
    fields: [[['corp', '회사 · 윗줄', '𝐋𝐀𝐍𝐃 𝐃𝐄𝐕𝐄𝐋𝐎𝐏𝐌𝐄𝐍𝐓 𝐂𝐎𝐑𝐏𝐎𝐑𝐀𝐓𝐈𝐎𝐍']], [['title', '제목', '記事簿'], ['tag', '노란 표', '𝐆𝐄𝐑𝐑𝐀𝐑𝐃']], [['date', '날짜', ''], ['time', '시간', '']], [['place', '장소', '']]],
    code: `<style>
  @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;700;900&family=IBM+Plex+Mono:wght@400;600&display=swap');
  .x-h { padding: 1.25em 1.35em 1.05em; background: #20211e; color: #eeeae0; border: .07em solid #11120f; border-radius: .33em; box-shadow: 0 .27em 0 #b7b4aa; }
  .x-row { display: flex; justify-content: space-between; align-items: flex-start; gap: .8em; }
  .x-corp { margin: 0; font: 400 .68em/1.6 'IBM Plex Mono', monospace; letter-spacing: .14em; color: #c3bfb3; }
  .x-title { margin: .4em 0 0; font: 900 2.4em/1.1 'Noto Serif KR', serif; letter-spacing: .08em; }
  .x-tag { flex: none; padding: .45em .65em; background: #fcd125; color: #151612; font: 700 .74em/1 'IBM Plex Mono', monospace; letter-spacing: .07em; }
  .x-tag:empty { display: none; }
  .x-meta { display: flex; flex-wrap: wrap; gap: .3em .9em; margin-top: 1em; padding-top: .75em; border-top: .07em solid #5a5b52; font-size: .74em; line-height: 1.6; }
  .x-meta span:empty { display: none; }
</style>
<div class="x-h">
  <div class="x-row"><div><p class="x-corp">{{corp}}</p><p class="x-title">{{title}}</p></div><div class="x-tag">{{tag}}</div></div>
  <div class="x-meta"><span>{{date}}</span><span>{{time}}</span><span>{{place}}</span></div>
</div>` },
  gu_news: { name: '신문 기사', group: '장르', sub: '구일오', head: '', text: '',
    fields: [[['bgpaper', '종이 배경 (도트)', 'on', 'switch']], [['label', '맨 위 글자', '新聞檔案'], ['no', '번호', '01 / 03']], [['paper', '신문 이름', 'South China Morning Post'], ['edition', '판', 'HONG KONG EDITION']], [['date', '날짜', '']], [['headline', '헤드라인', '', 'area']], [['body', '기사 내용', '', 'area']]],
    code: `<style>
  @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;700;900&family=IBM+Plex+Mono:wght@400;600&display=swap');
  .x-pg { padding: 1.15em 1em 1.3em; background-color: #e5e2d6; background-image: radial-gradient(rgba(56,55,42,.09) .6px, transparent .9px); background-size: 4px 4px; color: #22221f; border-radius: .2em .4em .4em .2em; box-shadow: .13em .13em 0 #c6c3b7, .27em .27em 0 #77786e; }
  .x-pg.pg-off { padding: 0; background: none; box-shadow: none; border-radius: 0; }
  .x-top { display: flex; align-items: center; justify-content: space-between; gap: .7em; padding-bottom: .7em; border-bottom: .07em solid #77786d; font: 400 .68em/1 'IBM Plex Mono', monospace; letter-spacing: .1em; }
  .x-no { padding: .4em .55em; background: #fcd125; color: #161713; font-weight: 700; }
  .x-no:empty { display: none; }
  .x-clip { position: relative; margin-top: 1.3em; padding: 1.3em 1em 1em; border: .07em solid #9c9b8b; background: #f7f4e9; box-shadow: .2em .27em 0 rgba(64,64,49,.14); }
  .x-tape { position: absolute; top: -.55em; left: 24%; width: 48%; height: 1.1em; transform: rotate(-2deg); background: rgba(181,166,125,.48); border-left: .07em dashed rgba(106,94,62,.35); border-right: .07em dashed rgba(106,94,62,.35); }
  .x-paper { margin: 0; text-align: center; font: 900 1.27em/1.15 Georgia, 'Noto Serif KR', serif; color: #22231d; }
  .x-ed { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .35em; margin-top: .7em; padding: .35em 0; border-top: .2em double #37392f; border-bottom: .07em solid #37392f; font: 400 .68em/1.5 'IBM Plex Mono', 'Pretendard', monospace; color: #67685a; }
  .x-hl { margin: .8em 0 0; font: 900 1.2em/1.45 Georgia, 'Noto Serif KR', serif; letter-spacing: -.02em; color: #1d2019; white-space: pre-wrap; }
  .x-hl:empty, .x-body:empty { display: none; }
  .x-body { margin-top: .75em; font: 400 .88em/1.85 Georgia, 'Noto Serif KR', serif; color: #444639; white-space: pre-wrap; }
</style>
<div class="x-pg pg-{{bgpaper}}">
  <div class="x-top"><span>{{label}}</span><span class="x-no">{{no}}</span></div>
  <div class="x-clip"><i class="x-tape"></i>
    <p class="x-paper">{{paper}}</p>
    <div class="x-ed"><span>{{edition}}</span><span>{{date}}</span></div>
    <p class="x-hl">{{headline}}</p>
    <div class="x-body">{{body}}</div>
  </div>
</div>` },
  gu_situ: { name: '情況 메모', group: '장르', sub: '구일오', head: '', text: '',
    fields: [[['title', '제목', '情況']], [['body', '내용', '', 'area']]],
    code: `<style>
  .x-s { padding: .9em 1em; border-top: .27em solid #33372d; background: #d7d7c7; color: #33372d; }
  .x-t { margin: 0; font-size: .8em; font-weight: 900; letter-spacing: .14em; color: #33382a; }
  .x-b { margin: .6em 0 0; font-size: .88em; line-height: 1.8; white-space: pre-wrap; }
  .x-b:empty { display: none; }
</style>
<div class="x-s"><p class="x-t">{{title}}</p><p class="x-b">{{body}}</p></div>` },
  gu_people: { name: '인물 기록', group: '장르', sub: '구일오', head: '', text: '',
    fields: [[['bgpaper', '종이 배경 (격자)', 'on', 'switch']], [['label', '맨 위 글자', '人物記錄'], ['no', '번호', '02 / 03']], [['n1', '인물 1 이름', '']], [['w1', '인물 1 · 服裝 (옷)', '', 'area']], [['p1', '인물 1 · 姿勢 (자세)', '', 'area']], [['n2', '인물 2 이름', '']], [['w2', '인물 2 · 服裝 (옷)', '', 'area']], [['p2', '인물 2 · 姿勢 (자세)', '', 'area']]],
    code: `<style>
  @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;700;900&family=IBM+Plex+Mono:wght@400;600&display=swap');
  .x-pg { padding: 1.15em 1em 1.3em; background-color: #d4d5cb; background-image: linear-gradient(rgba(64,68,54,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(64,68,54,.06) 1px, transparent 1px); background-size: 16px 16px; color: #303629; border-radius: .2em .4em .4em .2em; box-shadow: .13em .13em 0 #c6c3b7, .27em .27em 0 #77786e; }
  .x-pg.pg-off { padding: 0; background: none; box-shadow: none; border-radius: 0; }
  .x-top { display: flex; align-items: center; justify-content: space-between; gap: .7em; padding-bottom: .7em; border-bottom: .07em solid #777c6c; font: 400 .68em/1 'IBM Plex Mono', monospace; letter-spacing: .1em; }
  .x-no { padding: .4em .55em; background: #292e23; color: #eeeade; font-weight: 700; }
  .x-no:empty { display: none; }
  .x-c { margin-top: 1.1em; padding: 1em; border: .07em solid #636a58; background: #f1f0e5; box-shadow: .2em .2em 0 rgba(57,65,45,.15); }
  .x-c.dark { border-color: #151a12; background: #292e24; color: #eeebde; }
  .x-n { padding-bottom: .65em; border-bottom: .13em solid #383e2f; font: 900 1.6em/1 Impact, 'Arial Black', 'Pretendard', sans-serif; color: #2c3325; }
  .x-c.dark .x-n { border-color: #fcd125; color: #eeebde; }
  .x-k { margin: .8em 0 0; font-size: .68em; font-weight: 700; letter-spacing: .14em; color: #7c806e; }
  .x-c.dark .x-k { color: #abae9e; }
  .x-v { margin: .4em 0 0; font-size: .88em; line-height: 1.75; white-space: pre-wrap; }
  .x-sep { margin-top: .8em; border-top: .07em dashed #b3b6a5; }
  .x-c.dark .x-sep { border-color: #606653; }
</style>
<div class="x-pg pg-{{bgpaper}}">
  <div class="x-top"><span>{{label}}</span><span class="x-no">{{no}}</span></div>
  <div class="x-c"><div class="x-n">{{n1}}</div><p class="x-k">服裝</p><p class="x-v">{{w1}}</p><div class="x-sep"></div><p class="x-k">姿勢</p><p class="x-v">{{p1}}</p></div>
  <div class="x-c dark"><div class="x-n">{{n2}}</div><p class="x-k">服裝</p><p class="x-v">{{w2}}</p><div class="x-sep"></div><p class="x-k">姿勢</p><p class="x-v">{{p2}}</p></div>
</div>` },
  gu_memo: { name: '약속 메모지', group: '장르', sub: '구일오', head: '', text: '',
    fields: [[['num', '번호', '𝟗𝟒𝟎𝟏𝟗𝟒']], [['body', '내용', '', 'area']]],
    code: `<style>
  @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;700;900&family=IBM+Plex+Mono:wght@400;600&display=swap');
  .x-m { position: relative; padding: .95em 1em 1em 1.6em; border: .07em solid #c2b996; background-color: #ece4bf; background-image: linear-gradient(90deg, transparent 1.07em, rgba(175,78,49,.35) 1.07em, rgba(175,78,49,.35) 1.13em, transparent 1.13em); box-shadow: .13em .2em 0 rgba(72,68,48,.13); color: #3e4330; }
  .x-clip { position: absolute; right: .8em; top: -.45em; width: .75em; height: 1.95em; border: .13em solid #7f8376; border-radius: .45em; transform: rotate(15deg); box-shadow: .07em .07em .07em rgba(0,0,0,.2); }
  .x-num { padding-right: 1em; font: 700 .95em/1.4 'IBM Plex Mono', monospace; color: #4c513a; }
  .x-b { margin-top: .6em; font-size: .88em; line-height: 1.95em; white-space: pre-wrap; min-height: 3.9em;
    background-image: repeating-linear-gradient(to bottom, transparent 0, transparent calc(1.95em - 1px), rgba(107,115,78,.23) calc(1.95em - 1px), rgba(107,115,78,.23) 1.95em); }
</style>
<div class="x-m"><i class="x-clip"></i><div class="x-num">{{num}}</div><div class="x-b">{{body}}</div></div>` },
  gu_rel: { name: '관계 카드', group: '장르', sub: '구일오', head: '', text: '',
    fields: [[['title', '제목', '各花入各眼']], [['body', '내용', '', 'area']]],
    code: `<style>
  @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;700;900&family=IBM+Plex+Mono:wght@400;600&display=swap');
  .x-r { margin-left: 0; padding: .95em; border: .07em solid #a6a798; background: #f5f2e8; box-shadow: -.2em .2em 0 #c8c7b9; color: #404536; }
  .x-t { padding-bottom: .55em; border-bottom: .07em solid #bdbdac; font: 700 1.07em/1.3 'Noto Serif KR', serif; letter-spacing: .07em; color: #3b4130; }
  .x-b { margin: .6em 0 0; font-size: .88em; line-height: 1.8; white-space: pre-wrap; }
  .x-b:empty { display: none; }
</style>
<div class="x-r"><div class="x-t">{{title}}</div><p class="x-b">{{body}}</p></div>` },
  gu_pager: { name: '모토로라 삐삐', group: '장르', sub: '구일오', head: '', text: '',
    fields: [[['brand', '브랜드', '𝗠𝗢𝗧𝗢𝗥𝗢𝗟𝗔'], ['num', '화면 숫자', '345']], [['body', '속마음 · 메시지', '', 'area']]],
    code: `<style>
  @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;700;900&family=IBM+Plex+Mono:wght@400;600&display=swap');
  .x-p { padding: .9em; border: .07em solid #10130d; border-radius: 1em; background: linear-gradient(145deg, #3c4135, #1c2118); box-shadow: 0 .27em 0 #10150d, inset 0 .07em .07em #676c60; }
  .x-top { display: flex; justify-content: space-between; align-items: center; gap: .6em; margin-bottom: .6em; font: 400 .68em/1 'IBM Plex Mono', monospace; letter-spacing: .1em; color: #b8bca9; }
  .x-led { width: .5em; height: .5em; border-radius: 50%; background: #fcd125; box-shadow: 0 0 .3em rgba(207,107,61,.45); }
  .x-lcd { padding: .8em; border: .13em solid #687d47; border-radius: .33em; background-color: #a5b984; background-image: repeating-linear-gradient(to bottom, transparent 0, transparent 2px, rgba(31,57,19,.055) 2px, rgba(31,57,19,.055) 3px); box-shadow: inset .13em .13em .33em rgba(26,43,15,.3); color: #263d1c; }
  .x-num { padding-bottom: .4em; border-bottom: .07em solid rgba(40,65,26,.35); font: 700 1.33em/1.2 'IBM Plex Mono', monospace; letter-spacing: .13em; color: #2e4521; }
  .x-b { margin-top: .55em; font: 400 .88em/1.8 'IBM Plex Mono', 'Pretendard', monospace; white-space: pre-wrap; }
  .x-b:empty { display: none; }
  .x-btns { display: flex; justify-content: flex-end; gap: .45em; margin-top: .6em; }
  .x-btns i { width: 1.15em; height: .35em; border: .07em solid #141a10; border-radius: .2em; background: #626953; }
</style>
<div class="x-p"><div class="x-top"><span>{{brand}}</span><i class="x-led"></i></div>
  <div class="x-lcd"><div class="x-num">{{num}}</div><div class="x-b">{{body}}</div></div>
  <div class="x-btns"><i></i><i></i></div></div>` },
  custom: { name: '직접 만들기', head: '머리글', text: '여기에 내용을 써요', code: `<style>
  /* 이 상자 안에서만 쓰이는 CSS예요. {{머리글}} · {{내용}} 자리에 입력한 글이 들어가요 */
  .x-box { padding: 1em 1.2em; border-radius: .7em; background: #ffffff; border: 1px solid #e5e8eb; }
  .x-box b { display: block; margin-bottom: .3em; }
  .x-box p { margin: 0; white-space: pre-wrap; }
</style>
<div class="x-box"><b>{{머리글}}</b><p>{{내용}}</p></div>` },
};
const boxCssCache = new Map();
const boxFontLinks = new Set();
/** 상자 CSS의 선택자 앞에 상자 이름을 붙여 그 상자 안에서만 쓰이게 함 (:root · html · body는 상자 자신) */
function scopeBoxCss(css, scope) {
  const key = scope + '\u0000' + css;
  if (boxCssCache.has(key)) return boxCssCache.get(key);
  // 웹폰트 @import 는 페이지에 한 번만 붙임 (저장할 때 글꼴도 함께 들어가도록 crossorigin)
  // 주소 안에 ; 가 있어도 (wght@400;700) 따옴표 · 괄호 단위로 읽음
  css = css.replace(/@import\s+(?:url\(\s*(['"]?)([^'")]+)\1\s*\)|(['"])([^'"]+)\3)[^;]*;/g, (m, q1, u1, q2, u2) => {
    const href = u1 || u2;
    if (/^https:\/\//.test(href) && !boxFontLinks.has(href)) {
      boxFontLinks.add(href);
      document.head.insertBefore(h('link', { rel: 'stylesheet', href, crossorigin: 'anonymous' }), $('#gen-style'));
    }
    return '';
  });
  const d = document.implementation.createHTMLDocument('');
  const st = d.createElement('style');
  st.textContent = css;
  d.head.append(st);
  const pre = (sel) => sel.split(',').map((x) => {
    x = x.trim();
    if (/^(:root|html|body)$/i.test(x)) return scope;
    return `${scope} ${x.replace(/^(:root|html|body)\b\s*/i, '')}`;
  }).join(', ');
  const walk = (rules) => [...rules].map((r) => {
    if (r.type === CSSRule.STYLE_RULE) return `${pre(r.selectorText)}{${r.style.cssText}}`;
    if (r.type === CSSRule.MEDIA_RULE) return `@media ${r.media.mediaText}{${walk(r.cssRules)}}`;
    if (r.type === CSSRule.SUPPORTS_RULE) return `@supports ${r.conditionText}{${walk(r.cssRules)}}`;
    if (r.type === CSSRule.IMPORT_RULE) return '';
    return r.cssText; // @keyframes · @font-face
  }).join('\n');
  let out = '';
  try { out = walk(st.sheet.cssRules); } catch (e) { out = ''; }
  boxCssCache.set(key, out);
  return out;
}
/** 상자 HTML: 위험한 태그 · 속성은 빼고, {{머리글}} · {{내용}} 자리를 채움 */
/* 갤러리 글 붙여넣기 → 글 · 댓글로 정리
   [1] 제목: …  /  글쓴이: 닉(아이피) | 조회수: 14,203 | 추천: 382  /  내용: … (여러 줄 가능)  /  ㄴ 닉(아이피): 댓글 (더 들여 쓰면 답글) */
// MISFIT 태그 속성 읽기: name="값" (따옴표 안의 &quot; 등도 풀기)
function tagAttrs(raw) {
  const out = {};
  const ta = document.createElement('textarea');
  for (const m of String(raw).matchAll(/([\w-]+)\s*=\s*"([^"]*)"/g)) { ta.innerHTML = m[2]; out[m[1]] = ta.value; }
  return out;
}
// 갤러리 화면에서 복사하면 닉네임과 댓글이 붙어 나와서, 자주 쓰는 닉네임으로 나눔
const GALL_NICKS = ['갤러리지박령', '래퍼지망생', '비트장인', '힙알못', '힙붕이', '힙찔이', '힙갤러', '눈팅러', '리스너', '디깅러', '쇼미충', '갤주', '고닉', '유동', '익명', '뉴비', 'ㅇㅇㅇ', 'ㅇㅇ'];
function splitNick(line, known) {
  const t = line.trim();
  const named = t.match(/^([^:：\s]{1,12})\s*[:：]\s*(.+)$/);
  if (named) return { nick: named[1], ip: '', text: named[2] };
  const n = [...known].sort((a, b) => b.length - a.length).find((k) => t.startsWith(k) && t.length > k.length);
  return n ? { nick: n, ip: '', text: t.slice(n.length).trim() } : { nick: '', ip: '', text: t };
}
function parseMisfitDC(raw) {
  const a = tagAttrs(raw);
  return String(a.data || '').split('|').map((chunk, i) => {
    const seg = chunk.split('~').map((x) => x.trim()).filter(Boolean);
    if (!seg.length) return null;
    const p = { no: String(i + 1).padStart(2, '0'), title: seg[0], meta: {}, body: [], cmts: [] };
    let k = 1;
    if (seg[1] && !/^[^:：\s]{1,12}\s*[:：]/.test(seg[1])) { p.body.push(seg[1]); k = 2; }
    for (; k < seg.length; k++) { const c = splitNick(seg[k], []); p.cmts.push({ nick: c.nick, ip: '', text: c.text, re: false }); }
    return p;
  }).filter(Boolean);
}
// 화면에서 복사한 모양: '03제목[10]' ↵ 본문 ↵ '전체 댓글 10개' ↵ '닉네임댓글' …
function parseGallCopied(text) {
  const lines = String(text).replace(/\r/g, '').split('\n').map((l) => l.trim()).filter(Boolean);
  const posts = []; let cur = null, inC = false;
  const known = new Set(GALL_NICKS);
  for (const l of lines) {
    const hd = l.match(/^(.*?)\s*\[\s*(\d+)\s*\]$/);
    if (hd && !/^전체\s*댓글/.test(l)) {
      const nm = hd[1].match(/^(\d{2,3})(?=[^\d\s])/);
      cur = { no: nm ? nm[1] : '', title: nm ? hd[1].slice(nm[1].length).trim() : hd[1].trim(), meta: {}, body: [], cmts: [] };
      posts.push(cur); inC = false; continue;
    }
    if (!cur) continue;
    if (/^전체\s*댓글\s*\d*\s*개?$/.test(l)) { inC = true; continue; }
    if (!inC) { cur.body.push(l); continue; }
    const c = splitNick(l, known);
    cur.cmts.push({ nick: c.nick, ip: '', text: c.text, re: false });
  }
  return posts;
}
function parseGall(text) {
  if (/<\s*MisfitDC\b/.test(text || '')) return parseMisfitDC(String(text).match(/<\s*MisfitDC\b[\s\S]*?\/?>/)[0]);
  if (!/(^|\n)\s*(\[[^\]]*\]\s*)?제목\s*[:：]/.test(text || '') && /(^|\n)\s*전체\s*댓글\s*\d*\s*개?\s*(\n|$)/.test(text || '')) return parseGallCopied(text);
  const posts = [];
  let cur = null, inBody = false, baseIndent = null;
  const who = (raw) => {
    const m = String(raw || '').trim().match(/^(.*?)\s*[(（]\s*([^()（）]*)\s*[)）]\s*$/);
    return m ? { nick: m[1].trim(), ip: m[2].trim() } : { nick: String(raw || '').trim(), ip: '' };
  };
  for (const line of String(text || '').replace(/\r/g, '').split('\n')) {
    const t = line.trim();
    const head = t.match(/^(?:\[\s*([^\]]*)\s*\]\s*)?제목\s*[:：]\s*(.*)$/);
    if (head) { cur = { no: head[1] || '', title: head[2].trim(), meta: {}, body: [], cmts: [] }; posts.push(cur); inBody = false; baseIndent = null; continue; }
    if (!cur) continue;
    const cm = line.match(/^(\s*)ㄴ\s*(.+?)\s*[:：]\s*([\s\S]*)$/);
    if (cm) {
      const ind = cm[1].replace(/\t/g, '    ').length;
      if (baseIndent == null) baseIndent = ind;
      cur.cmts.push({ ...who(cm[2]), text: cm[3].trim(), re: ind > baseIndent });
      inBody = false;
      continue;
    }
    if (!inBody && /^(글쓴이|작성자)\s*[:：]/.test(t)) {
      for (const part of t.split(/\s*[|｜]\s*/)) {
        const kv = part.match(/^([^:：]+?)\s*[:：]\s*(.*)$/);
        if (kv) cur.meta[kv[1].trim()] = kv[2].trim();
      }
      continue;
    }
    const bm = t.match(/^(내용|본문)\s*[:：]\s*([\s\S]*)$/);
    if (bm && !inBody) { inBody = true; cur.body.push(bm[2]); continue; }
    if (inBody) cur.body.push(line.replace(/\s+$/, ''));
    else if (t && !cur.cmts.length) { inBody = true; cur.body.push(t); }
  }
  return posts;
}
function gallHtml(text) {
  const posts = parseGall(text);
  if (!posts.length) return '<div class="x-gempty">갤러리 글을 붙여넣으면 여기에 정리돼요</div>';
  const pick = (m, ...keys) => { for (const k of keys) if (m[k] != null && m[k] !== '') return m[k]; return ''; };
  return posts.map((p) => {
    const w = (() => { const raw = pick(p.meta, '글쓴이', '작성자'); const m = raw.match(/^(.*?)\s*[(（]\s*([^()（）]*)\s*[)）]\s*$/); return m ? { nick: m[1], ip: m[2] } : { nick: raw, ip: '' }; })();
    const views = pick(p.meta, '조회수', '조회'), up = pick(p.meta, '추천', '개념'), down = pick(p.meta, '비추천', '비추');
    const date = pick(p.meta, '날짜', '작성일', '시간');
    const body = p.body.join('\n').replace(/^\n+|\n+$/g, '');
    const nC = p.cmts.length;
    return `<div class="x-gp">
      <div class="x-gt"><h4>${p.no ? `<em>[${esc(p.no)}]</em>` : ''}${fmt(p.title)}</h4>
        <div class="x-gm"><span>${w.nick ? `<b>${esc(w.nick)}</b>` : ''}${w.ip ? `<u>(${esc(w.ip)})</u>` : ''}${date ? `<s>${esc(date)}</s>` : ''}</span>
        <span>${views ? `<s>조회 ${esc(views)}</s>` : ''}${up ? `<s>추천 ${esc(up)}</s>` : ''}<s>댓글 ${nC}</s></span></div></div>
      ${body ? `<div class="x-gb">${fmt(body)}</div>` : ''}
      ${up || down ? `<div class="x-gr"><div class="up"><span><b>${esc(up || '0')}</b>개념</span></div><div><span><b>${esc(down || '0')}</b>비추</span></div></div>` : ''}
      ${nC ? `<div class="x-gc"><div class="x-gch">전체 댓글 <i>${nC}</i>개</div>${p.cmts.map((c) => `<div class="x-c${c.re ? ' re' : ''}"><span class="n">${esc(c.nick)}${c.ip ? `<u>(${esc(c.ip)})</u>` : ''}</span><span class="t">${fmt(c.text)}</span></div>`).join('')}</div>` : ''}
    </div>`;
  }).join('');
}
// 배경 전용 상자(예: MISFIT 갤러리)는 그 배경일 때만 보이고 넣을 수 있음
const boxAllowed = (bx) => { const pr = BOX_PRESETS[(bx || {}).preset]; return !pr || !pr.only || state.bgRef === pr.only; };
function boxHtml(bx) {
  const code = bx.code || '';
  const css = [...code.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n');
  const val = (k) => {
    const f = boxFields(bx).find(([key]) => key === k);
    let v = bx.vals && k in bx.vals ? bx.vals[k] : f ? f[2] : null;
    if (v == null) return null;
    if (k === 'lv') v = String(v).replace(/^\s*lv\.?\s*/i, ''); // 'Lv.39'처럼 써도 Lv가 두 번 나오지 않게
    return String(v);
  };
  const num = (k) => (/^\d+(\.\d+)?$/.test(k) ? +k : parseFloat(val(k)));
  const body = code.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/\{\{\s*(머리글|head)\s*\}\}/gi, () => esc(bx.head || ''))
    .replace(/\{\{\s*(내용|text)\s*\}\}/gi, () => fmt(bx.text || ''))
    .replace(/\{\{\s*갤러리\s*\}\}/g, () => gallHtml(bx.text || ''))
    .replace(/\{\{\s*(로그|log)\s*\}\}/gi, () => (bx.text || '').split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
      const m = l.match(/^([^:：\s][^:：]{0,23}?)\s*[:：]\s*([\s\S]*)$/);
      return m ? `<div class="x-l"><b>${esc(m[1])}:</b> ${fmt(m[2])}</div>` : `<div class="x-l">${fmt(l)}</div>`;
    }).join(''))
    .replace(/\{\{\s*줄\s*:\s*(\w+)\s*\}\}/g, (m, k) => (val(k) || '').split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
      const me = /^[>＞]\s*/.test(l);
      return `<div class="x-b${me ? ' me' : ''}">${fmt(l.replace(/^[>＞]\s*/, ''))}</div>`;
    }).join(''))
    .replace(/\{\{\s*%\s*([\w.]+)\s*\/\s*([\w.]+)\s*\}\}/g, (m, a, b) => {
      const x = num(a), y = num(b);
      return `${y > 0 && x >= 0 ? Math.max(0, Math.min(100, (x / y) * 100)).toFixed(1) : 0}%`;
    })
    .replace(/\{\{\s*(\w+)\s*\}\}/g, (m, k) => { const v = val(k); return v == null ? m : esc(v); });
  const doc = new DOMParser().parseFromString(`<body>${body}</body>`, 'text/html');
  doc.querySelectorAll('script, iframe, object, embed, link, meta, base, form').forEach((el) => el.remove());
  doc.querySelectorAll('*').forEach((el) => {
    for (const a of [...el.attributes]) {
      if (/^on/i.test(a.name) || /^\s*javascript:/i.test(a.value)) el.removeAttribute(a.name);
    }
  });
  return { css, html: doc.body.innerHTML };
}
// 상자의 추가 입력 칸 목록 [키, 이름, 기본값] (넣을 때 모양에서 복사해 두므로 코드를 고쳐도 유지)
function boxFields(bx) {
  const rows = bx.fields || (BOX_PRESETS[bx.preset] || {}).fields || [];
  return rows.flat();
}
function boxFigure(id) {
  const bx = state.boxes[id];
  const scope = `.hb-${id.replace(/[^\w-]/g, '')}`;
  const { css, html } = boxHtml(bx);
  const fig = h('div', { class: `hbox align-${bx.align || 'center'}`, 'data-box': id, title: '눌러서 상자 글 · 크기 · 모양 고치기' });
  fig.style.setProperty('--box-w', `${bx.w || 100}%`);
  fig.innerHTML = `<style>${scopeBoxCss(css, scope)}</style><div class="hb-root ${scope.slice(1)}">${html}</div>`;
  return fig;
}
function boxLineIndex(id) {
  const lines = state.text.split('\n');
  return [lines, lines.findIndex((l) => l.trim().includes(`(box:${id})`))];
}
// 상자 줄을 한 문단 위 · 아래로 (빈 줄은 건너뜀)
function moveBox(id, dir) {
  const [lines, i] = boxLineIndex(id);
  if (i < 0) return;
  let j = i + dir;
  while (j >= 0 && j < lines.length && !lines[j].trim()) j += dir;
  if (j < 0 || j >= lines.length) return;
  const [line] = lines.splice(i, 1);
  lines.splice(dir < 0 ? j : j, 0, line);
  commit();
  state.text = lines.join('\n'); src.value = state.text;
  changed(); commit();
}
function removeBox(id) {
  const [lines, i] = boxLineIndex(id);
  if (i >= 0) lines.splice(i, 1);
  state.text = lines.join('\n'); src.value = state.text;
  const { [id]: _, ...rest } = state.boxes;
  state.boxes = rest;
}
function openBoxInsertPop(anchor) {
  const tiles = h('div', { class: 'box-presets' });
  const folders = {};
  const subs = {};
  const SUB_ORDER = ['MISFIT', 'ACCORD', 'MENAGERIE', '구일오'];
  const rank = ([k, pr]) => (k === 'custom' ? -1 : pr.sub ? 100 + SUB_ORDER.indexOf(pr.sub) : 0);
  const order = Object.entries(BOX_PRESETS).filter(([, pr]) => !pr.only || state.bgRef === pr.only).map((e, i) => [e, i]).sort(([a, i], [b, j]) => rank(a) - rank(b) || i - j).map(([e]) => e);
  order.forEach(([k, pr]) => {
    let target = tiles;
    if (pr.group) {
      const f = folders[pr.group] = folders[pr.group] || h('div', { class: 'box-folder-in', hidden: !(uiState.boxFolder === pr.group) });
      const sk = `${pr.group}/${pr.sub || ''}`;
      if (!subs[sk]) {
        subs[sk] = h('div', { class: 'box-presets' });
        f.append(h('div', { class: 'box-sub' }, pr.sub ? h('div', { class: 'box-sub-t' }, pr.sub) : null, subs[sk]));
      }
      target = subs[sk];
    }
    target.append(h('button', { type: 'button', class: 'box-preset', onclick: () => {
      closePop();
      const id = newId();
      state.boxes = { ...(state.boxes || {}), [id]: { preset: k, code: pr.code, head: pr.head, text: pr.text, w: k === 'pager' || k === 'sticky' ? 70 : 100, align: 'center', fields: pr.fields ? copyState(pr.fields) : undefined, vals: pr.fields ? Object.fromEntries(pr.fields.flat().map(([fk, , dv]) => [fk, dv])) : undefined } };
      commit();
      insertSnippet(`![](box:${id})\n`, '', true);
      // 입력 반영을 기다리지 않고 바로 그려서 상자를 열어 줌
      clearTimeout(srcTimer); state.text = src.value; changed(); renderQueued = false; render();
      buildFields();
      const f = $(`#stage .hbox[data-box="${id}"]`);
      if (f) { f.scrollIntoView({ block: 'center' }); requestAnimationFrame(() => openBoxPop(f, id)); }
    } }, h('b', {}, pr.name)));
  });
  const folderEls = Object.entries(folders).map(([g, inner]) => {
    const n = inner.querySelectorAll('.box-preset').length;
    const btn = h('button', { type: 'button', class: 'box-folder' + (inner.hidden ? '' : ' open') }, h('span', { html: icon('folder') }), h('b', {}, g), h('small', {}, `${n}개`), h('span', { class: 'bf-chev', html: icon('chevdown') }));
    btn.addEventListener('click', () => { inner.hidden = !inner.hidden; btn.classList.toggle('open', !inner.hidden); uiState.boxFolder = inner.hidden ? '' : g; saveUi(); });
    return h('div', { class: 'box-folder-wrap' }, btn, inner);
  });
  openPop(h('div', {}, h('div', { class: 'pop-title' }, 'HTML 상자 넣기'),
    h('p', { class: 'pop-note', style: 'margin:0 2px 10px' }, '커서가 있는 곳에 상자를 넣어요. 상자 안 글은 따로 써요.'), tiles, ...folderEls), anchor);
}
function openBoxPop(anchor, id) {
  const bx = state.boxes[id];
  if (!bx) return;
  const upd = (patch, rebuild) => {
    state.boxes = { ...state.boxes, [id]: { ...state.boxes[id], ...patch } };
    changed();
    if (rebuild) setTimeout(() => { const f = $(`#stage .hbox[data-box="${CSS.escape(id)}"]`); if (f) openBoxPop(f, id); }, 60);
  };
  const usesHead = /\{\{\s*(머리글|head)\s*\}\}/i.test(bx.code);
  const usesLog = /\{\{\s*(로그|log)\s*\}\}/i.test(bx.code);
  const usesGall = /\{\{\s*갤러리\s*\}\}/.test(bx.code);
  const usesText = usesLog || usesGall || /\{\{\s*(내용|text)\s*\}\}/i.test(bx.code);
  const headIn = h('input', { type: 'text', class: 'input', value: bx.head || '', placeholder: '머리글 (비우면 숨김)', oninput: (e) => upd({ head: e.target.value }) });
  const textIn = h('textarea', { class: 'input area-input', rows: usesGall ? 10 : usesLog ? 7 : 4, placeholder: usesGall ? '[1] 제목: 글 제목\n글쓴이: ㅇㅇ(223.38) | 조회수: 1,234 | 추천: 56\n내용: 본문 (여러 줄 가능)\n\n  ㄴ ㅇㅇ(118.235): 댓글\n    ㄴ ㅇㅇ(175.223): 더 들여 쓰면 답글\n\n갤러리 화면에서 복사한 글이나 <MisfitDC …/> 태그를 그대로 붙여넣어도 돼요' : usesLog ? '이름: 대사\n이름: 대사' : '상자 안에 들어갈 글', oninput: (e) => upd({ text: e.target.value }) }, bx.text || '');
  const out = h('output', {}, `${bx.w || 100}%`);
  const sl = h('input', { type: 'range', class: 'slider', min: 20, max: 100, step: 1, value: bx.w || 100 });
  sl.style.setProperty('--p', `${((bx.w || 100) - 20) / 80 * 100}%`);
  sl.addEventListener('input', () => { out.textContent = `${sl.value}%`; sl.style.setProperty('--p', `${(sl.value - 20) / 80 * 100}%`); upd({ w: +sl.value }); });
  const presetSel = h('select', { class: 'select', 'aria-label': '상자 모양' },
    Object.entries(BOX_PRESETS).filter(([, pr]) => !pr.group).sort(([a], [b]) => (a === 'custom' ? -1 : b === 'custom' ? 1 : 0)).map(([k, pr]) => h('option', { value: k }, pr.name)),
    [...new Set(Object.values(BOX_PRESETS).filter((pr) => pr.group && (!pr.only || state.bgRef === pr.only)).map((pr) => `${pr.group}${pr.sub ? ` · ${pr.sub}` : ''}`))].map((g) => h('optgroup', { label: g }, Object.entries(BOX_PRESETS).filter(([, pr]) => pr.group && (!pr.only || state.bgRef === pr.only) && `${pr.group}${pr.sub ? ` · ${pr.sub}` : ''}` === g).map(([k, pr]) => h('option', { value: k }, pr.name)))));
  presetSel.value = bx.preset in BOX_PRESETS ? bx.preset : 'custom';
  presetSel.addEventListener('change', () => {
    const k = presetSel.value;
    const edited = BOX_PRESETS[bx.preset] && bx.code !== BOX_PRESETS[bx.preset].code;
    if (edited && !confirm('고친 HTML 코드가 새 모양으로 바뀌어요. 바꿀까요?')) { presetSel.value = bx.preset; return; }
    const np = BOX_PRESETS[k];
    commit(); upd({ preset: k, code: np.code, fields: np.fields ? copyState(np.fields) : undefined, vals: np.fields ? { ...Object.fromEntries(np.fields.flat().map(([fk, , dv]) => [fk, dv])), ...(state.boxes[id].vals || {}) } : state.boxes[id].vals }, true); commit();
  });
  const codeIn = h('textarea', { class: 'input code-input', rows: 8, spellcheck: 'false' }, bx.code);
  let codeT;
  codeIn.addEventListener('input', () => { clearTimeout(codeT); codeT = setTimeout(() => upd({ code: codeIn.value, preset: 'custom' }), 350); });
  const [, li] = boxLineIndex(id);
  const fieldRows = bx.fields || (BOX_PRESETS[bx.preset] || {}).fields || [];
  const fieldsEl = fieldRows.length ? h('div', { class: 'box-fields' }, fieldRows.map((row) => h('div', { class: 'bf-row' }, row.map(([fk, fl, dv, kind]) => {
    const cur = bx.vals && fk in bx.vals ? bx.vals[fk] : dv;
    const setV = (v) => upd({ vals: { ...(state.boxes[id].vals || {}), [fk]: v } });
    if (kind === 'color') {
      // 색 칸: 자주 쓰는 색 + 직접 고르기
      const dots = h('div', { class: 'shadow-colors bf-dots' });
      const paint = () => $$('.sc-dot', dots).forEach((b) => b.classList.toggle('on', b.dataset.c === ((state.boxes[id].vals || {})[fk] || dv)));
      const pick = h('input', { type: 'color', class: 'sc-pick', value: /^#[0-9a-f]{6}$/i.test(cur) ? cur : dv, 'aria-label': '직접 고르기', oninput: (e) => { setV(e.target.value); paint(); } });
      ['#7048e8', '#e8506a', '#f76707', '#e0a100', '#2f9e44', '#1c7ed6', '#191f28', '#7ed957'].forEach((c) => {
        const b = h('button', { type: 'button', class: 'sc-dot', 'data-c': c, 'aria-label': c, onclick: () => { setV(c); pick.value = c; paint(); } });
        b.style.background = c; dots.append(b);
      });
      dots.append(pick);
      paint();
      return h('div', { class: 'bf bf-wide' }, h('span', {}, fl), dots, myPaletteRow(() => (state.boxes[id].vals || {})[fk] || dv, (c) => { setV(c); if (/^#[0-9a-f]{6}$/i.test(c)) pick.value = c; paint(); }));
    }
    if (kind === 'switch') return h('label', { class: 'row bf-switch' }, labelEl(fl),
      h('input', { type: 'checkbox', class: 'switch', role: 'switch', checked: cur !== 'off', onchange: (e) => setV(e.target.checked ? 'on' : 'off') }));
    if (kind === 'area') return h('label', { class: 'bf bf-wide' }, h('span', {}, fl),
      h('textarea', { class: 'input area-input', rows: 3, placeholder: dv || '여기에 써요', oninput: (e) => setV(e.target.value) }, cur));
    return h('label', { class: 'bf' }, h('span', {}, fl),
      h('input', { type: 'text', class: 'input', value: cur, placeholder: dv, oninput: (e) => setV(e.target.value) }));
  })))) : null;
  openPop(h('div', { class: 'box-pop' },
    h('div', { class: 'pop-title' }, `HTML 상자 · ${(BOX_PRESETS[bx.preset] || {}).sub ? `${BOX_PRESETS[bx.preset].sub} ` : ''}${(BOX_PRESETS[bx.preset] || BOX_PRESETS.custom).name}`),
    usesHead ? h('div', { class: 'pop-label' }, bx.preset === 'transcript' ? '오른쪽 위 글자' : usesGall ? '갤러리 이름' : '머리글') : null, usesHead ? headIn : null,
    usesText ? h('div', { class: 'pop-label' }, usesGall ? '글 (양식대로 붙여넣으면 제목 · 글쓴이 · 댓글로 정리돼요)' : usesLog ? '대화 (한 줄에 한 마디 · 이름: 대사)' : '내용') : null, usesText ? textIn : null,
    fieldsEl ? h('div', { class: 'pop-label' }, bx.preset === 'dice' ? '주사위' : (BOX_PRESETS[bx.preset] || {}).group ? '내용' : '수치') : null, fieldsEl,
    h('div', { class: 'pop-label row-top' }, '폭', out), sl,
    h('div', { class: 'pop-label' }, '정렬'), segEl(ALIGN3, bx.align || 'center', (v) => upd({ align: v }), true),
    h('div', { class: 'pop-label' }, '글 속 위치'),
    h('div', { class: 'box-move' },
      h('button', { type: 'button', class: 'btn btn-sm', disabled: li <= 0, onclick: () => { moveBox(id, -1); closePop(); } }, '한 문단 위로'),
      h('button', { type: 'button', class: 'btn btn-sm', onclick: () => { moveBox(id, 1); closePop(); } }, '한 문단 아래로')),
    h('div', { class: 'pop-label' }, '모양'), presetSel,
    h('details', { class: 'box-code' }, h('summary', {}, 'HTML 코드 고치기'),
      h('p', { class: 'pop-note' }, '{{머리글}} · {{내용}} 자리에 위 글이 들어가요. CSS는 이 상자 안에서만 쓰여요.'), codeIn),
    h('div', { class: 'pop-foot' },
      h('button', { type: 'button', class: 'link-btn danger', onclick: () => { commit(); removeBox(id); changed(); commit(); buildFields(); closePop(); toast('상자를 지웠어요', { label: '되돌리기', fn: undo }); } }, '삭제'),
      h('button', { type: 'button', class: 'btn btn-primary btn-sm', onclick: () => { closePop(); commit(); } }, '완료'))), anchor, () => commit(), { beside: anchor });
}

/* =========================================================
   찾아 바꾸기: 글 속 단어를 찾아 하나씩 · 모두 바꾸거나 지우기
   - 찾은 곳은 입력창 뒤에 깐 같은 모양의 층에 색칠해서 보여 줌 (검색창에 커서를 둔 채로 볼 수 있게)
   ========================================================= */
const find = { q: '', rep: '', cs: false, idx: -1, list: [] };
const findBar = $('#find-bar');
const srcHl = $('#src-hl');
const reEsc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function findRegex() { return find.q ? new RegExp(reEsc(find.q), find.cs ? 'g' : 'gi') : null; }
function findScan(keepNear) {
  const re = findRegex();
  const prevPos = find.list[find.idx] ? find.list[find.idx][0] : -1;
  find.list = [];
  if (re) for (const m of src.value.matchAll(re)) find.list.push([m.index, m.index + m[0].length]);
  if (!find.list.length) find.idx = -1;
  else if (keepNear && prevPos >= 0) { const k = find.list.findIndex(([st]) => st >= prevPos); find.idx = k < 0 ? 0 : k; }
  else if (find.idx < 0 || find.idx >= find.list.length) find.idx = 0;
  findPaint();
}
function findPaint(scroll) {
  const open = !findBar.hidden && find.list.length > 0;
  srcHl.hidden = !open;
  const cnt = $('#find-count');
  if (cnt) {
    cnt.textContent = !find.q ? '' : find.list.length ? `${find.idx + 1} / ${find.list.length}` : '없음';
    cnt.classList.toggle('none', !!find.q && !find.list.length);
  }
  $$('#find-bar .fb-need').forEach((b) => (b.disabled = !find.list.length));
  if (!open) return;
  // 입력창과 같은 글자 · 여백 · 줄바꿈으로 맞춘 층에 찾은 곳만 색칠
  const cs = getComputedStyle(src);
  Object.assign(srcHl.style, {
    font: cs.font, letterSpacing: cs.letterSpacing, padding: cs.padding, lineHeight: cs.lineHeight,
    width: `${src.clientWidth}px`, height: `${src.clientHeight}px`,
  });
  const v = src.value;
  let html = '', at = 0;
  find.list.forEach(([st, en], i) => {
    html += esc(v.slice(at, st)) + `<mark class="${i === find.idx ? 'cur' : ''}">${esc(v.slice(st, en))}</mark>`;
    at = en;
  });
  srcHl.innerHTML = html + esc(v.slice(at)) + '\n';
  if (scroll) {
    const cur = srcHl.querySelector('mark.cur');
    if (cur) src.scrollTop = Math.max(0, cur.offsetTop - src.clientHeight / 3);
  }
  srcHl.scrollTop = src.scrollTop;
}
function findGo(step) {
  if (!find.list.length) return;
  find.idx = (find.idx + step + find.list.length) % find.list.length;
  findPaint(true);
}
function setText(v) {
  src.value = v;
  state.text = v;
  updateStats();
  changed();
}
function findReplaceOne() {
  const m = find.list[find.idx];
  if (!m) return;
  const v = src.value;
  commit();
  setText(v.slice(0, m[0]) + find.rep + v.slice(m[1]));
  commit();
  findScan(false);
  // 바꾼 자리 다음 것으로
  const k = find.list.findIndex(([st]) => st >= m[0] + find.rep.length);
  find.idx = find.list.length ? (k < 0 ? 0 : k) : -1;
  findPaint(true);
}
function findReplaceAll(withText) {
  const re = findRegex();
  if (!re || !find.list.length) return;
  const n = find.list.length;
  commit();
  setText(src.value.replace(re, () => withText));
  commit();
  findScan(false);
  toast(withText ? `${n}곳을 ‘${withText}’(으)로 바꿨어요` : `‘${find.q}’ ${n}곳을 지웠어요`, { label: '되돌리기', fn: undo }, 3600);
}
function openFind() {
  if (findBar.hidden) {
    findBar.hidden = false;
    const qIn = h('input', { type: 'text', class: 'input fb-in', id: 'find-q', placeholder: '찾을 말', value: find.q, 'aria-label': '찾을 말', autocomplete: 'off' });
    const rIn = h('input', { type: 'text', class: 'input fb-in', id: 'find-r', placeholder: '바꿀 말', value: find.rep, 'aria-label': '바꿀 말', autocomplete: 'off' });
    const cs = h('input', { type: 'checkbox', checked: find.cs });
    qIn.addEventListener('input', () => { find.q = qIn.value; find.idx = -1; findScan(false); findPaint(true); findMaskLabel(); });
    qIn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); findGo(e.shiftKey ? -1 : 1); }
      if (e.key === 'Escape') { e.preventDefault(); closeFind(); }
    });
    rIn.addEventListener('input', () => { find.rep = rIn.value; $('#find-all').textContent = find.rep ? '모두 바꾸기' : '모두 지우기'; });
    rIn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); findReplaceOne(); }
      if (e.key === 'Escape') { e.preventDefault(); closeFind(); }
    });
    cs.addEventListener('change', () => { find.cs = cs.checked; findScan(true); findPaint(true); });
    const ib = (ic, label, fn, cls = '') => h('button', { type: 'button', class: `icon-btn sm ${cls}`, title: label, 'aria-label': label, html: icon(ic), onclick: fn });
    findBar.append(
      h('div', { class: 'fb-row' }, h('span', { class: 'fb-ico', html: icon('search') }), qIn,
        h('span', { class: 'fb-count', id: 'find-count' }),
        ib('up', '이전 (Shift+Enter)', () => findGo(-1), 'fb-need'), ib('down', '다음 (Enter)', () => findGo(1), 'fb-need'),
        ib('close', '닫기 (Esc)', closeFind)),
      h('div', { class: 'fb-row' }, h('span', { class: 'fb-ico', html: icon('refresh') }), rIn,
        h('button', { type: 'button', class: 'btn btn-sm fb-need', onclick: findReplaceOne, title: '지금 표시된 한 곳만 (Enter)' }, '바꾸기'),
        h('button', { type: 'button', class: 'btn btn-sm btn-primary fb-need', id: 'find-all', onclick: () => findReplaceAll(find.rep) }, find.rep ? '모두 바꾸기' : '모두 지우기')),
      h('div', { class: 'fb-row' }, h('span', { class: 'fb-ico', html: icon('eyeoff') }),
        h('div', { class: 'fb-mask-kind' }, segEl([['모자이크', '모자이크'], ['흐림', '흐리게'], ['가림', '단색']], (state.mask && state.mask.kind) || '모자이크', (v) => { setPath('mask.kind', v); if ($('.mask-box')) buildFields(); })),
        h('button', { type: 'button', class: 'btn btn-sm fb-need', id: 'find-mask', onclick: findMaskToggle }, '모두 가리기')),
      h('label', { class: 'fb-opt' }, cs, h('span', {}, '영문 대소문자 구분')));
    findMaskLabel();
  }
  // 입력창에서 고른 글자가 있으면 그걸로 찾기
  const sel = src.value.slice(src.selectionStart, src.selectionEnd);
  const qIn = $('#find-q');
  if (sel && !sel.includes('\n') && sel.length < 60) { qIn.value = find.q = sel; find.idx = -1; }
  findMaskLabel();
  findScan(false);
  findPaint(true);
  qIn.focus(); qIn.select();
}
function findMaskLabel() {
  const b = $('#find-mask');
  if (!b) return;
  const on = !!find.q.trim() && ((state.mask && state.mask.words) || []).some((w) => w.toLowerCase() === find.q.trim().toLowerCase());
  b.textContent = on ? '가리기 풀기' : '모두 가리기';
  b.classList.toggle('btn-primary', !on);
}
function findMaskToggle() {
  const q = find.q.trim();
  if (!q) return;
  const hit = ((state.mask && state.mask.words) || []).find((w) => w.toLowerCase() === q.toLowerCase());
  if (hit) { removeMaskWord(hit); toast(`‘${q}’ 가리기를 풀었어요`); }
  else { addMaskWords(q); toast(`‘${q}’ ${find.list.length}곳을 가렸어요`, { label: '되돌리기', fn: undo }, 3600); }
  findMaskLabel();
  if ($('[data-fields="text"]')) buildFields();
}
function closeFind() {
  findBar.hidden = true;
  findBar.innerHTML = '';
  srcHl.hidden = true;
  src.focus();
}
src.addEventListener('input', () => { if (!findBar.hidden) findScan(true); });
// Esc: 찾기 창 안이나, 버튼이 비활성돼 포커스가 빠진 상태에서도 닫힘
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || findBar.hidden) return;
  const a = document.activeElement;
  if (!a || a === document.body || findBar.contains(a) || a === src) { e.preventDefault(); closeFind(); }
});
src.addEventListener('scroll', () => { if (!srcHl.hidden) srcHl.scrollTop = src.scrollTop; }, { passive: true });
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => { if (!srcHl.hidden) findPaint(); }).observe(src);
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && !e.altKey && /^[fFhH]$/.test(e.key) && (e.target === src || e.target.closest('#find-bar'))) {
    e.preventDefault();
    openFind();
  }
});

const TC_COLORS = ['#e8506a', '#f76707', '#e0a100', '#2f9e44', '#0c8599', '#1c7ed6', '#7048e8', '#c2255c', '#868e96', '#191f28'];
/** 고른 부분을 [[#색|…]]으로 감쌈. 이미 색이 있으면 색만 바꾸고, c가 null이면 색을 지움 */
function applyTextColor(c) {
  const s = src.selectionStart, e = src.selectionEnd, v = src.value;
  const sel = v.slice(s, e);
  // 고른 부분이 색 구간 그대로이거나, 커서가 색 구간 안에 있으면 그 구간을 바꿈
  const re = /\[\[(#[0-9a-fA-F]{3,8})\|([\s\S]+?)\]\]/g;
  let m, hit = null;
  while ((m = re.exec(v))) {
    const a = m.index, b = m.index + m[0].length;
    if (s >= a && e <= b && (sel === m[0] || sel === m[2] || s === e || (s >= a + m[1].length + 3 && e <= b - 2))) { hit = { a, b, col: m[1], inner: m[2] }; break; }
  }
  if (hit) {
    const out = c ? `[[${c}|${hit.inner}]]` : hit.inner;
    replaceRange(hit.a, hit.b, out);
    const st = c ? hit.a + c.length + 3 : hit.a;
    src.setSelectionRange(st, st + hit.inner.length);
    return;
  }
  if (!c) {
    // 고른 부분 안의 색 구간을 모두 지움
    if (sel && re.test(sel)) { const clean = sel.replace(/\[\[#[0-9a-fA-F]{3,8}\|([\s\S]+?)\]\]/g, '$1'); replaceRange(s, e, clean); src.setSelectionRange(s, s + clean.length); }
    return;
  }
  if (!sel) { toast('색을 칠할 글자를 먼저 골라 주세요'); src.focus(); return; }
  if (sel.includes('\n')) { toast('글자색은 한 줄 안에서만 칠할 수 있어요'); return; }
  replaceRange(s, e, `[[${c}|${sel}]]`);
  src.setSelectionRange(s + c.length + 3, s + c.length + 3 + sel.length);
}
/** 모자이크: 고른 부분을 [[%흐림|…]] · [[%가림|…]]으로 감쌈. 커서가 이미 가린 구간 안이면 종류만 바꾸거나(kind=null이면) 풀기 */
function applyMosaic(kind) {
  const s = src.selectionStart, e = src.selectionEnd, v = src.value;
  const sel = v.slice(s, e);
  const re = new RegExp(MZ_RE.source, 'g');
  let m, hit = null;
  while ((m = re.exec(v))) {
    const a = m.index, b = a + m[0].length;
    if (s >= a && e <= b) { hit = { a, b, inner: m[2] }; break; }
  }
  if (hit) {
    const out = kind ? `[[%${kind}|${hit.inner}]]` : hit.inner;
    replaceRange(hit.a, hit.b, out);
    const st = kind ? hit.a + kind.length + 4 : hit.a;
    src.setSelectionRange(st, st + hit.inner.length);
    return;
  }
  if (!kind) {
    if (sel && re.test(sel)) { const clean = sel.replace(new RegExp(MZ_RE.source, 'g'), '$2'); replaceRange(s, e, clean); src.setSelectionRange(s, s + clean.length); }
    else toast('가린 글자 안에 커서를 두거나 골라 주세요');
    return;
  }
  if (!sel) { toast('가릴 글자를 먼저 골라 주세요'); src.focus(); return; }
  if (sel.includes('\n')) { toast('한 줄 안에서만 가릴 수 있어요'); return; }
  replaceRange(s, e, `[[%${kind}|${sel}]]`);
  src.setSelectionRange(s + kind.length + 4, s + kind.length + 4 + sel.length);
}
function addMaskWords(text) {
  const words = String(text || '').split(/[,，\n]/).map((w) => w.trim()).filter(Boolean);
  if (!words.length) return false;
  commit();
  const list = [...((state.mask && state.mask.words) || [])];
  words.forEach((w) => { if (!list.some((x) => x.toLowerCase() === w.toLowerCase())) list.push(w.slice(0, 40)); });
  setPath('mask.words', list.slice(0, 60));
  commit();
  return true;
}
function removeMaskWord(w) {
  commit();
  setPath('mask.words', ((state.mask && state.mask.words) || []).filter((x) => x !== w));
  commit();
}
function openMosaicPop(anchor) {
  const opt = (kind, sub) => h('button', { type: 'button', class: 'mz-opt', onmousedown: (e) => e.preventDefault(), onclick: () => { closePop(); applyMosaic(kind); } },
    h('span', { class: 'mz-demo', html: `비밀 ${mzHtml(kind, '텍스트')}` }), h('small', {}, sub));
  openPop(h('div', {},
    h('div', { class: 'pop-title' }, '모자이크'),
    h('p', { class: 'pop-note', style: 'margin:0 2px 10px' }, '입력창에서 고른 글자를 가려요.'),
    h('div', { class: 'mz-pick' }, opt('모자이크', '모자이크'), opt('흐림', '흐리게'), opt('가림', '단색으로')),
    h('p', { class: 'pop-note', style: 'margin:10px 2px 0' }, '같은 단어를 한 번에 가리려면 찾기(', modName, '+F)에서 ‘모두 가리기’를 눌러요.'),
    h('div', { class: 'pop-foot' },
      h('button', { type: 'button', class: 'link-btn muted', onmousedown: (e) => e.preventDefault(), onclick: () => { closePop(); applyMosaic(null); } }, '가리기 풀기'),
      h('button', { type: 'button', class: 'btn btn-primary btn-sm', onclick: closePop }, '닫기'))), anchor);
}
/* ── 메모 ──
   · 단어 · 구 메모: 고른 글자를 [[@(위치)(~)메모|글자]]로 (위치 ^ 위 · _ 아래 · > 옆, ~ 밑줄)
   · 문장 메모: 덩어리 바로 아랫줄 '>> 메모' (>>^ 위 · >>_ 아래 · >>> 옆) */
function findAnno(s0, e0) {
  const v = src.value;
  const re = new RegExp(ANNO_RE.source, 'g');
  let m;
  while ((m = re.exec(v))) {
    const a = m.index, b = a + m[0].length;
    if (s0 >= a && e0 <= b) return { a, b, pos: MEMO_POS[m[1]] || null, ul: !!m[2], note: m[3], inner: m[4] };
  }
  return null;
}
function noteTarget() {
  const v = src.value;
  const lines = v.split('\n');
  // 커서가 있는 줄 (메모 줄 · 빈 줄에 있으면 그 위 덩어리)
  let idx = v.slice(0, src.selectionStart).split('\n').length - 1;
  while (idx > 0 && (/^>>/.test(lines[idx].trim()) || !lines[idx].trim())) idx--;
  // 말풍선 아랫줄 번역 ( ) 다음, 이미 있는 메모 줄을 찾음
  let end = idx;
  while (end + 1 < lines.length && /^\s*[(（].*[)）]\s*$/.test(lines[end + 1]) && lines[end + 1].trim()) end++;
  const noteIdx = [];
  let k = end + 1;
  while (k < lines.length && /^>>/.test(lines[k].trim())) { noteIdx.push(k); k++; }
  return { lines, idx, end, noteIdx };
}
const memoLabel = (t) => {
  const x = t.replace(/^!\[[^\]]*\]\((img|box):[^)]+\)$/, (m, k) => (k === 'img' ? '이미지' : 'HTML 상자'))
    .replace(/\[\[(?:#[0-9a-fA-F]{3,8}|%(?:흐림|가림)|@[^|\]\n]+)\|/g, '').replace(/\]\]/g, '').replace(/\*\*|__|~~|==/g, '');
  return `‘${x.slice(0, 16)}${x.length > 16 ? '…' : ''}’`;
};
function memoPosSeg(cur, onPick, withSide = true) {
  return segEl([['above', '위'], ['below', '아래'], ...(withSide ? [['side', '옆']] : [])], cur, onPick, true);
}
function openMemoPop(anchor) {
  const s0 = src.selectionStart, e0 = src.selectionEnd;
  const hit = findAnno(s0, e0);
  const sel = src.value.slice(s0, e0);
  if (hit || (sel.trim() && !sel.includes('\n') && !/^>>/.test(sel))) return openWordMemo(anchor, hit, s0, e0, sel);
  return openLineMemo(anchor);
}
function openWordMemo(anchor, hit, s0, e0, sel) {
  const N = state.typo.note;
  let ul = hit ? hit.ul : N.ul !== false;
  const inp = h('input', { type: 'text', class: 'input', value: hit ? hit.note : '', placeholder: '예) 여기서 웃음 터짐', maxlength: 60 });
  const ulSw = h('input', { type: 'checkbox', class: 'switch', role: 'switch', checked: ul, onchange: (e) => { ul = e.target.checked; } });
  const ms = memoDraft(hit ? `w:${hit.note}` : null);
  const apply = () => {
    const note = inp.value.replace(/[|\]\n]/g, ' ').trim();
    closePop();
    if (note) saveMemoStyle(hit ? `w:${hit.note}` : null, `w:${note}`, ms);
    const inner = hit ? hit.inner : sel;
    const mark = ul ? '~' : '';
    const out = note ? `[[@${mark}${note}|${inner}]]` : inner;
    // 다음에도 같은 설정으로
    state.typo.note.ul = ul;
    if (hit) replaceRange(hit.a, hit.b, out); else replaceRange(s0, e0, out);
  };
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); apply(); } });
  openPop(h('div', { class: 'memo-pop' },
    h('div', { class: 'pop-title' }, `${memoLabel(hit ? hit.inner : sel)}에 메모`),
    inp,
    h('label', { class: 'row memo-ul' }, labelEl('밑줄 긋기', '메모를 단 글자에 밑줄을 그어요'), ulSw),
    memoStyleControls(ms, !!hit),
    h('div', { class: 'pop-foot' },
      hit ? h('button', { type: 'button', class: 'link-btn danger', onclick: () => { inp.value = ''; apply(); } }, '메모 지우기') : h('span', { class: 'memo-tip' }, '글자를 안 고르면 문장 전체에 달려요'),
      h('button', { type: 'button', class: 'btn btn-primary btn-sm', onclick: apply }, hit ? '바꾸기' : '달기'))), anchor, null, { beside: anchor.closest && anchor.closest('#stage') ? anchor : null });
  inp.focus(); inp.select();
}
function openLineMemo(anchor) {
  const N = state.typo.note;
  const t = noteTarget();
  if (!t.lines[t.idx] || !t.lines[t.idx].trim()) { toast('메모를 달 문장 · 말풍선 · 이미지 줄에 커서를 두거나, 글자를 골라 주세요'); src.focus(); return; }
  const curLines = t.noteIdx.map((i) => t.lines[i].trim());
  const cur = curLines.map((l) => l.replace(/^>>[\^_>]?\s?/, '')).join('\n');
  const inp = h('textarea', { class: 'input area-input', rows: 3, placeholder: '예) 여기서 표정 진짜 웃겼음' }, cur);
  const ms = memoDraft(cur ? `b:${cur}` : null);
  const apply = () => {
    const txt = inp.value.split('\n').map((l) => l.trim()).filter(Boolean);
    closePop();
    if (txt.length) saveMemoStyle(cur ? `b:${cur}` : null, `b:${txt.join('\n')}`, ms);
    const lines = src.value.split('\n');
    const at = t.noteIdx.length ? t.noteIdx[0] : t.end + 1;
    lines.splice(at, t.noteIdx.length, ...txt.map((l) => `>> ${l}`));
    commit();
    src.value = lines.join('\n'); state.text = src.value;
    changed(); commit();
    toast(txt.length ? '메모를 달았어요' : '메모를 지웠어요', { label: '되돌리기', fn: undo });
  };
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); apply(); } });
  openPop(h('div', { class: 'memo-pop' },
    h('div', { class: 'pop-title' }, `${memoLabel(t.lines[t.idx].trim())}에 메모`),
    inp,
    h('p', { class: 'memo-tip', style: 'margin:8px 2px 0' }, '메모는 글을 가리지 않는 빈 곳에 알아서 붙어요.'),
    memoStyleControls(ms, !!cur),
    h('div', { class: 'pop-foot' },
      cur ? h('button', { type: 'button', class: 'link-btn danger', onclick: () => { inp.value = ''; apply(); } }, '메모 지우기') : h('span', { class: 'memo-tip' }, '단어에만 달려면 글자를 골라요 · Shift+Enter 줄바꿈'),
      h('button', { type: 'button', class: 'btn btn-primary btn-sm', onclick: apply }, cur ? '바꾸기' : '달기'))), anchor, null, { beside: anchor.closest && anchor.closest('#stage') ? anchor : null });
  inp.focus(); inp.select();
}
/* 메모 모양: 메모마다 따로 (색 · 글자 크기 · 이음선)
   - 새 메모는 직전에 단 메모의 모양으로 시작 (state.typo.note.last)
   - 이미 있는 메모를 고치면 그 메모만 바뀌고 미리보기에 바로 반영 */
const MEMO_COLORS = ['#222222', '#8b95a1', '#e8506a', '#f76707', '#2f9e44', '#1c7ed6', '#7048e8'];
function memoDraft(key) {
  const N = state.typo.note || {};
  const base = { color: N.color || '#222222', scale: N.scale || 82, mark: ['none', 'solid', 'dashed'].includes(N.mark) ? N.mark : 'none', halo: 'auto', haloColor: '' };
  const old = key && (state.memoStyle || {})[key];
  const x = { ...base, ...(old || (key ? {} : N.last || {})) };
  x._live = key && old ? key : null; // 이미 따로 정한 메모면 고치는 즉시 반영
  x._key = key;
  return x;
}
function saveMemoStyle(oldKey, newKey, ms) {
  const { _live, _key, ...st } = ms;
  state.memoStyle = { ...(state.memoStyle || {}) };
  if (oldKey && oldKey !== newKey) delete state.memoStyle[oldKey];
  state.memoStyle[newKey] = st;
  state.typo.note.last = { ...st }; // 다음 새 메모는 이 모양으로 시작
}
function memoStyleControls(ms, editing) {
  // 고치는 메모는 바로 미리보기에 반영
  const live = () => {
    if (!editing || !ms._key) return;
    const { _live, _key, ...st } = ms;
    state.memoStyle = { ...(state.memoStyle || {}), [ms._key]: st };
    changed();
  };
  const wrap = h('div', { class: 'memo-style' });
  const out = h('output', {}, `${ms.scale}%`);
  const sl = h('input', { type: 'range', class: 'slider', min: 50, max: 130, step: 1, value: ms.scale, 'aria-label': '메모 글자 크기' });
  const pct = (v) => `${((v - 50) / 80) * 100}%`;
  sl.style.setProperty('--p', pct(sl.value));
  sl.addEventListener('input', () => { out.textContent = `${sl.value}%`; sl.style.setProperty('--p', pct(sl.value)); ms.scale = +sl.value; live(); });
  const dots = h('div', { class: 'shadow-colors' });
  const paint = () => $$('.sc-dot', dots).forEach((b) => b.classList.toggle('on', b.dataset.c === ms.color));
  MEMO_COLORS.forEach((c) => {
    const b = h('button', { type: 'button', class: 'sc-dot', 'data-c': c, 'aria-label': c, title: c, onmousedown: (e) => e.preventDefault() });
    b.style.background = c;
    b.addEventListener('click', () => { ms.color = c; paint(); live(); });
    dots.append(b);
  });
  const nat = h('input', { type: 'color', class: 'sc-pick', value: /^#[0-9a-f]{6}$/i.test(ms.color || '') ? ms.color : '#222222', 'aria-label': '메모 색 직접 고르기', title: '직접 고르기' });
  nat.addEventListener('input', () => { ms.color = nat.value; paint(); live(); });
  dots.append(nat);
  paint();
  // 둘레 획 색: 비우면 카드 바탕색
  const hPick = h('input', { type: 'color', class: 'sc-pick', value: /^#[0-9a-f]{6}$/i.test(ms.haloColor || '') ? ms.haloColor : '#ffffff', 'aria-label': '둘레 획 색', title: '둘레 획 색' });
  const hAuto = h('button', { type: 'button', class: 'chip' }, '바탕색');
  const hPaint = () => { hAuto.classList.toggle('on', !ms.haloColor); hPick.classList.toggle('on', !!ms.haloColor); };
  hAuto.addEventListener('click', () => { ms.haloColor = ''; hPaint(); live(); });
  hPick.addEventListener('input', () => { ms.haloColor = hPick.value; hPaint(); live(); });
  hPaint();
  const haloRow = h('div', { class: 'memo-halo-row' }, hAuto, hPick);
  haloRow.hidden = ms.halo === 'off';
  wrap.append(
    h('div', { class: 'pop-label row-top' }, '메모 글자 크기', out), sl,
    h('div', { class: 'pop-label' }, '메모 색'), dots, myPaletteRow(() => ms.color, (c) => { ms.color = c; if (/^#[0-9a-f]{6}$/i.test(c)) nat.value = c; paint(); live(); }),
    h('div', { class: 'pop-label' }, '이음선'),
    segEl([['none', '선 없음'], ['solid', '실선'], ['dashed', '점선']], ms.mark, (v) => { ms.mark = v; live(); }, true),
    h('div', { class: 'pop-label' }, '글자 둘레 획'),
    segEl([['auto', '자동'], ['on', '항상'], ['off', '없음']], ms.halo || 'auto', (v) => { ms.halo = v; haloRow.hidden = v === 'off'; live(); }, true),
    haloRow,
    h('p', { class: 'memo-tip', style: 'margin:6px 2px 0' }, editing
      ? '이 메모에만 적용돼요. 다른 메모는 그대로예요.'
      : '이 메모에만 적용되고, 다음에 다는 메모도 이 모양으로 시작해요.'));
  return h('details', { class: 'memo-style-box', open: true }, h('summary', {}, '이 메모의 모양'), wrap);
}

/* 입력창에서 글자를 고르면 그 근처에 작은 '메모' 버튼 */
const selBar = h('div', { class: 'sel-bar', hidden: true, role: 'toolbar', 'aria-label': '고른 글자' });
selBar.append(h('button', { type: 'button', onmousedown: (e) => e.preventDefault(), onclick: () => { selBar.hidden = true; openMemoPop(selBar); }, html: icon('pen') + '<span>메모</span>' }));
document.body.append(selBar);
function showSelBar(x, y, touch) {
  const s0 = src.selectionStart, e0 = src.selectionEnd;
  const sel = src.value.slice(s0, e0);
  if (isMobile() || !sel.trim() || sel.includes('\n')) { selBar.hidden = true; return; }
  selBar.hidden = false;
  const bw = selBar.offsetWidth, bh = selBar.offsetHeight;
  const top = touch ? y + 26 : y - bh - 12; // 휴대폰은 기본 복사 메뉴와 겹치지 않게 아래로
  selBar.style.left = `${Math.max(8, Math.min(x - bw / 2, innerWidth - bw - 8))}px`;
  selBar.style.top = `${Math.max(8, Math.min(top, innerHeight - bh - 8))}px`;
}
src.addEventListener('mouseup', (e) => setTimeout(() => showSelBar(e.clientX, e.clientY, false), 0));
src.addEventListener('touchend', (e) => { const t = e.changedTouches[0]; setTimeout(() => showSelBar(t.clientX, t.clientY, true), 250); });
src.addEventListener('input', () => { selBar.hidden = true; });
src.addEventListener('scroll', () => { selBar.hidden = true; }, { passive: true });
document.addEventListener('selectionchange', () => { if (!selBar.hidden && document.activeElement === src && src.selectionStart === src.selectionEnd) selBar.hidden = true; });
document.addEventListener('pointerdown', (e) => { if (!selBar.hidden && !selBar.contains(e.target) && e.target !== src) selBar.hidden = true; });

/* 미리보기에서 메모를 누르면 입력창의 그 자리를 찾아 바로 고치기 */
function editMemoFromPreview(el) {
  const v = src.value;
  if (el.dataset.src) {
    // 미리보기에 담긴 원문은 &, <, > 가 바뀌어 있으니 되돌려서 찾음
    const raw = (el.dataset.src || '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    let i = v.indexOf(raw);
    if (i < 0) { const note = el.textContent.trim(); i = note ? v.indexOf(`~${note}|`) : -1; if (i < 0 && note) i = v.indexOf(`${note}|`); if (i >= 0) i = v.lastIndexOf('[[@', i); }
    if (i < 0) { toast('입력창에서 이 메모를 찾지 못했어요'); return; }
    src.setSelectionRange(i + 2, i + 2);
  } else {
    const first = el.dataset.note || '';
    const lines = v.split('\n');
    let pos = 0, found = -1;
    for (let k = 0; k < lines.length; k++) {
      if (/^>>/.test(lines[k].trim()) && lines[k].trim().replace(/^>>[\^_>]?\s?/, '') === first) { found = pos; break; }
      pos += lines[k].length + 1;
    }
    if (found < 0) return;
    src.setSelectionRange(found, found);
  }
  openMemoPop(el);
}

/* 미리보기에서 메모를 누르면: 끌어서 옮기기 · 오른쪽 손잡이로 폭 조절 · 작은 바(고치기 · 원래대로 · 완료) */
let selMemoKey = null;
const memoBar = h('div', { class: 'sel-bar memo-bar', hidden: true, role: 'toolbar', 'aria-label': '메모' });
const selMemoEl = () => (selMemoKey ? $$('#stage .memo-note').find((n) => n.dataset.key === selMemoKey) : null);
memoBar.append(
  h('button', { type: 'button', onclick: () => { const n = selMemoEl(); deselectMemo(); if (n) editMemoFromPreview(n); }, html: icon('pen') + '<span>고치기</span>' }),
  h('button', { type: 'button', onclick: () => {
    const k = selMemoKey;
    if (!k || !state.memoPos || !state.memoPos[k]) { toast('이미 원래 자리예요'); return; }
    commit(); delete state.memoPos[k]; changed(); commit();
  } }, '원래대로'),
  h('button', { type: 'button', class: 'mb-done', onclick: () => deselectMemo() }, '완료'));
document.body.append(memoBar);
function paintMemoSel() {
  $$('#stage .memo-note').forEach((n) => {
    const on = !!selMemoKey && n.dataset.key === selMemoKey;
    n.classList.toggle('memo-sel', on);
    if (on && !n.querySelector('.memo-frame')) n.append(h('span', { class: 'stk-ui memo-frame' }), h('span', { class: 'stk-ui memo-rs', title: '끌어서 폭 조절' }));
    if (!on) n.querySelectorAll('.stk-ui').forEach((x) => x.remove());
  });
  placeMemoBar();
}
function placeMemoBar() {
  const n = selMemoEl();
  if (!n) { memoBar.hidden = true; return; }
  memoBar.hidden = false;
  const r = n.getBoundingClientRect();
  const bw = memoBar.offsetWidth, bh = memoBar.offsetHeight;
  let top = r.bottom + 10;
  if (top + bh > innerHeight - 8) top = r.top - bh - 10;
  memoBar.style.left = `${Math.max(8, Math.min(r.left + r.width / 2 - bw / 2, innerWidth - bw - 8))}px`;
  memoBar.style.top = `${Math.max(8, top)}px`;
}
function deselectMemo() { if (!selMemoKey) return; selMemoKey = null; paintMemoSel(); }
addEventListener('scroll', () => { if (selMemoKey) placeMemoBar(); }, { passive: true, capture: true });
addEventListener('resize', () => { if (selMemoKey) placeMemoBar(); });
document.addEventListener('pointerdown', (e) => {
  if (selMemoKey && !e.target.closest('.memo-note') && !memoBar.contains(e.target) && !e.target.closest('.pop')) deselectMemo();
});
(function memoMove() {
  const stage = $('#stage');
  let d = null;
  stage.addEventListener('pointerdown', (e) => {
    const n = e.target.closest('.memo-note');
    if (!n || !n.dataset.key) return;
    e.preventDefault(); e.stopPropagation();
    closePop();
    d = { n, rs: !!e.target.closest('.memo-rs'), x0: e.clientX, y0: e.clientY, l0: parseFloat(n.style.left) || 0, t0: parseFloat(n.style.top) || 0, w0: n.offsetWidth, moved: false };
    n.setPointerCapture(e.pointerId);
  }, true);
  stage.addEventListener('pointermove', (e) => {
    if (!d) return;
    const dx = (e.clientX - d.x0) / currentScale, dy = (e.clientY - d.y0) / currentScale;
    if (!d.moved && Math.abs(dx) + Math.abs(dy) < 3) return;
    if (!d.moved) { d.moved = true; selMemoKey = d.n.dataset.key; paintMemoSel(); memoBar.hidden = true; }
    if (d.rs) { d.n.classList.add('memo-sized'); d.n.style.width = `${Math.max(20, d.w0 + dx)}px`; }
    else { d.n.style.left = `${d.l0 + dx}px`; d.n.style.top = `${d.t0 + dy}px`; d.n.classList.add('memo-over'); }
  });
  const end = () => {
    if (!d) return;
    const x = d; d = null;
    const key = x.n.dataset.key;
    if (!x.moved) { selMemoKey = key; paintMemoSel(); return; }
    commit();
    const pos = { ...((state.memoPos || {})[key] || {}) };
    if (x.rs) pos.w = Math.round(x.n.offsetWidth);
    else { pos.dx = +(parseFloat(x.n.style.left) - +x.n.dataset.ax).toFixed(1); pos.dy = +(parseFloat(x.n.style.top) - +x.n.dataset.ay).toFixed(1); }
    state.memoPos = { ...(state.memoPos || {}), [key]: pos };
    selMemoKey = key;
    changed(); commit();
  };
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', end);
  stage.addEventListener('dblclick', (e) => { const n = e.target.closest('.memo-note'); if (n) { deselectMemo(); editMemoFromPreview(n); } });
})();

function openTextColorPop(anchor) {
  const grid = h('div', { class: 'palette hl' });
  const mark = () => $$('button', grid).forEach((b) => b.classList.toggle('on', b.dataset.c === state.typo.tc));
  const pick = (c, applyNow = true) => {
    state.typo.tc = c; save(); mark();
    const sw = $('#fmt-bar .tc-bar'); if (sw) sw.style.background = c;
    if (applyNow) applyTextColor(c);
  };
  TC_COLORS.forEach((c) => {
    const b = h('button', { type: 'button', 'data-c': c, 'aria-label': c, onmousedown: (e) => e.preventDefault() });
    b.style.background = c;
    b.addEventListener('click', () => pick(c));
    grid.append(b);
  });
  mark();
  const native = h('input', { type: 'color', value: /^#[0-9a-f]{6}$/i.test(state.typo.tc || '') ? state.typo.tc : '#e8506a', 'aria-label': '직접 고르기' });
  native.addEventListener('change', () => pick(native.value));
  openPop(h('div', {},
    h('div', { class: 'pop-title' }, '글자색'),
    h('p', { class: 'pop-note', style: 'margin:0 2px 10px' }, '입력창에서 고른 글자에 색을 칠해요. 꾸미기 › 서체의 기본 글자 색과 따로 쓸 수 있어요.'),
    h('div', { class: 'hl-row' }, grid, h('label', { class: 'native-color sm', title: '직접 고르기' }, native)),
    myPaletteRow(() => native.value, (c) => pick(c)),
    h('div', { class: 'pop-foot' },
      h('button', { type: 'button', class: 'link-btn muted', onmousedown: (e) => e.preventDefault(), onclick: () => applyTextColor(null) }, '색 지우기'),
      h('button', { type: 'button', class: 'btn btn-primary btn-sm', onclick: closePop }, '완료'))), anchor);
}

function openHighlightPop(anchor) {
  const grid = h('div', { class: 'palette hl' });
  const mark = () => $$('button', grid).forEach((b) => b.classList.toggle('on', b.dataset.c === state.typo.hl));
  const pick = (c) => {
    state.typo.hl = c;
    changed();
    mark();
    $('#fmt-bar .hl-sw').style.background = c;
  };
  HL_COLORS.forEach((c) => {
    const b = h('button', { type: 'button', 'data-c': c, 'aria-label': c });
    b.style.background = c;
    b.addEventListener('click', () => pick(c));
    grid.append(b);
  });
  mark();
  const native = h('input', { type: 'color', value: /^#[0-9a-f]{6}$/i.test(state.typo.hl) ? state.typo.hl : '#ffe58a', 'aria-label': '직접 고르기' });
  native.addEventListener('input', () => pick(native.value));
  const sample = h('p', { class: 'hl-sample' }, '이렇게 ', h('mark', {}, '칠해져요'));
  const paintSample = () => {
    const stop = { full: '0%', under: '55%', thin: '78%' }[state.typo.hlStyle] || '55%';
    sample.querySelector('mark').style.background = `linear-gradient(transparent ${stop}, ${state.typo.hl} ${stop})`;
  };
  paintSample();
  const origPick = pick;
  openPop(h('div', {},
    h('div', { class: 'pop-title' }, '형광펜'),
    sample,
    h('div', { class: 'pop-label' }, '색'),
    h('div', { class: 'hl-row' }, grid, h('label', { class: 'native-color sm', title: '직접 고르기' }, native)),
    myPaletteRow(() => state.typo.hl, (c) => { pick(c); paintSample(); }),
    h('div', { class: 'pop-label' }, '모양'),
    segEl([['under', '밑줄형'], ['thin', '얇게'], ['full', '전체']], state.typo.hlStyle, (v) => { state.typo.hlStyle = v; changed(); paintSample(); }, true),
    h('p', { class: 'pop-note' }, '선택한 글자를 칠하려면 형광펜 버튼을 누르세요. 색은 모든 형광펜에 함께 적용돼요.')), anchor, () => buildFields());
  grid.addEventListener('click', paintSample);
  native.addEventListener('input', paintSample);
  void origPick;
}

src.addEventListener('keydown', (e) => {
  if (!(e.metaKey || e.ctrlKey) || e.altKey) return;
  const k = e.key.toLowerCase();
  const t = FORMAT_TOOLS.find((x) => x.key === k && !!x.shift === e.shiftKey);
  if (t) { e.preventDefault(); toggleWrap(t.mk); return; }
  if (k === 'h' && e.shiftKey) { e.preventDefault(); toggleWrap('=='); }
});

function buildQuickInsert() {
  const box = $('#quick-insert');
  box.innerHTML = '';
  state.chars.forEach((c) => {
    if (!c.name) return;
    const av = h('span', { class: 'qi-av' });
    if (c.avatar) av.style.backgroundImage = `url("${c.avatar}")`;
    else { av.textContent = [...c.name][0]; av.style.background = avatarColor(c, c.name); }
    box.append(h('button', { type: 'button', class: 'qi', title: `${c.name}의 대사 넣기`, onmousedown: (e) => e.preventDefault(), onclick: () => insertSnippet(`${c.name}: "`, '"') }, av, c.name));
  });
  box.hidden = !box.childElementCount;
}

/* 내 양식: 디자인 · 대사 인식 설정을 저장/불러오기 (글은 제외) */
const STYLE_KEYS = ['typo', 'head', 'bubble', 'canvas', 'parse', 'skin', 'bgHtml', 'bgRef', 'scene', 'hompy', 'diary', 'accord'];
let myStyles = [];

function styleSnapshot(name, withChars) {
  const data = {};
  for (const k of STYLE_KEYS) data[k] = copyState(state[k]);
  if (withChars) { data.chars = copyState(state.chars); data.charFolders = copyState(state.charFolders || []); }
  return { type: 'ninining-style', version: 1, name, createdAt: Date.now(), data };
}
function applyStyle(st) {
  const data = st.data || st; // 전체 설정 파일도 받기
  for (const k of STYLE_KEYS) {
    if (!(k in data)) continue;
    state[k] = k === 'skin' || k === 'bgHtml' || k === 'bgRef' ? data[k] || '' : deepMerge(copyState(DEFAULTS[k] || {}), data[k]);
  }
  if (data.typo && 'paraMode' in data.typo) migrate(state, null); // 예전 양식의 문단 구분 옮기기
  if (Array.isArray(data.chars)) state.chars = copyState(data.chars);
  if (Array.isArray(data.charFolders)) state.charFolders = copyState(data.charFolders);
  commit(); rebuildAll(); save();
  toast(`‘${st.name || '프리셋'}’을(를) 적용했어요`, { label: '되돌리기', fn: undo });
}
async function persistStyles() {
  if (window.extCharsSoon) window.extCharsSoon();
  try { await idb.set('styles', myStyles); } catch (e) { toast('브라우저에 저장하지 못했어요 · 파일로 보관해 주세요'); }
}
async function downloadStyle(st) {
  const json = JSON.stringify(st, null, 2);
  const name = `${(st.name || '프리셋').replace(/[\\/:*?"<>|]+/g, '_')}.ninining.json`;
  if (typeof window.showSaveFilePicker === 'function' && !isMobile()) {
    try {
      const fh = await window.showSaveFilePicker({ suggestedName: name, startIn: dirHandle || 'documents', types: [{ description: '니니닝 프리셋', accept: { 'application/json': ['.json'] } }] });
      const w = await fh.createWritable(); await w.write(json); await w.close();
      toast('프리셋 파일을 저장했어요');
      return;
    } catch (e) { if (e && e.name === 'AbortError') return; }
  }
  const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
  download(url, name);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
function styleSwatch(st) {
  const c = (st.data && st.data.canvas) || {};
  const t = (st.data && st.data.typo) || {};
  const sw = h('span', { class: 'style-sw' }, '가');
  sw.style.background = c.bgType === 'gradient' ? `linear-gradient(${c.gradAngle || 160}deg, ${c.bg}, ${c.bg2})` : (c.bg || '#fff');
  sw.style.color = t.color || '#222';
  sw.style.fontFamily = fontStack(t.font || 'serif', t.fontCustom);
  return sw;
}
function buildMyStyles() {
  const list = $('#style-list');
  list.innerHTML = '';
  if (!myStyles.length) {
    list.append(h('div', { class: 'row empty' }, h('div', { class: 'row-label' }, '저장한 프리셋이 없어요', h('small', {}, '지금 화면의 서체 · 말풍선 · 배경 · 지문 형식을 이름 붙여 보관해 보세요'))));
    return;
  }
  myStyles.forEach((st, i) => {
    const d = new Date(st.createdAt || Date.now());
    const sub = `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()}${st.data && st.data.chars ? ` · 캐릭터 ${st.data.chars.length}명` : ''}`;
    list.append(h('div', { class: 'row style-row' },
      h('button', { type: 'button', class: 'style-main', onclick: () => applyStyle(st), title: '이 프리셋 적용' },
        styleSwatch(st), h('span', { class: 'row-label' }, st.name, h('small', {}, sub))),
      h('div', { class: 'style-tools' },
        h('button', { type: 'button', class: 'icon-btn sm', title: '파일로 내려받기', 'aria-label': '파일로 내려받기', html: icon('download'), onclick: () => downloadStyle(st) }),
        h('button', { type: 'button', class: 'icon-btn sm', title: '현재 설정으로 덮어쓰기', 'aria-label': '덮어쓰기', html: icon('refresh'), onclick: () => {
          if (!confirm(`‘${st.name}’을(를) 지금 설정으로 덮어쓸까요?`)) return;
          myStyles[i] = styleSnapshot(st.name, true); persistStyles(); buildMyStyles(); toast('프리셋을 업데이트했어요');
        } }),
        h('button', { type: 'button', class: 'icon-btn sm danger', title: '삭제', 'aria-label': '삭제', html: icon('trash'), onclick: () => {
          const removed = myStyles.splice(i, 1)[0]; persistStyles(); buildMyStyles();
          toast(`‘${removed.name}’을(를) 지웠어요`, { label: '되돌리기', fn: () => { myStyles.splice(i, 0, removed); persistStyles(); buildMyStyles(); } });
        } }))));
  });
}
function currentStyleName() {
  const v = $('#style-name').value.trim();
  return v || `내 프리셋 ${myStyles.length + 1}`;
}
$('#btn-style-save').addEventListener('click', () => {
  const st = styleSnapshot(currentStyleName(), true);
  myStyles.unshift(st);
  persistStyles(); buildMyStyles();
  $('#style-name').value = '';
  toast(`‘${st.name}’ 프리셋을 저장했어요`);
});
$('#style-name').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('#btn-style-save').click(); });
$('#btn-style-file').addEventListener('click', () => downloadStyle(styleSnapshot(currentStyleName(), true)));
$('#file-style').addEventListener('change', async (e) => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f) return;
  try {
    const obj = JSON.parse(await f.text());
    const st = obj.type === 'ninining-style' ? obj : { type: 'ninining-style', version: 1, name: f.name.replace(/(\.ninining)?\.json$/i, ''), createdAt: Date.now(), data: obj };
    if (!st.data || typeof st.data !== 'object') throw new Error('bad');
    myStyles.unshift(st);
    persistStyles(); buildMyStyles();
    applyStyle(st);
  } catch (err) { toast('프리셋 파일을 읽지 못했어요'); }
});

/* 템플릿 */
const TEMPLATE_GROUPS = [
  ['기본', ['paper', 'night', 'book', 'quote', 'pastel', 'vintage']],
  ['메신저', ['imessage', 'messenger', 'line', 'igdm']],
  ['스페셜', ['chungking', 'mafia', 'agent', 'film', 'terminal', 'rpg', 'wedding', 'pager']],
];
function buildTemplates() {
  const root = $('#template-grid');
  root.innerHTML = '';
  root.classList.add('tpl-groups');
  const byId = Object.fromEntries(TEMPLATES.map((t) => [t.id, t]));
  const listed = new Set(TEMPLATE_GROUPS.flatMap(([, ids]) => ids));
  const groups = TEMPLATE_GROUPS.map(([name, ids]) => [name, ids.map((id) => byId[id]).filter(Boolean)]);
  const rest = TEMPLATES.filter((t) => !t.hidden && !listed.has(t.id));
  if (rest.length) groups.push(['기타', rest]);
  let grid;
  const items = [];
  groups.forEach(([name, list]) => {
    root.append(h('div', { class: 'tpl-group-title' }, name, h('small', {}, `${list.length}`)));
    grid = h('div', { class: 'template-grid' });
    root.append(grid);
    list.forEach((t) => items.push([grid, t]));
  });
  items.forEach(([grid, t]) => {
    const pv = h('div', { class: 'tpl-pv' });
    const p = t.pv;
    pv.style.background = p.bg;
    if (/gradient/.test(p.b2 || '')) p.b2bg = p.b2;
    if (p.lines) pv.style.backgroundImage = 'repeating-linear-gradient(transparent 0 13px, rgba(120,150,190,.25) 13px 14px)';
    if (p.frame) pv.style.boxShadow = 'inset 0 0 0 6px ' + p.bg + ', inset 0 0 0 7px rgba(80,55,30,.35)';
    const line = (w, center) => { const l = h('i', { class: 'l' }); l.style.cssText = `display:block;width:${w}%;background:${p.fg};${center ? 'align-self:center' : ''}`; return l; };
    if (p.q) { const q = h('div', { class: 'q' }, '“'); q.style.color = p.q; q.style.alignSelf = 'center'; pv.append(q); }
    if (p.book) {
      const tl = line(40, true); tl.style.opacity = '.8'; pv.style.justifyContent = 'flex-start'; pv.style.paddingTop = '22px';
      pv.append(tl, h('i', { style: 'display:block;height:6px' }));
      for (let k = 0; k < 7; k++) { const l = line(k % 3 === 2 ? 62 : 100); l.style.height = '4px'; if (k % 3 === 0) l.style.marginLeft = '8%'; l.style.width = k % 3 === 0 ? '92%' : l.style.width; pv.append(l); }
    } else if (p.film || p.center) {
      pv.append(line(78, true), line(64, true), line(70, true));
      if (p.subtitle) { const sub = line(56, true); sub.style.background = p.subtitle; sub.style.opacity = '.95'; pv.append(sub); }
    } else {
      pv.append(line(80), line(56));
      const b1 = h('i', { class: 'b' }); b1.style.cssText = `display:block;background:${p.b1};${p.outline ? `border:1px solid ${p.outline}` : ''}`;
      const b2 = h('i', { class: 'b r' }); b2.style.cssText = `display:block;background:${p.b2};${p.outline ? `border:1px solid ${p.outline}` : ''}`;
      pv.append(b1, b2, line(68));
    }
    grid.append(h('button', { type: 'button', class: 'tpl', onclick: () => applyTemplate(t) }, pv,
      h('div', { class: 'tpl-name' }, t.name, h('small', {}, t.sub))));
  });
}

/* 템플릿은 색 · 배경 · 말풍선 모양 · 스킨만 바꾸고, 화면 비율 · 크기와 서체 · 글자 간격은 지금 설정을 유지 */
const TEMPLATE_KEEP = {
  typo: ['font', 'fontCustom', 'size', 'lh', 'ls', 'weight', 'align', 'gap', 'indentOn', 'indent', 'indentWhere', 'hlStyle'],
  head: ['font', 'fontCustom', 'size', 'weight', 'align', 'creditFont', 'creditFontCustom', 'creditSize', 'creditWeight', 'creatorFont', 'creatorFontCustom', 'creatorSize', 'creatorWeight', 'creditAlign', 'creditLayout'],
  bubble: ['font', 'fontCustom', 'size', 'lh', 'ls', 'weight', 'avatar', 'avatarSize', 'avatarShape', 'showName', 'nameSize', 'maxw'],
  canvas: ['ratio', 'width', 'pad', 'fit', 'valign', 'paginate', 'pageNum', 'scale', 'bgImage', 'overlay', 'overlayColor'],
};
function applyTemplate(t) {
  const prev = copyState({ typo: state.typo, head: state.head, bubble: state.bubble, canvas: state.canvas });
  state.parse.strip = t.parse && 'strip' in t.parse ? t.parse.strip : true;
  for (const k of ['typo', 'head', 'bubble', 'canvas']) {
    const base = copyState(BASE_DESIGN[k]);
    state[k] = deepMerge(base, (t.set && t.set[k]) || {});
    for (const f of TEMPLATE_KEEP[k]) if (f in prev[k] && !(t.own && t.own[k] && t.own[k].includes(f))) state[k][f] = prev[k][f];
  }
  const th = (t.set && t.set.head) || {};
  if (th.creditColor && !th.creatorColor) state.head.creatorColor = th.creditColor;
  state.skin = t.skin || '';
  state.chars.forEach((c, i) => {
    // 위치: 사용자가 정한 좌/우(homeSide)를 지킴. 가운데 정렬 같은 레이아웃 템플릿만 잠시 바꾸고, 다른 템플릿에서 원래대로
    if (!c.homeSide) c.homeSide = c.side || 'left';
    c.side = t.charSide || c.homeSide;
    // 색: 위치에 맞춰 (왼쪽 → 첫 번째 색, 오른쪽 → 두 번째 색). 레이아웃 템플릿은 캐릭터 구분용으로 순서대로
    if (t.chars) {
      const pick = t.charSide ? i % t.chars.length : (c.side === 'right' && t.chars.length > 1 ? 1 : 0);
      const [bg, color, border] = t.chars[pick];
      Object.assign(c, { custom: true, bg, color, border });
    } else c.custom = false;
    c.shape = '';
  });
  state.overrides = Object.fromEntries(Object.entries(state.overrides).map(([k, v]) => {
    const { shape, ...rest } = v;
    return [k, rest];
  }).filter(([, v]) => Object.keys(v).length));
  commit();
  rebuildAll();
  save();
  toast(`‘${t.name}’ 템플릿을 적용했어요`, { label: '되돌리기', fn: undo });
}

/* 캐릭터 */
const namelessOptions = () => [['none', '지정 안 함'], ['alt', '번갈아 가며'], ...state.chars.map((c) => [c.id, c.name || '(이름 없음)'])];
// 글 탭과 인물 탭의 '이름 없는 대사의 화자'를 같은 값으로 맞춤
function syncNameless() {
  $$('select[data-nameless], [data-fields="text"] select[aria-label="이름 없는 대사의 화자"]').forEach((sel) => {
    if (sel.value !== state.parse.nameless) sel.value = state.parse.nameless;
  });
}

/* ── 캐릭터 폴더 ── */
const folderList = () => (state.charFolders = state.charFolders || []);
const charFolderIds = (ch) => (ch.folders = (ch.folders || []).filter((id) => folderList().some((f) => f.id === id)));
let charFolderView = (uiState && uiState.charFolder) || ''; // 인물 탭에서 지금 보는 폴더 ('' = 전체)
function setFolderView(id) { charFolderView = id; uiState.charFolder = id; saveUi(); buildChars(); }
function newFolder(name) {
  const f = { id: 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), name: name.trim() || '새 폴더' };
  folderList().push(f);
  return f;
}
/** 폴더 이름 입력 창 (만들기 · 이름 바꾸기) */
function openFolderNamePop(anchor, cur, onOk, title) {
  const inp = h('input', { type: 'text', class: 'input', value: cur || '', placeholder: '예) 주인공들, 1부, 단역', maxlength: 20 });
  const ok = () => { const v = inp.value.trim(); if (!v) { inp.focus(); return; } closePop(); onOk(v); };
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); ok(); } });
  openPop(h('div', {}, h('div', { class: 'pop-title' }, title || '새 폴더'), inp,
    h('div', { class: 'pop-foot' }, h('span'), h('button', { type: 'button', class: 'btn btn-primary btn-sm', onclick: ok }, cur ? '바꾸기' : '만들기'))), anchor);
  inp.focus(); inp.select();
}
function openFolderMenu(anchor, f) {
  const n = state.chars.filter((c) => (c.folders || []).includes(f.id)).length;
  openPop(h('div', {}, h('div', { class: 'pop-title' }, `‘${f.name}’ 폴더 · ${n}명`),
    h('button', { type: 'button', class: 'btn btn-block', onclick: () => openFolderNamePop(anchor, f.name, (v) => { commit(); f.name = v; changed(); commit(); buildChars(); }, '폴더 이름 바꾸기') }, '이름 바꾸기'),
    h('p', { class: 'pop-note' }, '폴더를 지워도 안의 캐릭터는 그대로 남아요.'),
    h('div', { class: 'pop-foot' },
      h('button', { type: 'button', class: 'link-btn danger', onclick: () => {
        closePop(); commit();
        state.charFolders = folderList().filter((x) => x.id !== f.id);
        state.chars.forEach((c) => { if (c.folders) c.folders = c.folders.filter((id) => id !== f.id); });
        if (charFolderView === f.id) charFolderView = '';
        changed(); commit(); buildChars();
        toast(`‘${f.name}’ 폴더를 지웠어요`, { label: '되돌리기', fn: undo });
      } }, '폴더 지우기'),
      h('button', { type: 'button', class: 'btn btn-primary btn-sm', onclick: closePop }, '닫기'))), anchor);
}
/** 인물 탭 위 폴더 줄: 전체 · 폴더들 · + 새 폴더 (지금 보는 폴더를 다시 누르면 이름 바꾸기 · 지우기) */
function folderBar() {
  const fs = folderList();
  if (charFolderView && !fs.some((f) => f.id === charFolderView)) charFolderView = '';
  const row = h('div', { class: 'chip-row folder-chips' });
  row.append(h('button', { type: 'button', class: 'chip' + (charFolderView ? '' : ' on'), onclick: () => setFolderView('') }, `전체 ${state.chars.length}`));
  fs.forEach((f) => {
    const n = state.chars.filter((c) => (c.folders || []).includes(f.id)).length;
    const on = charFolderView === f.id;
    const b = h('button', { type: 'button', class: 'chip folder-chip' + (on ? ' on' : ''), title: on ? '한 번 더 누르면 이름 바꾸기 · 지우기' : '' },
      h('span', { html: icon('folder') }), `${f.name} ${n}`, on ? h('span', { class: 'fc-more', html: icon('more') }) : null);
    b.addEventListener('click', () => (on ? openFolderMenu(b, f) : setFolderView(f.id)));
    row.append(b);
  });
  const add = h('button', { type: 'button', class: 'chip chip-add' }, '+ 새 폴더');
  add.addEventListener('click', () => openFolderNamePop(add, '', (v) => { commit(); const f = newFolder(v); changed(); commit(); setFolderView(f.id); }));
  row.append(add);
  return h('div', { class: 'section folder-card' }, h('div', { class: 'row stack' }, labelEl('폴더', fs.length ? '폴더를 누르면 그 폴더의 캐릭터만 보여요' : '캐릭터를 폴더로 나눠 볼 수 있어요'), row));
}
/** 캐릭터 카드 안 '폴더' 줄: 여러 폴더에 넣고 빼기 */
function charFolderRow(ch) {
  const row = h('div', { class: 'chip-row char-folders' });
  folderList().forEach((f) => {
    const on = charFolderIds(ch).includes(f.id);
    row.append(h('button', { type: 'button', class: 'fchip' + (on ? ' on' : ''), 'aria-pressed': String(on), onclick: () => {
      ch.folders = on ? ch.folders.filter((x) => x !== f.id) : [...charFolderIds(ch), f.id];
      changed(); commit(); buildChars();
    } }, f.name));
  });
  const add = h('button', { type: 'button', class: 'fchip fchip-add' }, '+ 새 폴더');
  add.addEventListener('click', () => openFolderNamePop(add, '', (v) => { commit(); const f = newFolder(v); ch.folders = [...charFolderIds(ch), f.id]; changed(); commit(); buildChars(); }));
  row.append(add);
  return h('div', { class: 'row stack' }, labelEl('폴더', '여러 폴더에 함께 넣을 수 있어요'), row);
}
/** '아, 캐릭터 너무 많아!' 넣을 폴더 고르기 */
function syncBulkFolder() {
  const sel = $('#bulk-folder');
  if (!sel) return;
  const keep = sel.value;
  sel.innerHTML = '';
  sel.append(h('option', { value: '' }, '폴더 없이'));
  folderList().forEach((f) => sel.append(h('option', { value: f.id }, `‘${f.name}’ 폴더에`)));
  sel.append(h('option', { value: '__new' }, '+ 새 폴더 만들어서'));
  sel.value = keep && (keep === '' || folderList().some((f) => f.id === keep)) ? keep : charFolderView || '';
}

function buildChars() {
  const list = $('#chars-list');
  list.innerHTML = '';
  const nlSel = h('select', { class: 'select', 'data-nameless': '', value: state.parse.nameless, 'aria-label': '이름 없는 대사의 화자',
    onchange: (e) => { setPath('parse.nameless', e.target.value); syncNameless(); } },
    namelessOptions().map(([v, l]) => h('option', { value: v }, l)));
  list.append(h('div', { class: 'section nameless-card' },
    h('div', { class: 'row' }, labelEl('이름 없는 대사의 화자', '이름 없이 따옴표만 있는 대사를 누구의 말풍선으로 할지 정해요'), nlSel)));
  list.prepend(folderBar());
  syncBulkFolder();
  if (!state.chars.length) list.append(h('p', { class: 'footnote' }, '아직 캐릭터가 없어요. 아래 버튼으로 추가해 보세요.'));
  else if (charFolderView && !state.chars.some((c) => (c.folders || []).includes(charFolderView))) list.append(h('p', { class: 'footnote' }, '이 폴더에는 아직 캐릭터가 없어요. 캐릭터 카드의 ‘폴더’에서 넣거나, 아래 버튼으로 추가해 보세요.'));
  state.chars.forEach((ch, i) => {
    if (charFolderView && !(ch.folders || []).includes(charFolderView)) return;
    const av = h('button', { type: 'button', class: 'char-av', title: '얼굴 사진 바꾸기', 'aria-label': `${ch.name || '캐릭터'} 얼굴 사진 바꾸기` });
    if (ch.avatar) av.style.backgroundImage = `url("${ch.avatar}")`;
    else paintAvatar(av, ch, ch.name);
    if (ch.avMode === 'none') av.classList.add('av-hide');
    const file = h('input', { type: 'file', accept: 'image/*', hidden: true });
    const setAvatar = async (f) => {
      try {
        // 보일 부분을 고른 뒤 정사각형으로 저장
        const out = await cropImage(await shrinkImage(f, 1400, false), { avatar: true });
        if (!out) return;
        ch.avatar = out;
        changed(); buildChars(); buildQuickInsert();
      } catch (e) { toast('이미지를 읽지 못했어요'); }
    };
    // 이미지 링크: 가능하면 받아서 사진으로 저장(이미지 저장에도 나오게), 막혀 있으면 링크 그대로
    const setAvatarUrl = async (url) => {
      url = url.trim();
      if (!/^(https?:|data:image\/)/i.test(url)) { toast('https:// 로 시작하는 이미지 링크를 넣어 주세요'); return; }
      try {
        const r = await fetch(url);
        if (!r.ok) throw new Error(r.status);
        const blob = await r.blob();
        if (!/^image\//.test(blob.type)) throw new Error('type');
        const out = await cropImage(await shrinkImage(blob, 1400, false), { avatar: true });
        if (!out) return;
        ch.avatar = out;
        toast('링크의 사진을 넣었어요');
      } catch (e) {
        const ok = await new Promise((res) => { const im = new Image(); im.onload = () => res(true); im.onerror = () => res(false); im.src = url; });
        if (!ok) { toast('이 링크에서 이미지를 불러오지 못했어요'); return; }
        ch.avatar = url;
        toast('사진을 넣었어요 · 이 사이트는 외부 사용을 막아 두어 저장 이미지에는 안 나올 수 있어요', null, 4200);
      }
      changed(); buildChars(); buildQuickInsert();
    };
    av.append(h('span', { class: 'cam', html: icon('camera') }));
    av.addEventListener('click', () => openPhotoPop(av, ch, setAvatar, setAvatarUrl));

    const nameIn = h('input', { type: 'text', class: 'char-name', value: ch.name, placeholder: '이름', 'aria-label': '캐릭터 이름' });
    nameIn.addEventListener('input', () => {
      ch.name = nameIn.value;
      if (!ch.avatar && avModeOf(ch) !== 'color') { av.firstChild.nodeType === 3 && (av.firstChild.textContent = [...(ch.name || '?')][0]); }
      changed();
    });
    nameIn.addEventListener('change', () => { buildFields(); buildQuickInsert(); });

    const move = (dir) => {
      const j = i + dir;
      if (j < 0 || j >= state.chars.length) return;
      [state.chars[i], state.chars[j]] = [state.chars[j], state.chars[i]];
      changed(); buildChars(); buildFields(); buildQuickInsert();
    };
    const remove = () => {
      state.chars.splice(i, 1);
      if (state.parse.nameless === ch.id) state.parse.nameless = 'none';
      changed(); buildChars(); buildFields(); buildQuickInsert();
      toast(`‘${ch.name || '이름 없음'}’을(를) 삭제했어요`, { label: '되돌리기', fn: undo });
    };

    const paint = () => {};

    const colorRow = h('div', { class: 'row' + (ch.custom ? '' : ' disabled') },
      h('div', { class: 'char-colors' },
        ...[['bg', '배경'], ['color', '글자'], ['border', '테두리']].map(([k, l]) =>
          colorButton(() => ch[k], (v) => { ch[k] = v; paint(); changed(); }, l))),
    );

    const customSw = h('input', { type: 'checkbox', class: 'switch', role: 'switch', checked: ch.custom });
    customSw.addEventListener('change', () => { ch.custom = customSw.checked; colorRow.classList.toggle('disabled', !ch.custom); paint(); changed(); });

    const shapeSel = h('select', { class: 'select', value: ch.shape || '', 'aria-label': '말풍선 모양', onchange: (e) => { ch.shape = e.target.value; changed(); } },
      [h('option', { value: '' }, '기본값'), ...SHAPES.map(([v, l]) => h('option', { value: v }, l))]);

    const card = h('div', { class: 'char-card' },
      h('div', { class: 'char-head' }, av, nameIn,
        h('div', { class: 'char-tools' },
          h('button', { type: 'button', class: 'icon-btn sm', title: '위로', 'aria-label': '위로', html: icon('up'), onclick: () => move(-1), disabled: i === 0 }),
          h('button', { type: 'button', class: 'icon-btn sm', title: '아래로', 'aria-label': '아래로', html: icon('down'), onclick: () => move(1), disabled: i === state.chars.length - 1 }),
          h('button', { type: 'button', class: 'icon-btn sm danger', title: '삭제', 'aria-label': '삭제', html: icon('trash'), onclick: remove }))),
      h('div', { class: 'char-body' },
        h('div', { class: 'row stack' }, labelEl('다른 이름 (별명)', '글에 이 이름으로 나와도 같은 캐릭터로 묶어요 · 쉼표로 구분'),
          h('input', { type: 'text', class: 'input', value: (ch.aliases || []).join(', '), placeholder: '예) 닐, 닝, 린',
            oninput: (e) => { ch.aliases = [...new Set(e.target.value.split(/[,，、]/).map((x) => x.trim()).filter(Boolean))]; changed(); } })),
        h('div', { class: 'char-2col' },
          h('div', { class: 'row stack' }, labelEl('말풍선에 보일 이름'),
            h('input', { type: 'text', class: 'input', value: ch.display || '', placeholder: '비우면 ‘닝’', oninput: (e) => { ch.display = e.target.value; changed(); } })),
          h('div', { class: 'row stack' }, labelEl('이름 옆 설명'),
            h('input', { type: 'text', class: 'input', value: ch.desc || '', placeholder: '예) 정장을 입은 정치인', oninput: (e) => { ch.desc = e.target.value; changed(); } }))),
        h('div', { class: 'row' }, labelEl('위치'), segEl(SIDES, ch.side, (v) => { ch.side = v; ch.homeSide = v; changed(); })),
        h('div', { class: 'row' }, labelEl('말풍선 모양'), shapeSel),
        h('label', { class: 'row' }, labelEl('개별 색상'), customSw),
        colorRow,
        h('div', { class: 'row' }, labelEl('이름 색', ch.nameColor ? '' : '말풍선 설정의 이름 색을 따라요'),
          h('div', { class: 'img-field' },
            ch.nameColor ? h('button', { type: 'button', class: 'link-btn muted', onclick: () => { ch.nameColor = ''; changed(); buildChars(); } }, '기본으로') : null,
            colorButton(() => ch.nameColor || state.bubble.nameColor, (v) => { const first = !ch.nameColor; ch.nameColor = v; changed(); if (first) buildChars(); }))),
        charFolderRow(ch)));
    dropTarget(card, isImageFile, setAvatar);
    list.append(card);
  });
}

/* 아, 캐릭터 너무 많아!: 쉼표로 구분한 이름을 기본 모양으로 한 번에 추가 */
function parseBulkNames(text) {
  const existing = new Set(state.chars.map((c) => (c.name || '').trim()));
  const seen = new Set();
  const add = [], skip = [];
  for (const raw of text.split(/[,，、\n]/)) {
    const n = raw.trim().slice(0, 24);
    if (!n || seen.has(n)) continue;
    seen.add(n);
    (existing.has(n) ? skip : add).push(n);
  }
  return { add, skip };
}
function updateBulkPreview() {
  const box = $('#bulk-preview');
  const { add, skip } = parseBulkNames($('#bulk-names').value);
  box.innerHTML = '';
  box.hidden = !add.length && !skip.length;
  add.forEach((n) => box.append(h('span', { class: 'bulk-chip' }, n)));
  skip.forEach((n) => box.append(h('span', { class: 'bulk-chip skip', title: '이미 있는 캐릭터' }, `${n} · 이미 있음`)));
  $('#btn-bulk-add').textContent = add.length > 1 ? `${add.length}명 추가` : '추가';
}
function bulkAddChars() {
  const input = $('#bulk-names');
  const { add, skip } = parseBulkNames(input.value);
  if (!add.length) {
    toast(skip.length ? '모두 이미 있는 캐릭터예요' : '이름을 쉼표로 구분해 넣어 주세요');
    input.focus();
    return;
  }
  const base = Date.now().toString(36);
  const fsel = $('#bulk-folder');
  const fid = fsel ? fsel.value : '';
  add.forEach((name, i) => state.chars.push({
    id: `c${base}${i}`, name, avatar: '', side: 'left', shape: '',
    custom: true, bg: '#ffffff', color: '#222222', border: '#ffffff',
    folders: fid && fid !== '__new' ? [fid] : [],
  }));
  input.value = '';
  updateBulkPreview();
  changed(); commit();
  buildChars(); buildFields(); buildQuickInsert();
  const fname = (folderList().find((f) => f.id === fid) || {}).name;
  toast(`${add.length}명을 ${fname ? `‘${fname}’ 폴더에 ` : ''}추가했어요${skip.length ? ` · 이미 있는 ${skip.length}명은 건너뛰었어요` : ''}`, { label: '되돌리기', fn: undo });
}
$('#bulk-folder').addEventListener('change', (e) => {
  if (e.target.value !== '__new') return;
  openFolderNamePop(e.target, '', (v) => { const f = newFolder(v); changed(); commit(); syncBulkFolder(); e.target.value = f.id; buildChars(); });
  e.target.value = charFolderView || '';
});
$('#bulk-names').addEventListener('input', updateBulkPreview);
$('#bulk-names').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); bulkAddChars(); } });
$('#btn-bulk-add').addEventListener('click', bulkAddChars);


/* 말풍선 안 사진 넣기 · 크기 · 삭제 */
function bubblePhotoRow(key, o, rebuild) {
  const setImg = (srcv) => {
    const next = { ...(state.overrides[key] || {}), img: srcv };
    if (!next.imgW) next.imgW = 180;
    state.overrides[key] = next; changed(); rebuild();
  };
  const file = h('input', { type: 'file', accept: 'image/*', hidden: true });
  const cropSet = async (srcv) => { const out = await cropImage(srcv); if (out) setImg(out); };
  file.addEventListener('change', async () => { const f = file.files[0]; if (f) { try { await cropSet(await shrinkImage(f, 1600, false)); } catch (e) { toast('이미지를 읽지 못했어요'); } } });
  const urlIn = h('input', { type: 'url', class: 'input', placeholder: 'https://… 이미지 주소' });
  const go = async () => { try { await cropSet(await imageFromUrl(urlIn.value)); } catch (e) { toast('이미지를 불러오지 못했어요'); } };
  urlIn.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) go(); });
  const row = h('div', { class: 'bphoto' },
    h('div', { class: 'photo-url' }, h('label', { class: 'btn btn-sm' }, '파일', file), urlIn, h('button', { type: 'button', class: 'btn btn-sm', onclick: go }, '링크')));
  if (o.img) {
    const out = h('output', {}, `${o.imgW || 180}px`);
    const sl = h('input', { type: 'range', class: 'slider', min: 40, max: 600, step: 1, value: o.imgW || 180 });
    sl.style.setProperty('--p', `${((o.imgW || 180) - 40) / 560 * 100}%`);
    sl.addEventListener('input', () => {
      out.textContent = `${sl.value}px`; sl.style.setProperty('--p', `${(sl.value - 40) / 560 * 100}%`);
      state.overrides[key] = { ...state.overrides[key], imgW: +sl.value };
      const box = $(`#stage .bimg-box[data-key="${CSS.escape(key)}"]`); if (box) box.style.width = `${sl.value}px`;
      save(); commitSoon();
    });
    row.append(h('div', { class: 'pop-label row-top' }, '사진 크기', out), sl,
      h('button', { type: 'button', class: 'link-btn danger', onclick: () => { const { img, imgW, ...rest } = state.overrides[key]; if (Object.keys(rest).length) state.overrides[key] = rest; else delete state.overrides[key]; changed(); rebuild(); } }, '사진 빼기'));
  }
  return row;
}

/* 아이콘 타일 선택 (배치 방식) */
function iconTiles(opts, val, onPick) {
  const box = h('div', { class: 'tiles wrap-tiles' });
  opts.forEach(([k, l]) => {
    const t = h('button', { type: 'button', class: 'tile' + (k === val ? ' on' : ''), title: l, html: wrapSvg(k) + `<span>${l}</span>` });
    t.addEventListener('click', () => { $$('.tile', box).forEach((x) => x.classList.toggle('on', x === t)); onPick(k); });
    box.append(t);
  });
  return box;
}
/* ── 본문 이미지 넣기 ── */
const newId = () => Math.random().toString(36).slice(2, 9);
async function imageFromUrl(url) {
  url = url.trim();
  if (!/^(https?:|data:image\/)/i.test(url)) throw new Error('url');
  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error(r.status);
    const blob = await r.blob();
    if (!/^image\//.test(blob.type)) throw new Error('type');
    return await shrinkImage(blob, 1600, false);
  } catch (e) {
    const ok = await new Promise((res) => { const im = new Image(); im.onload = () => res(true); im.onerror = () => res(false); im.src = url; });
    if (!ok) throw new Error('load');
    toast('이 사이트는 외부 사용을 막아 두어 저장 이미지에는 안 나올 수 있어요', null, 4000);
    return url;
  }
}
function addImage(src, mode, round) {
  if (mode === 'free') {
    const W = state.canvas.width;
    const w = Math.round(W * 0.34);
    const st = { id: newId(), src, x: Math.round(W - w - state.canvas.pad), y: Math.round(state.canvas.pad), w, rot: 0, layer: 'front', page: 0, op: 1, round: !!round };
    state.stickers = [...(state.stickers || []), st];
    selSticker = st.id; selInline = null;
    changed();
    toast('카드 위에 놓았어요 · 끌어서 옮기고, 위 막대에서 그림자 · 테두리 · 자르기를 바꿔요', { label: '되돌리기', fn: undo }, 3600);
  } else {
    const id = newId();
    const float = mode === 'float';
    state.images = { ...state.images, [id]: { src, w: float ? 40 : 100, align: float ? 'left' : 'center', wrap: float ? 'float' : 'block', round: !!round } };
    insertSnippet(`![](img:${id})\n`, '', true);
    toast('글 사이에 이미지를 넣었어요 · 미리보기에서 이미지를 누르면 크기를 바꿀 수 있어요', { label: '되돌리기', fn: undo }, 3600);
  }
}
function openImageInsertPop(anchor) {
  let mode = 'free';
  const file = h('input', { type: 'file', accept: 'image/*', hidden: true });
  const urlIn = h('input', { type: 'url', class: 'input', placeholder: 'https://… 이미지 주소', 'aria-label': '이미지 링크' });
  const take = async (getSrc) => {
    let src;
    try { src = await getSrc(); } catch (e) { toast('이미지를 불러오지 못했어요'); return; }
    closePop();
    lastCropShape = '';
    const out = await cropImage(src);
    if (out) addImage(out, mode, lastCropShape === 'circle');
  };
  file.addEventListener('change', () => { const f = file.files[0]; if (f) take(() => shrinkImage(f, 1600, false)); });
  const apply = () => { if (urlIn.value.trim()) take(() => imageFromUrl(urlIn.value)); else urlIn.focus(); };
  urlIn.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) apply(); });
  openPop(h('div', { class: 'photo-pop' },
    h('div', { class: 'pop-title' }, '이미지 넣기'),
    iconTiles([['free', '자유 배치'], ['block', '자리차지'], ['float', '어울림']], 'free', (v) => { mode = v; }),
    h('label', { class: 'photo-opt', style: 'margin-top:10px' }, h('span', { class: 'po-ico', html: icon('image') }),
      h('span', {}, h('b', {}, '파일에서 고르기'), h('small', {}, 'JPG · PNG · GIF · WebP')), file),
    h('div', { class: 'pop-label' }, '이미지 링크'),
    h('div', { class: 'photo-url' }, urlIn, h('button', { type: 'button', class: 'btn btn-primary btn-sm', onclick: apply }, '넣기'))), anchor);
}

/* 글자처럼 넣은 이미지 편집 */
function removeImageToken(id) {
  const re = new RegExp(`^!\\[[^\\]]*\\]\\(img:${id}\\)\\n?`, 'm');
  state.text = state.text.replace(re, '');
  src.value = state.text;
  const { [id]: _, ...rest } = state.images;
  state.images = rest;
}
function openInlineImagePop(fig, id) {
  const info = state.images[id];
  if (!info) return;
  const upd = (k, v) => { state.images = { ...state.images, [id]: { ...state.images[id], [k]: v } }; changed(); };
  const out = h('output', {}, `${info.w || 100}%`);
  const slider = h('input', { type: 'range', class: 'slider', min: 10, max: 100, step: 1, value: info.w || 100 });
  slider.style.setProperty('--p', `${((info.w || 100) - 10) / 90 * 100}%`);
  slider.addEventListener('input', () => { out.textContent = `${slider.value}%`; slider.style.setProperty('--p', `${(slider.value - 10) / 90 * 100}%`); upd('w', +slider.value); });
  // 어울림: 글과 간격
  const gapOut = h('output', {}, `${info.gap ?? 16}px`);
  const gapSl = h('input', { type: 'range', class: 'slider', min: 0, max: 60, step: 1, value: info.gap ?? 16, 'aria-label': '글과 간격' });
  gapSl.style.setProperty('--p', `${((info.gap ?? 16) / 60) * 100}%`);
  gapSl.addEventListener('input', () => { gapOut.textContent = `${gapSl.value}px`; gapSl.style.setProperty('--p', `${(gapSl.value / 60) * 100}%`); upd('gap', +gapSl.value); });
  const gapRow = h('div', {}, h('div', { class: 'pop-label row-top' }, '글과 간격', gapOut), gapSl);
  // 자리차지: 가장자리까지 꽉 채우기
  const bleedSw = h('input', { type: 'checkbox', class: 'switch', role: 'switch', checked: !!info.bleed, onchange: (e) => { upd('bleed', e.target.checked); sync(); } });
  const bleedRow = h('label', { class: 'row', style: 'padding:10px 2px 2px' }, labelEl('가장자리까지 꽉 채우기', '카드 양옆 끝까지 · 글 맨 처음이면 위 끝까지'), bleedSw);
  const sizeRows = h('div', {}, h('div', { class: 'pop-label row-top' }, '폭', out), slider, h('div', { class: 'pop-label' }, '위치'), segEl(ALIGN3, info.align || 'center', (v) => upd('align', v), true));
  const sync = () => {
    const w = state.images[id].wrap || 'block';
    gapRow.hidden = w !== 'float';
    bleedRow.hidden = w === 'float';
    sizeRows.hidden = w !== 'float' && !!state.images[id].bleed;
  };
  sync();
  openPop(h('div', {},
    h('div', { class: 'pop-title' }, '글자처럼 넣은 이미지'),
    iconTiles([['block', '자리차지'], ['float', '어울림']], info.wrap || 'block', (v) => { upd('wrap', v); if (v === 'float' && (state.images[id].w || 100) > 70) upd('w', 40); sync(); }),
    bleedRow, sizeRows, gapRow,
    shadowControls(() => state.images[id] && state.images[id].sh, (v) => {
      state.images = { ...state.images, [id]: { ...state.images[id], sh: v } };
      const im = fig.querySelector('img'); if (im) im.style.filter = shadowFilter(v);
      save(); commitSoon();
    }),
    borderControls(() => state.images[id] && state.images[id].bd, (v) => {
      state.images = { ...state.images, [id]: { ...state.images[id], bd: v } };
      const im = fig.querySelector('img'); if (im) applyImgBorder(im, state.images[id]);
      save(); commitSoon();
    }),
    h('div', { class: 'pop-foot' },
      h('button', { type: 'button', class: 'link-btn', onclick: async () => {
        closePop();
        const out = await cropImage(info.src);
        if (out && out !== info.src) { state.images = { ...state.images, [id]: { ...state.images[id], src: out, round: lastCropShape === 'circle' } }; changed(); commit(); }
      } }, '자르기'),
      h('button', { type: 'button', class: 'link-btn', onclick: () => openBgRemove(fig, info.src, (out) => {
        commit(); state.images = { ...state.images, [id]: { ...state.images[id], src: out, round: false } }; changed(); commit();
        toast('배경을 지웠어요', { label: '되돌리기', fn: undo });
      }) }, '배경 지우기'),
      h('button', { type: 'button', class: 'link-btn', onclick: () => {
        removeImageToken(id);
        const W = state.canvas.width, w = Math.round(W * 0.34);
        state.stickers = [...(state.stickers || []), { id: newId(), src: info.src, x: Math.round(W - w - state.canvas.pad), y: state.canvas.pad, w, rot: 0, layer: 'front', page: 0, op: 1, sh: info.sh, bd: info.bd, round: info.round }];
        changed(); closePop(); toast('자유 배치로 바꿨어요', { label: '되돌리기', fn: undo });
      } }, '자유 배치로'),
      h('button', { type: 'button', class: 'link-btn danger', onclick: () => { removeImageToken(id); changed(); closePop(); toast('이미지를 지웠어요', { label: '되돌리기', fn: undo }); } }, '삭제'))), fig, null, { beside: fig.querySelector('.img-box') || fig });
}

/* 자유 배치 이미지: 끌어서 이동 · 모서리로 크기 · 눌러서 설정 */
function openStickerPop(el, id) {
  const st = (state.stickers || []).find((x) => x.id === id);
  if (!st) return;
  const upd = (k, v) => { st[k] = v; placeSticker(el, st); save(); commitSoon(); };
  const mk = (label, k, min, max, step, unit, val) => {
    const out = h('output', {}, `${val}${unit}`);
    const sl = h('input', { type: 'range', class: 'slider', min, max, step, value: val });
    const pct = (v) => `${((v - min) / (max - min)) * 100}%`;
    sl.style.setProperty('--p', pct(val));
    sl.addEventListener('input', () => { out.textContent = `${sl.value}${unit}`; sl.style.setProperty('--p', pct(sl.value)); upd(k, k === 'op' ? +sl.value / 100 : +sl.value); });
    return [h('div', { class: 'pop-label row-top' }, label, out), sl];
  };
  const pages = $$('#stage .card').length;
  openPop(h('div', {},
    h('div', { class: 'pop-title' }, '자유 배치 이미지'),
    ...mk('크기', 'w', 30, state.canvas.width * 1.2 | 0, 1, 'px', st.w),
    ...mk('회전', 'rot', -180, 180, 1, '°', Math.round(st.rot || 0)),
    ...mk('투명도', 'op', 10, 100, 1, '%', Math.round((st.op ?? 1) * 100)),
    h('div', { class: 'pop-label' }, '위치'),
    segEl([['front', '글 위'], ['back', '글 뒤']], st.layer || 'front', (v) => { st.layer = v; changed(); }, true),
    shadowControls(() => st.sh, (v) => { st.sh = v; placeSticker(el, st); save(); commitSoon(); }),
    borderControls(() => st.bd, (v) => { st.bd = v; placeSticker(el, st); save(); commitSoon(); }),
    pages > 1 ? h('div', { class: 'pop-label' }, '몇 번째 장') : null,
    pages > 1 ? segEl(Array.from({ length: Math.min(pages, 6) }, (_, i) => [i, `${i + 1}`]), st.page || 0, (v) => { st.page = +v; changed(); }, true) : null,
    h('div', { class: 'pop-foot' },
      h('button', { type: 'button', class: 'link-btn', onclick: async () => {
        closePop();
        const out = await cropImage(st.src);
        if (out && out !== st.src) { st.src = out; st.round = lastCropShape === 'circle'; changed(); commit(); }
      } }, '자르기'),
      h('button', { type: 'button', class: 'link-btn', onclick: () => openBgRemove(el, st.src, (out, kw) => {
        commit(); st.src = out; st.w = Math.max(20, Math.round((st.w || 200) * kw)); st.round = false; changed(); commit();
        toast('배경을 지웠어요', { label: '되돌리기', fn: undo });
      }) }, '배경 지우기'),
      h('button', { type: 'button', class: 'link-btn danger', onclick: () => {
        state.stickers = state.stickers.filter((x) => x.id !== id); selSticker = null; changed(); closePop();
        toast('이미지를 지웠어요', { label: '되돌리기', fn: undo });
      } }, '삭제'),
      h('button', { type: 'button', class: 'btn btn-primary btn-sm', onclick: closePop }, '완료'))), el, null, { beside: el });
}

(function imageResizeDrag() {
  const stage = $('#stage');
  let d = null;
  stage.addEventListener('pointerdown', (e) => {
    const hnd = e.target.closest('.rs-handle');
    if (!hnd || hnd.closest('.sticker')) return;
    e.preventDefault(); e.stopPropagation();
    closePop();
    const box = hnd.parentElement;
    const fig = box.closest('.inline-img');
    if (fig) {
      const ref = (fig.classList.contains('wrap-float') ? fig.parentElement : fig).clientWidth;
      d = { kind: 'inline', id: fig.dataset.img, fig, ref, w0: box.offsetWidth, x0: e.clientX, cur: null };
    } else {
      d = { kind: 'bubble', key: box.dataset.key, box, w0: box.offsetWidth, x0: e.clientX, cur: null };
    }
    hnd.setPointerCapture(e.pointerId);
  }, true);
  stage.addEventListener('pointermove', (e) => {
    if (!d) return;
    const w = Math.max(30, d.w0 + (e.clientX - d.x0) / currentScale);
    if (d.kind === 'inline') {
      const pct = Math.max(10, Math.min(100, Math.round((w / d.ref) * 100)));
      d.cur = pct; d.fig.style.setProperty('--img-w', `${pct}%`);
    } else { d.cur = Math.round(w); d.box.style.width = `${d.cur}px`; }
  });
  const end = () => {
    if (!d) return;
    const x = d; d = null;
    if (x.cur == null) return;
    if (x.kind === 'inline') state.images = { ...state.images, [x.id]: { ...state.images[x.id], w: x.cur } };
    else state.overrides[x.key] = { ...(state.overrides[x.key] || {}), imgW: x.cur };
    changed();
  };
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', end);
})();

(function stickerDrag() {
  const stage = $('#stage');
  let drag = null;
  stage.addEventListener('pointerdown', (e) => {
    const el = e.target.closest('.sticker');
    if (!el) {
      if (!e.target.closest('.pop') && !e.target.closest('.inline-img')) deselectImage();
      return;
    }
    const st = state.stickers.find((x) => x.id === el.dataset.sticker);
    if (!st) return;
    e.preventDefault();
    closePop();
    selInline = null;
    $$('#stage .inline-img.sel').forEach((x) => x.classList.remove('sel'));
    imgBar.hidden = true;
    selSticker = st.id;
    $$('#stage .sticker').forEach((x) => x.classList.toggle('sel', x === el));
    const r = el.getBoundingClientRect();
    const c = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    drag = { el, st, resize: e.target.classList.contains('stk-handle'), rotate: !!e.target.closest('.stk-rot'), c,
      a0: Math.atan2(e.clientY - c.y, e.clientX - c.x), x0: e.clientX, y0: e.clientY, o: { x: st.x, y: st.y, w: st.w, rot: st.rot || 0 }, moved: false };
    el.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = (e.clientX - drag.x0) / currentScale, dy = (e.clientY - drag.y0) / currentScale;
    if (Math.abs(dx) + Math.abs(dy) > 2) drag.moved = true;
    if (drag.rotate) {
      // 가운데를 기준으로 돌린 각도만큼 회전 · 0 / ±90 / 180° 근처는 붙고, Shift는 15° 단위
      let a = drag.o.rot + (Math.atan2(e.clientY - drag.c.y, e.clientX - drag.c.x) - drag.a0) * 180 / Math.PI;
      a = ((a + 540) % 360) - 180;
      if (e.shiftKey) a = Math.round(a / 15) * 15;
      else { const snap = Math.round(a / 90) * 90; if (Math.abs(a - snap) < 4) a = snap; }
      drag.st.rot = Math.round(a * 10) / 10;
    } else if (drag.resize) drag.st.w = Math.max(30, Math.round(drag.o.w + dx));
    else { drag.st.x = Math.round(drag.o.x + dx); drag.st.y = Math.round(drag.o.y + dy); }
    placeSticker(drag.el, drag.st);
  });
  const end = () => {
    if (!drag) return;
    const d = drag;
    drag = null;
    if (d.moved) { save(); commitSoon(); }
    showImgBar();
  };
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', end);
})();

/* 사진 메뉴 아래: 이 인물의 말풍선 동그라미 (기본 · 첫 글자 · 단색 · 빼기) + 단색 색 */
function avModePart(ch) {
  const wrap = h('div', { class: 'av-mode' });
  const paint = () => {
    const opts = ch.avatar
      ? [['', '사진'], ['none', '빼기']]
      : [['', `기본(${({ letter: '첫 글자', color: '단색', none: '빼기' })[state.bubble.avEmpty || 'letter']})`], ['letter', '첫 글자'], ['color', '단색'], ['none', '빼기']];
    const cur = opts.some(([v]) => v === (ch.avMode || '')) ? (ch.avMode || '') : '';
    const showColor = !ch.avatar && avModeOf(ch) !== 'none';
    wrap.replaceChildren(...[
      h('div', { class: 'pop-label' }, ch.avatar ? '말풍선에서 얼굴 사진' : '사진이 없을 때 말풍선에서'),
      segEl(opts, cur, (v) => { ch.avMode = v; changed(); buildChars(); buildQuickInsert(); paint(); }, true),
      showColor ? h('div', { class: 'av-color-row' }, h('span', {}, '동그라미 색'),
        colorButton(() => avFill(ch, ch.name), (v) => { ch.avColor = v; changed(); buildChars(); }),
        ch.avColor ? h('button', { type: 'button', class: 'link-btn muted', onclick: () => { ch.avColor = ''; changed(); buildChars(); paint(); } }, '자동') : null) : null].filter(Boolean));
  };
  paint();
  return wrap;
}
/* 프로필 원을 누르면: 파일에서 고르기 · 이미지 링크 · 지우기 */
function openPhotoPop(anchor, ch, setAvatar, setAvatarUrl) {
  const file = h('input', { type: 'file', accept: 'image/*', hidden: true });
  file.addEventListener('change', () => { if (file.files[0]) { closePop(); setAvatar(file.files[0]); } });
  const urlIn = h('input', { type: 'url', class: 'input', placeholder: 'https://… 이미지 주소', 'aria-label': '이미지 링크' });
  const apply = () => { if (urlIn.value.trim()) { closePop(); setAvatarUrl(urlIn.value); } else urlIn.focus(); };
  urlIn.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) apply(); });
  openPop(h('div', { class: 'photo-pop' },
    h('div', { class: 'pop-title' }, `${ch.name || '캐릭터'} 얼굴 사진`),
    h('label', { class: 'photo-opt' }, h('span', { class: 'po-ico', html: icon('image') }),
      h('span', {}, h('b', {}, '파일에서 고르기'), h('small', {}, '사진을 끌어다 카드에 놓아도 돼요')), file),
    h('div', { class: 'pop-label' }, '이미지 링크'),
    h('div', { class: 'photo-url' }, urlIn, h('button', { type: 'button', class: 'btn btn-primary btn-sm', onclick: apply }, '넣기')),
    avModePart(ch),
    ch.avatar ? h('button', { type: 'button', class: 'link-btn danger photo-del', onclick: () => {
      closePop(); ch.avatar = ''; changed(); buildChars(); buildQuickInsert();
      toast('사진을 지웠어요', { label: '되돌리기', fn: undo });
    } }, '사진 지우기') : null), anchor);
}

$('#btn-add-char').addEventListener('click', () => {
  const n = state.chars.length;
  state.chars.push({
    id: 'c' + Date.now().toString(36), name: `캐릭터${n + 1}`, avatar: '',
    side: n % 2 ? 'right' : 'left', shape: '', custom: false, bg: '#ffffff', color: '#222222', border: '#888888',
    folders: charFolderView ? [charFolderView] : [],
  });
  changed(); buildChars(); buildFields(); buildQuickInsert();
  const names = $$('.char-name');
  const last = names[names.length - 1];
  if (last) { last.focus(); last.select(); }
});

/* AI로 스킨 만들기: 테마 · 색 · 넣고 싶은 아이콘만 적으면 AI에게 줄 프롬프트를 만들어 줌 */
function aiSkinPrompt(o) {
  const kindLabel = { bg: 'HTML 배경 코드와 제목 · 출처 꾸밈 CSS', css: 'CSS 스킨', both: 'HTML 배경 코드와 CSS 스킨' }[o.kind];
  const want = [
    '■ 원하는 디자인',
    `- 테마 · 분위기: ${o.theme.trim() || '(자유롭게 제안해 주세요)'}`,
    o.colors.trim() ? `- 주요 색: ${o.colors.trim()}` : '- 주요 색: 테마에 어울리게 2~4가지',
    o.objects.trim() ? `- 넣고 싶은 오브제 · 아이콘: ${o.objects.trim()}` : null,
    o.links.trim() ? `- 꼭 쓸 이미지 링크 (아이콘 · 사진, 주소 그대로 사용):\n${o.links.trim().split(/\n+/).map((l) => `  ${l.trim()}`).join('\n')}` : null,
    '- 참고 이미지를 함께 올렸다면 분위기만 참고하고 그대로 따라 하지는 마세요.',
    '- 오브제가 글보다 눈에 띄지 않게, 촌스럽지 않고 완성도 높은 그래픽 디자인으로 만들어 주세요.',
  ].filter(Boolean).join('\n');
  const bg = [
    '■ HTML 배경 규칙',
    '1. <style> 한 개와 HTML만 쓰세요. <script>, <html>, <head>, <body> 태그는 쓰지 마세요.',
    '2. body가 카드 한 장이에요. 카드 폭은 600px 기준이고, 높이는 글 길이에 따라 늘어나요.',
    '3. 장식은 모두 position: absolute로 놓고, 맨 바깥 요소에 position: absolute; inset: 0; container-type: size;를 준 뒤 크기 · 위치를 cqw 단위로 써서 카드 폭에 비례하게 만들어 주세요.',
    '4. 그 위에 글과 말풍선이 올라가요. 가운데는 비워 두고 장식은 가장자리 · 모서리에 작게, 바깥 여백은 좁게 해 주세요.',
    '5. [가장 중요] 코드 맨 첫 줄에 글이 들어갈 자리를 반드시 이렇게 적어 주세요 (모두 카드 폭 600px에 대한 %, 숫자만 바꿔서):',
    '   <!-- ninining-safe: 위% 오른쪽% 아래% 왼쪽%; min-height: 최소높이% -->',
    '   예) 테두리가 카드 끝에서 30px 안쪽까지 오면 그보다 넉넉하게 8% 정도. 위 · 아래에 장식이나 제목이 있으면 그 높이만큼 더 크게.',
    '   이 숫자보다 안쪽에만 글이 들어가요. 숫자가 작으면 글이 테두리 · 장식과 겹치니, 장식이 닿는 곳보다 2~4% 더 넉넉하게 잡아 주세요.',
    '6. 제목 · 소제목 · 출처 · 제작자 글자는 배경에 넣지 마세요. 발췌기가 사용자가 고른 글꼴 · 크기 · 정렬로 글 자리의 맨 위(제목)와 맨 아래(출처)에 직접 넣어요. 그래서 제목 · 출처가 놓일 곳까지 5번의 글 자리 안에 넉넉히 포함해 주세요.',
    '7. 글자보다 앞에 보여야 하는 장식에만 data-layer="top"을 붙여 주세요.',
    '8. 아이콘 · 장식은 인라인 SVG나 CSS로 직접 그려 주세요 (이미지 링크를 준 것만 <img src="주소">로).',
    '9. 장식용 글자(로고 · 문구 등)에 글꼴이 필요할 때만 <style> 맨 위에 Google Fonts @import를 써 주세요.',
  ].join('\n');
  const css = [
    '■ CSS 스킨 규칙',
    '1. CSS만 쓰세요. (배경과 함께 만들 때는 <style data-skin>으로 감싸 HTML 배경 뒤에 붙여요)',
    '2. 쓸 수 있는 요소는 이것뿐이에요:',
    '   .card 카드 전체 · .card-title 제목 · .card-title .card-sub 소제목 · .narr 나레이션 문단',
    '   .msg 말풍선 한 줄 (.msg-left 왼쪽 · .msg-right 오른쪽) · .avatar 프로필 사진 · .name 이름 · .bubble 말풍선',
    '   .card-footer 아래 출처 줄 · mark 형광펜 · .divider 구분선',
    '3. 색은 변수로 바꿔 주세요: .card { --card-bg: 바탕색; --text-color: 글자색; --title-color: 제목색; } (바탕을 어둡게 하면 글자 · 제목 색도 꼭 밝게)',
    '   말풍선은 .msg-left .bubble { --b-bg: 바탕; --b-color: 글자; --b-border: 테두리; } (오른쪽은 .msg-right)',
    '4. 글꼴 · 글자 크기 · 줄 간격 · 정렬(text-align)은 정하지 마세요. 사용자가 발췌기 꾸미기 › 서체에서 직접 바꿔요. 색과 꾸밈만 바꿔 주세요.',
    '5. 카드 장식은 .card::before / .card::after(pointer-events: none)와 배경 이미지(인라인 SVG data URI 가능)로 만들어 주세요.',
  ].join('\n');
  // 제목 · 출처: 글자는 발췌기가 넣고(글꼴 · 크기 · 정렬은 사용자가), 모양은 장르 표지처럼 CSS로 꾸밈
  const title = [
    '■ 제목 · 출처 꾸밈 규칙 (CSS)',
    '1. 제목 · 소제목 · 출처 · 제작자 글자는 발췌기가 넣고, 사용자가 꾸미기 › 서체에서 글꼴 · 크기 · 정렬을 바꿔요. 그 모양을 테마에 맞게 CSS로 개성 있게 꾸며 주세요. (장르물 표지 · 게임 화면의 제목 판처럼)',
    '2. 쓸 요소: .card-title 제목 · .card-title .card-sub 소제목(제목 아래 작은 줄) · .card-footer 아래 출처 줄 · .card-footer .credit-work 작품명 · .card-footer .credit-author 제작자',
    '3. 할 수 있는 것: 색(.card { --title-color; --credit-color; --creator-color; } 또는 color), 글자 그림자, 자간, 대문자, 제목 위 · 아래 장식선이나 굵은 바, 제목 뒤 판(배경 · 테두리), ::before / ::after로 작은 라벨 · 아이콘 · 문양(인라인 SVG data URI 가능), 소제목을 태그 · 배지처럼, 출처 줄 위 구분선이나 배지',
    '4. 하지 말 것: font-family · font-size · text-align · width 고정 (사용자 설정이 먹지 않게 돼요). 제목 정렬이 왼쪽 · 가운데 · 오른쪽 어느 쪽이어도 어울리게 해 주세요.',
    '5. 제목 · 소제목 · 출처가 비면 그 요소가 통째로 사라져요. 비어 있어도 어색하지 않게 해 주세요.',
  ].join('\n');
  const head = `웹 도구 '발췌기'에 넣을 ${kindLabel}를 만들어 주세요.`;
  const tail = {
    bg: '■ 답변 형식\n설명 없이 코드 블록 하나로만 답해 주세요. 맨 위에 HTML 배경(첫 줄은 ninining-safe)을 쓰고, 제목 · 출처 꾸밈 CSS는 맨 끝에 <style data-skin> … </style>로 감싸서 같은 블록에 넣어 주세요. 둘의 색 · 분위기를 맞춰 주세요.',
    css: '■ 답변 형식\n설명 없이 코드 블록 하나로만 답해 주세요. 말풍선 · 글 모양과 제목 · 출처 꾸밈을 한 CSS에 함께 넣어 주세요.',
    both: '■ 답변 형식\n설명 없이 코드 블록 하나로만 답해 주세요. 맨 위에 HTML 배경(첫 줄은 ninining-safe)을 쓰고, CSS 스킨(말풍선 · 글 모양 + 제목 · 출처 꾸밈)은 맨 끝에 <style data-skin> … </style>로 감싸서 같은 블록에 넣어 주세요. 둘의 색 · 분위기를 맞춰 주세요.',
  }[o.kind];
  return [head, want, o.kind !== 'css' ? bg : null, o.kind !== 'bg' ? css : null, title, tail].filter(Boolean).join('\n\n');
}
/* 붙여 넣은 코드를 배경(HTML) · 모양(CSS)으로 나눔: ``` 코드 블록이 여러 개여도, 그냥 붙여 넣어도 */
function splitSkinCode(text) {
  const t = (text || '').trim();
  if (!t) return { html: '', css: '' };
  const blocks = [...t.matchAll(/```[^\n]*\n([\s\S]*?)```/g)].map((m) => m[1].trim()).filter(Boolean);
  const parts = blocks.length ? blocks : [t];
  let html = '', css = '';
  for (let p of parts) {
    // 한 블록 안에 <style data-skin> … </style>로 감싼 부분은 모양(CSS)으로 떼어 냄
    p = p.replace(/<style[^>]*\bdata-skin\b[^>]*>([\s\S]*?)<\/style>/gi, (m, inner) => { css += (css ? '\n' : '') + inner.trim(); return ''; }).trim();
    if (!p) continue;
    // <style>만 있고 그 안이 카드 · 말풍선 꾸밈이면 모양(CSS)
    const onlyStyle = /<style[^>]*>[\s\S]*<\/style>/i.test(p) && !p.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '').replace(/<!--[\s\S]*?-->/g, '').trim();
    const inner = [...p.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n');
    if (looksLikeHtmlBg(p) || /ninining-safe/.test(p)) html += (html ? '\n' : '') + p;
    else if (onlyStyle && /\.(card|bubble|msg|narr|name|avatar)\b/.test(inner)) css += (css ? '\n' : '') + inner.trim();
    else if (/<[a-z][\s\S]*>/i.test(p)) html += (html ? '\n' : '') + p;
    else if (/[^{}]+\{[^}]*:[^}]*\}/.test(p)) css += (css ? '\n' : '') + p;
  }
  return { html, css };
}
function applyMySkinParts({ html, css }) {
  commit();
  if (html) { dropBgChars(); state.bgRef = ''; state.bgHtml = html; syncHtmlEditor(); htmlBg.cache.clear(); }
  if (css) { state.skin = css; $('#skin-css').value = css; applySkin(); }
  changed(); commit();
}
// 입력 · 단계 상태는 다시 그려도(되돌리기 등) 남도록 밖에 둠
const mySkinUi = { kind: 'both', theme: '', colors: '', objects: '', links: '', done: {}, paste: '' };
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch (e) { /* 아래 방법으로 */ }
  const ta = h('textarea', { style: 'position:fixed;left:-9999px;top:0' }, t);
  document.body.append(ta); ta.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
  ta.remove(); return ok;
}
function buildAiHelp() {
  const pane = $('[data-pane="skin"].pane');
  if (!pane) return;
  const old = $('#ai-skin-help');
  const o = mySkinUi;
  const nums = {};
  const markDone = (n) => { o.done[n] = true; if (nums[n]) { nums[n].textContent = '✓'; nums[n].classList.add('done'); } };
  const num = (n) => (nums[n] = h('span', { class: 'my-num' + (o.done[n] ? ' done' : '') }, o.done[n] ? '✓' : n));
  const field = (k, label, ph, area) => h('label', { class: 'ai-field' }, h('span', {}, label),
    h(area ? 'textarea' : 'input', { class: 'input', ...(area ? { rows: 2 } : { type: 'text' }), value: o[k], placeholder: ph, oninput: (e) => { o[k] = e.target.value; } }));
  // ① 테마 입력하기 → 복사하면 접고 2번으로
  let step1;
  const copy = h('button', { type: 'button', class: 'btn btn-primary btn-block', onclick: async () => {
    if (!(await copyText(aiSkinPrompt(o)))) { toast('복사하지 못했어요. 다시 눌러 주세요'); return; }
    toast('프롬프트 복사 완료');
    markDone(1);
    step1.open = false;
    paste.focus({ preventScroll: true });
    paste.scrollIntoView({ block: 'center', behavior: 'smooth' });
  } }, '프롬프트 복사');
  // ② 붙여 넣기: 칸 하나 · 무엇이 들어 있는지 바로 알려 주고 자동으로 나눠 넣음
  const paste = h('textarea', { class: 'input my-paste', rows: 4, placeholder: 'AI가 준 답을 그대로 붙여 넣어요 (설명 · 코드 여러 개가 섞여 있어도 돼요)', spellcheck: 'false' }, o.paste);
  const found = h('p', { class: 'my-found' });
  const result = h('p', { class: 'my-result', hidden: true });
  const applyBtn = h('button', { type: 'button', class: 'btn btn-primary btn-block', disabled: true }, '적용하기');
  const check = () => {
    o.paste = paste.value;
    const parts = splitSkinCode(paste.value);
    const has = !!(parts.html || parts.css);
    applyBtn.disabled = !has;
    found.className = 'my-found' + (paste.value.trim() && !has ? ' bad' : '');
    found.textContent = !paste.value.trim() ? '' : !has ? '코드를 찾지 못했어요. AI가 준 답을 그대로 붙여 넣어 주세요.'
      : `찾았어요: ${[parts.html ? '배경 · 테두리' : null, parts.css ? '말풍선 · 글 모양 · 제목 꾸밈' : null].filter(Boolean).join(' + ')}`
        + (parts.html && !/ninining-safe/.test(parts.html) ? ' · 글 자리 표시가 없어서 글이 테두리와 겹칠 수 있어요' : '');
    return parts;
  };
  paste.addEventListener('input', check);
  applyBtn.addEventListener('click', () => {
    const parts = check();
    if (!parts.html && !parts.css) return;
    applyMySkinParts(parts);
    markDone(2);
    result.hidden = false;
    result.textContent = [parts.html ? '✓ 배경 · 테두리를 넣었어요' : null, parts.css ? '✓ 말풍선 · 글 모양을 넣었어요' : null].filter(Boolean).join('   ');
    if (!nameIn.value.trim() && o.theme.trim()) nameIn.value = o.theme.trim().split(/[,，·]/)[0].trim().slice(0, 24);
    toast('적용했어요 · 마음에 들면 3번에서 저장해 두세요', { label: '되돌리기', fn: undo });
  });
  // ③ 저장
  const nameIn = h('input', { type: 'text', class: 'input', placeholder: '스킨 이름 (예: 겨울밤 기차역)', maxlength: 24 });
  const list = h('div', { class: 'chip-row my-list' });
  const paintList = () => {
    const mine = state.mySkins || [];
    list.replaceChildren(...(mine.length ? mine.map((m) => h('span', { class: 'my-chip' },
      h('button', { type: 'button', class: 'chip', title: [m.html ? '배경' : null, m.css ? '모양' : null].filter(Boolean).join(' + '), onclick: () => { applyMySkinParts(m); toast(`‘${m.name}’ 스킨을 적용했어요`, { label: '되돌리기', fn: undo }); } }, m.name),
      h('button', { type: 'button', class: 'my-del', title: '지우기', 'aria-label': `${m.name} 지우기`, onclick: () => {
        commit(); state.mySkins = (state.mySkins || []).filter((x) => x.id !== m.id); changed(); commit(); buildSkin(); paintList();
        toast(`‘${m.name}’을(를) 지웠어요`, { label: '되돌리기', fn: undo });
      } }, '×'))) : [h('small', { class: 'my-empty' }, '아직 저장한 스킨이 없어요')]));
  };
  const saveBtn = h('button', { type: 'button', class: 'btn btn-sm', onclick: () => {
    const html = state.bgRef ? '' : (state.bgHtml || '').trim(), css = (state.skin || '').trim();
    if (!html && !css) { toast('저장할 스킨이 없어요. 2번에서 먼저 적용해 주세요'); return; }
    const name = nameIn.value.trim() || `내 스킨 ${(state.mySkins || []).length + 1}`;
    const same = (state.mySkins || []).some((x) => x.name === name);
    commit();
    state.mySkins = [...(state.mySkins || []).filter((x) => x.name !== name), { id: Date.now().toString(36), name, html, css }];
    changed(); commit(); nameIn.value = ''; buildSkin(); paintList(); markDone(3);
    toast(same ? `‘${name}’을(를) 새로 덮어 저장했어요` : `‘${name}’을(를) 내 스킨에 저장했어요 · 배경 · 모양 목록에도 나와요`);
  } }, '내 스킨으로 저장');
  nameIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') saveBtn.click(); });
  const step = (n, title, sub, ...kids) => h('div', { class: 'my-step' },
    h('div', { class: 'my-step-head' }, num(n), h('div', {}, h('b', {}, title), sub ? h('small', {}, sub) : null)), ...kids);
  step1 = h('details', { class: 'my-step my-step-fold', open: !o.done[1] },
    h('summary', { class: 'my-step-head' }, num(1),
      h('div', {}, h('b', {}, '테마 입력하기'), h('small', {}, '테마랑 넣고 싶은 아이콘을 적고 프롬프트를 복사해요')),
      h('span', { class: 'my-fold', 'aria-hidden': 'true', html: icon('down') })),
    h('div', { class: 'ai-body' },
      h('div', { class: 'ai-label' }, '무엇을 만들까요?'),
      segEl([['both', '둘 다'], ['bg', '배경 · 테두리'], ['css', '말풍선 · 글 모양']], o.kind, (v) => { o.kind = v; }, true),
      field('theme', '테마 · 분위기', '예) 겨울밤 기차역, 따뜻한 노란 조명, 레트로 감성', true),
      field('colors', '주요 색', '예) 남색 · 크림색 · 금색 포인트'),
      field('objects', '넣고 싶은 오브제 · 아이콘', '예) 눈송이, 기차표, 작은 별 — 모서리에만 작게', true),
      field('links', '이미지 링크 (선택)', '쓰고 싶은 아이콘 · 사진 주소를 한 줄에 하나씩 · 없으면 AI가 직접 그려요', true),
      copy,
      h('p', { class: 'ai-tip' }, '복사한 프롬프트를 AI에게 보내요. 클로드와 제미나이가 가장 잘 만들어줘요.')));
  const box = h('details', { class: 'my-skin', id: 'ai-skin-help', open: uiState.mySkinOpen === true, ontoggle: (e) => { uiState.mySkinOpen = e.target.open; saveUi(); } },
    h('summary', { class: 'my-title' },
      h('div', {}, h('b', {}, '내 스킨 만들기'), h('small', {}, 'AI에게 부탁해서 나만의 배경 · 말풍선 모양을 만들어요')),
      h('span', { class: 'my-fold', 'aria-hidden': 'true', html: icon('down') })),
    step1,
    step('2', '붙여 넣기', '배경인지 모양인지 알아서 나눠 넣어요', paste, found, applyBtn, result,
      h('p', { class: 'ai-tip' }, '글이 테두리와 겹치면 아래 ‘글 자리 여백 직접 맞추기’로 바로 맞출 수도 있어요.')),
    step('3', '저장', '저장하면 배경 · 모양 목록에도 ‘내 스킨’으로 나와요', h('div', { class: 'my-save' }, nameIn, saveBtn), list));
  paintList();
  check();
  if (old) old.replaceWith(box);
  else {
    const head = $('.pane-head', pane);
    if (head) head.after(box); else pane.prepend(box);
  }
}

/* HTML 배경: 글 자리 여백 직접 맞추기 (글이 테두리 · 장식과 겹칠 때) */
let padGuideTimer;
function showPadGuide() {
  $('#stage').classList.add('show-pad');
  clearTimeout(padGuideTimer);
  padGuideTimer = setTimeout(() => $('#stage').classList.remove('show-pad'), 2200);
}
function buildBgPad() {
  let wrap = $('#bg-pad');
  if (!wrap) { wrap = h('div', { id: 'bg-pad', class: 'bg-pad' }); $('#html-bg-status').after(wrap); }
  // 되돌리기 · 프리셋으로 설정이 통째로 바뀌어도 늘 지금 값을 고치도록 매번 state에서 읽음
  const cur = () => (state.bgPad = { on: false, t: 40, r: 40, b: 40, l: 40, ...(state.bgPad || {}) });
  const P = cur();
  const sw = h('input', { type: 'checkbox', class: 'switch', role: 'switch', checked: P.on, onchange: (e) => {
    if (e.target.checked) {
      // 지금 보이는 글 자리에서 시작
      const c = $('#stage .card');
      if (c) { const cs = getComputedStyle(c); Object.assign(cur(), { t: Math.round(parseFloat(cs.paddingTop)), r: Math.round(parseFloat(cs.paddingRight)), b: Math.round(parseFloat(cs.paddingBottom)), l: Math.round(parseFloat(cs.paddingLeft)) }); }
    }
    cur().on = e.target.checked; changed(); buildBgPad(); showPadGuide();
  } });
  const slider = (k, label) => {
    const out = h('output', {}, `${P[k]}px`);
    const sl = h('input', { type: 'range', class: 'slider', min: 0, max: 260, step: 2, value: P[k], 'aria-label': `글 자리 ${label}` });
    const pct = (v) => `${(v / 260) * 100}%`;
    sl.style.setProperty('--p', pct(P[k]));
    sl.addEventListener('input', () => { cur()[k] = +sl.value; out.textContent = `${sl.value}px`; sl.style.setProperty('--p', pct(sl.value)); changed(); showPadGuide(); });
    return h('div', { class: 'bg-pad-row' }, h('div', { class: 'pop-label row-top' }, label, out), sl);
  };
  const ownSw = h('input', { type: 'checkbox', class: 'switch', role: 'switch', checked: !!state.bgOwnText, onchange: (e) => { state.bgOwnText = e.target.checked; htmlBg.cache.clear(); changed(); } });
  wrap.replaceChildren(...[
    h('label', { class: 'row', id: 'bg-own-row', hidden: !bgOwnTextNeeded() }, labelEl('제목 · 출처는 발췌기에서 넣기', '이 배경 코드에 제목 · 출처가 그려져 있어요. 켜면 꾸미기 › 서체의 글꼴 · 크기 · 정렬로 바꿔 보여요'), ownSw),
    h('label', { class: 'row' }, labelEl('글 자리 여백 직접 맞추기', '글이 테두리 · 장식과 겹칠 때 위 · 아래 · 양옆 여백을 따로 맞춰요'), sw),
    P.on ? h('div', { class: 'bg-pad-grid' }, slider('t', '위'), slider('b', '아래'), slider('l', '왼쪽'), slider('r', '오른쪽')) : null].filter(Boolean));
}

/* 스킨 */
function buildSkin() {
  const row = $('#skin-presets');
  row.innerHTML = '';
  const chip = (label, css) => row.append(h('button', {
    type: 'button', class: 'chip',
    onclick: () => {
      state.skin = css;
      $('#skin-css').value = css;
      applySkin();
      changed();
      toast(css ? `‘${label}’ 스킨을 적용했어요` : '스킨을 비웠어요', { label: '되돌리기', fn: undo });
    },
  }, label));
  chip('없음', '');
  (state.mySkins || []).filter((m) => m.css).forEach((m) => row.append(h('button', { type: 'button', class: 'chip', onclick: () => { applyMySkinParts({ css: m.css, html: '' }); toast(`‘${m.name}’ 모양을 적용했어요`, { label: '되돌리기', fn: undo }); } }, m.name, h('small', { class: 'chip-tag' }, '내 스킨'))));
  for (const s of Object.values(SKINS)) {
    // 글꼴 · 색까지 정해야 제 모양이 나오는 스킨(예: 고전 RPG)은 템플릿 전체를 적용
    const tpl = TEMPLATES.find((t) => t.own && t.skin === s.css);
    if (tpl) row.append(h('button', { type: 'button', class: 'chip', onclick: () => { applyTemplate(tpl); toast(`‘${s.name}’ 스킨을 적용했어요 · 글꼴 · 색도 함께 바꿨어요`, { label: '되돌리기', fn: undo }); } }, s.name));
    else chip(s.name, s.css);
  }
  const hrow = $('#html-presets');
  hrow.innerHTML = '';
  HTML_BG_PRESETS.forEach((bp) => hrow.append(h('button', {
    type: 'button', class: 'chip', 'data-name': bp.name,
    onclick: async () => {
      try {
        await loadBgRef(bp.file);
        commit();
        if (state.bgRef !== bp.file) dropBgChars();
        state.bgRef = bp.file;
        state.bgHtml = '';
        syncHtmlEditor();
        // 이 배경의 기본 캐릭터 등록 (기본 모양: 하얀 배경 · 검은 글씨 · 하얀 테두리 · 왼쪽, 이미 있는 이름은 건너뜀)
        // 프로필 사진이 있으면 받아서 넣음 (이미 있는 캐릭터도 사진이 비어 있으면 채움)
        const list = (bp.chars || []).map((c) => (typeof c === 'string' ? { name: c } : c));
        const photos = {};
        await Promise.all(list.filter((c) => c.avatar).map(async (c) => {
          try { photos[c.name] = await readFileAsDataURL(await (await fetch(c.avatar)).blob()); } catch (err) { /* 사진 없이 */ }
        }));
        const added = [];
        const base = Date.now().toString(36);
        list.forEach(({ name, style }, i) => {
          const ex = findChar(name);
          if (ex) { if (!ex.avatar && photos[name]) ex.avatar = photos[name]; return; }
          state.chars.push({ id: `p${base}${i}`, name, avatar: photos[name] || '', side: 'left', homeSide: 'left', shape: '', custom: true, bg: '#ffffff', color: '#222222', border: '#ffffff', ...(bp.charStyle || {}), ...(style || {}) });
          added.push(name);
        });
        if (bp.avatars) state.bubble.avatar = true;
        // 다른 등록 배경이 채워 둔 출처(예: 생존 게임)는 그 배경을 벗어나면 비움
        if (!('credit' in bp) && HTML_BG_PRESETS.some((x) => x !== bp && x.credit && x.credit === state.credit)) { state.credit = ''; state.creator = ''; }
        if (bp.clearCredit) { state.credit = ''; state.creator = ''; }
        if ('credit' in bp) { state.credit = bp.credit; state.creator = bp.creator || ''; }
        if (bp.creator && !('credit' in bp)) state.creator = bp.creator;
        else if (HTML_BG_PRESETS.some((x) => x !== bp && x.creator && !('credit' in x) && x.creator === state.creator)) state.creator = '';
        if (bp.scene) for (const k of Object.keys(bp.scene)) if (!String(state.scene[k] ?? '').trim()) state.scene[k] = bp.scene[k];
        if (bp.canvas) Object.assign(state.canvas, copyState(bp.canvas)); // 예: 내용 길이에 맞춰 카드 높이
        if (bp.accord) Object.assign(state.accord, copyState(bp.accord));
        // 소제목: 비었거나 다른 배경의 기본 소제목 그대로면 이 배경의 기본 소제목으로
        if (bp.sub != null && (!String(state.subtitle || '').trim() || HTML_BG_PRESETS.some((x) => x.sub && x.sub === state.subtitle))) state.subtitle = bp.sub;
        // 다른 등록 배경이 바꿔 둔 색(예: 다크 모드)이 그대로면 기본값으로 되돌린 뒤, 이 배경의 색을 씀
        HTML_BG_PRESETS.forEach((x) => {
          if (x === bp || !x.set) return;
          for (const [k, o] of Object.entries(x.set)) {
            const cur = pathObj(state, k), def = pathObj(DEFAULTS, k);
            if (!cur || !def) continue;
            for (const [kk, v] of Object.entries(o)) if (cur[kk] === v) cur[kk] = def[kk];
            // 새 메모가 따라가는 '직전 메모 모양'도 함께 되돌림
            if (k === 'typo.note' && o.color && cur.last && cur.last.color === o.color) cur.last.color = def.color;
          }
        });
        restoreSkinBubbles(bp);
        if (bp.bubbles) state.chars.forEach((c) => {
          if (!c.skinPrev) c.skinPrev = { custom: !!c.custom, bg: c.bg, color: c.color, border: c.border };
          Object.assign(c, { custom: true }, copyState(c.side === 'right' ? bp.bubbles.right : bp.bubbles.left));
        });
        if (bp.set) for (const [k, o] of Object.entries(bp.set)) {
          const cur = pathObj(state, k);
          if (!cur) continue;
          Object.assign(cur, copyState(o));
          if (k === 'typo.note' && o.color && cur.last) cur.last.color = o.color;
        }
        if (bp.parse) Object.assign(state.parse, copyState(bp.parse), { auto: true });
        if (bp.hompy) {
          const hp = state.hompy;
          for (const k of ['today', 'total', 'say']) if (!String(hp[k] ?? '').trim()) hp[k] = bp.hompy[k];
          if (!(hp.talk || []).some((t) => (t.text || '').trim())) hp.talk = copyState(bp.hompy.talk);
        }
        changed(); commit();
        buildChars(); buildFields(); buildQuickInsert(); syncHtmlEditor();
        { const hs = $('#fmt-bar .hl-sw'); if (hs) hs.style.background = state.typo.hl; }
        toast(`‘${bp.name}’ 스킨을 적용했어요${added.length ? ` · 캐릭터 ${added.length}명 등록` : ''}`, { label: '되돌리기', fn: undo }, 4200);
      } catch (e) { toast('배경을 불러오지 못했어요'); }
    },
  }, bp.name, bp.genre ? h('small', { class: 'chip-tag' }, '장르') : null)));
  (state.mySkins || []).filter((m) => m.html).forEach((m) => hrow.append(h('button', { type: 'button', class: 'chip', onclick: () => { applyMySkinParts({ html: m.html, css: '' }); toast(`‘${m.name}’ 배경을 적용했어요`, { label: '되돌리기', fn: undo }); } }, m.name, h('small', { class: 'chip-tag' }, '내 스킨'))));
  $('#skin-css').value = state.skin;
  syncHtmlEditor();
  setHtmlStatus(htmlBg.status);
}
/* 스킨이 칠해 둔 인물 말풍선: 손대지 않았으면 원래 색으로 (직접 바꾼 인물은 그대로 두고 기억만 지움) */
function restoreSkinBubbles(next) {
  const pals = HTML_BG_PRESETS.filter((x) => x.bubbles).flatMap((x) => [x.bubbles.left, x.bubbles.right]);
  state.chars.forEach((c) => {
    if (!c.skinPrev) return;
    const untouched = pals.some((pl) => ['bg', 'color', 'border'].every((k) => c[k] === pl[k]));
    if (untouched && next && next.bubbles) return; // 다음 스킨이 다시 칠함 · 원래 색은 계속 기억
    if (untouched) Object.assign(c, c.skinPrev);
    delete c.skinPrev;
  });
}
/* 등록 배경을 해제하거나 다른 배경으로 바꾸면 그 배경이 넣어 준 등장인물을 지움 (직접 만든 캐릭터는 그대로) */
function dropBgChars() {
  restoreSkinBubbles(null);
  if (HTML_BG_PRESETS.some((x) => x.sub && x.sub === state.subtitle)) state.subtitle = '';
  const bp = state.bgRef && HTML_BG_PRESETS.find((x) => x.file === state.bgRef);
  if (!bp || !bp.chars) return 0;
  const names = new Set(bp.chars.map((c) => (typeof c === 'string' ? c : c.name)));
  const before = state.chars.length;
  state.chars = state.chars.filter((c) => !(names.has(c.name) && /^p/.test(c.id || '')));
  return before - state.chars.length;
}
// 등록된 배경을 쓰는 중이면 코드 칸 대신 이름 카드를 보여 줌
function syncHtmlEditor() {
  const ico = $('.html-ref-ico');
  if (ico && !ico.firstElementChild) ico.innerHTML = icon('image');
  const card = $('#html-ref');
  const ta = $('#html-bg');
  // 같은 파일을 쓰는 배경(ACCORD · ACCORD 다크)은 모드로 구분
  const same = HTML_BG_PRESETS.filter((x) => x.file === state.bgRef);
  const bp = state.bgRef && (same.find((x) => !x.accord || !!x.accord.dark === !!(state.accord || {}).dark) || same[0]);
  ta.closest('.code-card').hidden = !!state.bgRef;
  card.hidden = !state.bgRef;
  if (state.bgRef) $('#html-ref-name').textContent = bp ? bp.name : '등록된 배경';
  else if (ta.value !== (state.bgHtml || '')) ta.value = state.bgHtml || '';
  $$('#html-presets .chip').forEach((c) => c.classList.toggle('on', !!bp && c.dataset.name === bp.name));
}
let skinTimer;
$('#skin-css').addEventListener('input', (e) => {
  state.skin = e.target.value;
  clearTimeout(skinTimer);
  skinTimer = setTimeout(() => {
    // 배경 코드(body 규칙 · 장식 HTML)는 HTML 배경으로 옮겨서 그림
    if (looksLikeHtmlBg(state.skin)) {
      state.bgHtml = state.skin;
      state.bgRef = '';
      state.skin = '';
      $('#skin-css').value = '';
      syncHtmlEditor();
      toast('배경용 HTML 코드라서 ‘HTML 배경’ 칸으로 옮겨 적용했어요', { label: '되돌리기', fn: undo }, 3600);
    }
    applySkin(); changed();
  }, 250);
});
let htmlTimer;
$('#html-bg').addEventListener('input', (e) => {
  state.bgHtml = e.target.value;
  clearTimeout(htmlTimer);
  htmlTimer = setTimeout(changed, 300);
});
$('#btn-html-example').addEventListener('click', () => {
  if ((state.bgRef || state.bgHtml.trim()) && !confirm('지금 HTML 배경을 예시로 바꿀까요?')) return;
  dropBgChars();
  state.bgRef = '';
  state.bgHtml = `<style>
  body { background: linear-gradient(160deg, #fdf6ec, #f3e7d9); }
  .frame { position: absolute; inset: 14px; border: 1.5px solid rgba(120, 90, 60, .35); border-radius: 18px; }
  .star { position: absolute; font-size: 22px; color: #e7b84a; }
</style>
<div class="frame"></div>
<div class="star" style="top: 22px; right: 28px;" data-layer="top">★</div>`;
  syncHtmlEditor();
  changed();
});
$('#btn-html-ref-clear').addEventListener('click', () => $('#btn-html-clear').click());
$('#btn-html-clear').addEventListener('click', () => {
  if (!state.bgRef && !state.bgHtml.trim()) return;
  commit();
  const gone = dropBgChars();
  state.bgHtml = '';
  state.bgRef = '';
  syncHtmlEditor();
  changed(); commit();
  if (gone) { buildChars(); buildFields(); buildQuickInsert(); }
  toast(`HTML 배경을 비웠어요${gone ? ` · 배경 등장인물 ${gone}명도 지웠어요` : ''}`, { label: '되돌리기', fn: undo });
});
const CSS_EXAMPLE = `/* 예시: 바탕 · 글자 색과 오른쪽 말풍선 색 바꾸기 */
.card { --card-bg: #1d2230; --text-color: #eef0f5; --title-color: #ffffff; }
.msg-right .bubble { --b-bg: #ffe14d; --b-color: #222222; --b-border: #ffe14d; }`;
$('#btn-css-example').addEventListener('click', () => {
  if (state.skin.trim() && !confirm('지금 CSS 스킨을 예시로 바꿀까요?')) return;
  commit(); state.skin = CSS_EXAMPLE; $('#skin-css').value = CSS_EXAMPLE; applySkin(); changed(); commit();
  toast('CSS 스킨 예시를 넣었어요', { label: '되돌리기', fn: undo });
});
$('#btn-css-clear').addEventListener('click', () => {
  if (!state.skin.trim()) return;
  commit(); state.skin = ''; $('#skin-css').value = ''; applySkin(); changed(); commit();
  toast('CSS 스킨을 비웠어요', { label: '되돌리기', fn: undo });
});
$('#skin-css').addEventListener('keydown', (e) => {
  if (e.key === 'Tab' && !e.shiftKey) {
    e.preventDefault();
    e.target.setRangeText('  ', e.target.selectionStart, e.target.selectionEnd, 'end');
    e.target.dispatchEvent(new Event('input'));
  }
});

/* =========================================================
   이미지 저장 (사용한 글자의 웹폰트만 골라 넣어 빠르게)
   ========================================================= */
const fontDataCache = new Map();
function fetchAsDataURL(url) {
  if (!fontDataCache.has(url)) {
    fontDataCache.set(url, fetch(url).then((r) => {
      if (!r.ok) throw new Error(r.status);
      return r.blob();
    }).then(readFileAsDataURL).catch(() => null));
  }
  return fontDataCache.get(url);
}

function collectFontRules(sheet, base, out) {
  let rules;
  try { rules = sheet.cssRules; } catch (e) { return; }
  if (!rules) return;
  for (const r of rules) {
    if (r.type === CSSRule.FONT_FACE_RULE) out.push({ rule: r, base });
    else if (r.type === CSSRule.IMPORT_RULE && r.styleSheet) collectFontRules(r.styleSheet, r.styleSheet.href || base, out);
    else if (r.cssRules) collectFontRules(r, base, out);
  }
}

function parseRanges(str) {
  return str.split(',').map((s) => {
    s = s.trim().replace(/^u\+/i, '');
    if (s.includes('?')) return [parseInt(s.replace(/\?/g, '0'), 16), parseInt(s.replace(/\?/g, 'F'), 16)];
    const [a, b] = s.split('-');
    return [parseInt(a, 16), parseInt(b || a, 16)];
  });
}

const unquote = (s) => s.trim().replace(/^["']|["']$/g, '').toLowerCase();

async function buildFontEmbedCSS(cards) {
  const families = new Set();
  const weights = new Set();
  const codes = new Set([32]);
  for (const card of cards) {
    for (const el of [card, ...card.querySelectorAll('*')]) {
      const cs = getComputedStyle(el);
      cs.fontFamily.split(',').forEach((f) => families.add(unquote(f)));
      weights.add(Math.round(parseInt(cs.fontWeight, 10) / 100) * 100 || 400);
    }
    for (const ch of card.textContent) codes.add(ch.codePointAt(0));
  }
  const codeList = [...codes];

  const all = [];
  for (const sheet of document.styleSheets) collectFontRules(sheet, sheet.href || location.href, all);

  const byFamily = new Map();
  for (const item of all) {
    const st = item.rule.style;
    const fam = unquote(st.getPropertyValue('font-family'));
    if (!families.has(fam)) continue;
    const ur = st.getPropertyValue('unicode-range');
    if (ur) {
      const ranges = parseRanges(ur);
      if (!codeList.some((c) => ranges.some(([a, b]) => c >= a && c <= b))) continue;
    }
    if (!byFamily.has(fam)) byFamily.set(fam, []);
    byFamily.get(fam).push(item);
  }

  const chosen = [];
  for (const items of byFamily.values()) {
    const matchW = items.filter(({ rule }) => {
      const w = rule.style.getPropertyValue('font-weight').trim() || '400';
      const [lo, hi] = w.split(/\s+/).map((x) => (x === 'normal' ? 400 : x === 'bold' ? 700 : +x));
      return [...weights].some((u) => (hi ? u >= lo && u <= hi : u === lo));
    });
    chosen.push(...(matchW.length ? matchW : items));
  }

  const parts = await Promise.all(chosen.map(async ({ rule, base }) => {
    const st = rule.style;
    const m = st.getPropertyValue('src').match(/url\(\s*["']?([^"')]+)["']?\s*\)/);
    if (!m) return '';
    const url = new URL(m[1], base).href;
    const data = url.startsWith('data:') ? url : await fetchAsDataURL(url);
    if (!data) return '';
    const fmtName = /\.woff2(\?|$)/.test(url) ? 'woff2' : /\.woff(\?|$)/.test(url) ? 'woff' : /\.otf(\?|$)/.test(url) ? 'opentype' : 'truetype';
    const props = ['font-family', 'font-weight', 'font-style', 'font-stretch', 'unicode-range', 'font-display']
      .map((p) => [p, st.getPropertyValue(p)]).filter(([, v]) => v).map(([p, v]) => `${p}:${v};`).join('');
    return `@font-face{${props}src:url(${data}) format("${fmtName}");}`;
  }));
  return parts.join('\n') || '/* no web fonts */';
}

/* 미리보기의 줄바꿈 위치를 그대로 고정 (이미지 변환기는 글자 폭을 미세하게 다르게 계산하므로) */
function freezeLines(E, scale) {
  const cs = getComputedStyle(E);
  const lh = (parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.4) * scale;
  const walker = document.createTreeWalker(E, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentElement && n.parentElement.closest('.anno-n') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  const r = document.createRange();
  const breaks = [];
  let prevTop = null, node;
  while ((node = walker.nextNode())) {
    const t = node.data;
    for (let i = 0; i < t.length; i++) {
      if (t[i] === ' ' || t[i] === '\n' || t[i] === '\t') continue;
      r.setStart(node, i); r.setEnd(node, i + 1);
      // 줄의 첫 글자는 브라우저에 따라 '윗줄 끝의 폭 0 자리'를 함께 돌려주므로, 폭이 있는 실제 글자 자리를 씀
      const rects = [...r.getClientRects()];
      const rc = rects.filter((x) => x.width > 0.5).pop() || rects[rects.length - 1];
      if (!rc) continue;
      // 아래 줄로 내려가거나, 여러 단 배치에서 다음 단 맨 위로 올라가면 새 줄
      if (prevTop !== null && Math.abs(rc.top - prevTop) > lh * 0.5) breaks.push([node, i]);
      prevTop = rc.top;
    }
  }
  if (!breaks.length) return;
  const frags = [];
  for (let k = breaks.length - 1; k >= 0; k--) {
    r.setStart(breaks[k][0], breaks[k][1]);
    r.setEnd(E, E.childNodes.length);
    frags.unshift(r.extractContents());
  }
  const first = document.createDocumentFragment();
  while (E.firstChild) first.appendChild(E.firstChild);
  frags.unshift(first);
  const justify = cs.textAlign === 'justify';
  frags.forEach((frag, i) => {
    const ln = document.createElement('span');
    ln.appendChild(frag);
    ln.style.cssText = `display:block;white-space:pre;text-indent:${i === 0 ? cs.textIndent : '0'};text-align-last:${justify && i < frags.length - 1 ? 'justify' : 'auto'}`;
    const texts = [];
    const w = document.createTreeWalker(ln, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) texts.push(w.currentNode);
    if (texts.length) {
      const last = texts[texts.length - 1];
      last.data = last.data.replace(/[ \t\n]+$/, '');
      if (i > 0) texts[0].data = texts[0].data.replace(/^[ \t\n]+/, '');
    }
    E.appendChild(ln);
  });
}

/* HTML 배경 그림을 저장 배율 그대로 PNG로 바꿔 둠 (SVG 그림이 한 번 더 확대되며 흐려지는 것 방지) */
/* 저장 직전: 지금 카드 크기에 맞는 HTML 배경을 기다리지 않고 바로 만들어 끼움 (미리보기의 늦은 그리기와 상관없이) */
async function ensureHtmlBg(cards) {
  const code = bgCode().trim();
  if (!code) return;
  const hasTop = /data-layer\s*=\s*["']?top/i.test(code);
  for (const card of cards) {
    const w = card.offsetWidth, hgt = card.offsetHeight;
    const bg = card.querySelector('.card-htmlbg'), top = card.querySelector('.card-htmltop');
    try {
      const [base, upper] = await Promise.all([htmlBgURL(w, hgt, 'base'), hasTop ? htmlBgURL(w, hgt, 'top') : null]);
      if (bg) { bg.src = base; bg.hidden = false; await bg.decode().catch(() => {}); }
      if (top) {
        if (upper) { top.src = upper; top.hidden = false; await top.decode().catch(() => {}); } else { top.hidden = true; top.removeAttribute('src'); }
      }
    } catch (e) { console.warn(e); }
  }
}
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));
/* HTML 배경(SVG 그림)을 보통 그림(PNG)으로 바꿔 둠.
   브라우저가 SVG 안의 글꼴 · 그림을 늦게 칠하면 처음 그린 결과가 비어 있을 수 있어서, 비었으면 잠깐 기다렸다 다시 그림 */
async function rasterizeHtmlLayers(card) {
  const sc = state.canvas.scale;
  const html = fillBgTokens(bgCode());
  let mode = 'zoom'; // zoom: 저장 크기로 그린 SVG를 1:1로 · plain: 카드 크기 SVG를 캔버스에서 키움 (사파리 대비)
  for (const img of card.querySelectorAll('.card-htmlbg, .card-htmltop')) {
    if (!img.getAttribute('src') || img.hidden || img.src.startsWith('data:image/png')) continue;
    try {
      const w = card.offsetWidth, hgt = card.offsetHeight;
      const isBase = img.classList.contains('card-htmlbg');
      const cv = document.createElement('canvas');
      cv.width = Math.round(w * sc); cv.height = Math.round(hgt * sc);
      const g = cv.getContext('2d', { willReadFrequently: true });
      const draw = async (m) => {
        const im = new Image();
        im.src = await buildHtmlBgURL(html, w, hgt, isBase ? 'base' : 'top', m === 'zoom' ? sc : 1);
        await im.decode();
        for (let tryN = 0; tryN < 4; tryN++) {
          g.clearRect(0, 0, cv.width, cv.height);
          if (m === 'zoom') g.drawImage(im, 0, 0); else g.drawImage(im, 0, 0, cv.width, cv.height);
          if (!isBase || !looksBlank(g, cv.width, cv.height)) break;
          await nextFrame(); await new Promise((r) => setTimeout(r, 80 * (tryN + 1)));
        }
      };
      await draw(mode);
      // 배경이 왼쪽 위에만 작게 그려졌으면(크기 맞춤 실패) 다른 방식으로 다시
      if (isBase && mode === 'zoom' && cornerEmpty(g, cv.width, cv.height)) { mode = 'plain'; await draw(mode); }
      img.src = cv.toDataURL('image/png');
      await img.decode().catch(() => {});
    } catch (e) { /* 브라우저가 막으면 원래 그림 그대로 */ }
  }
}
function cornerEmpty(g, w, h) {
  try {
    const a = (x, y) => g.getImageData(Math.floor(w * x), Math.floor(h * y), 1, 1).data[3];
    return a(0.03, 0.03) > 8 && a(0.97, 0.97) < 8 && a(0.97, 0.5) < 8;
  } catch (e) { return false; }
}
// 아래층 배경이 거의 투명하면 아직 칠해지지 않은 것으로 봄
function looksBlank(g, w, h) {
  try {
    const pts = [[0.5, 0.5], [0.1, 0.1], [0.9, 0.1], [0.1, 0.9], [0.9, 0.9], [0.5, 0.05], [0.05, 0.5]];
    return pts.every(([x, y]) => g.getImageData(Math.floor(w * x), Math.floor(h * y), 1, 1).data[3] < 8);
  } catch (e) { return false; }
}

/* 이미지 변환 도구는 첫 화면에 필요 없으니 나중에 불러옴 (화면이 뜬 뒤 한가할 때 미리 받아 둠) */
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

function cardToPng(card, fontCSS) {
  return htmlToImage.toPng(card, {
    width: card.offsetWidth,
    height: card.offsetHeight,
    pixelRatio: state.canvas.scale,
    style: { transform: 'none', position: 'static', left: '0', top: '0', boxShadow: 'none' },
    fontEmbedCSS: fontCSS,
    cacheBust: false,
    // 아직 그려지지 않은 그림(빈 src)은 건너뜀
    filter: (n) => !(n.tagName === 'IMG' && !n.getAttribute('src')) && !(n.classList && n.classList.contains('stk-ui')),
    // 불러오지 못한 외부 그림은 투명하게 두고 저장은 계속
    imagePlaceholder: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
  });
}

function download(url, name) {
  const a = h('a', { href: url, download: name });
  document.body.append(a);
  a.click();
  a.remove();
}

// 파일 이름: [발췌닝]날짜_페어명_로그제목_번호.png (화면 탭 '파일 이름'에서 설정)
// 아무것도 안 정하면 [발췌닝]날짜_카드 제목 (제목이 없으면 [발췌닝]날짜)
const cleanFilePart = (t) => (t || '').replace(/[\\/:*?"<>|\n\r\t]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 40).trim();
const titlePart = () => cleanFilePart(state.title);
let fileStamp = '';
const stampNow = () => {
  const d = new Date(), p = (n) => String(n).padStart(2, '0');
  fileStamp = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`;
};
stampNow();
function fileParts(i, n) {
  const f = state.file || {};
  const parts = [];
  if (f.date !== false) parts.push(fileStamp);
  const pair = cleanFilePart(f.pair);
  if (pair) parts.push(pair);
  const title = cleanFilePart(f.title) || titlePart();
  if (title) parts.push(title);
  if (i != null && (f.number || n > 1)) parts.push(String(i + 1).padStart(2, '0'));
  const base = '[발췌닝]' + parts.join('_');
  return base || '발췌닝';
}
const fileBase = () => fileParts(null, 1);
const fileName = (i, n = lastImages.length) => `${fileParts(i, n)}.png`;

let busy = false;
/** 카드들을 PNG로 변환 (indices 없으면 전부). 끝나면 미리보기를 원래대로 */
async function makeImages(indices, onProgress) {
  if (!(await loadExporter())) throw new Error('exporter');
  closePop();
  selSticker = null; selInline = null;
  if (typeof imgBar !== 'undefined') imgBar.hidden = true;
  editingKey = null;
  // 아직 반영되지 않은 입력이 있으면 지금 반영하고, 최신 상태로 한 번 그린 뒤 그동안은 다시 그리지 않음
  if (srcTimer) { clearTimeout(srcTimer); srcTimer = null; if (state.text !== src.value) state.text = src.value; save(); }
  renderQueued = false;
  render();
  exporting = true;
  // 저장하는 동안은 미리보기용 테두리(마우스를 올린 말풍선 · 고르던 그림 등)가 그림에 찍히지 않게
  document.body.classList.add('exporting');
  try {
    await document.fonts.ready;
    await htmlBgReady;
    const all = $$('#stage .card');
    const cards = indices ? indices.map((i) => all[i]).filter(Boolean) : all;
    await ensureHtmlBg(cards);
    cards.forEach(unmarkTypos);
    // 저장 모드(맞춤법 표시 · 마우스 효과 등이 빠진 상태)에서 메모 자리를 다시 잡음 (미리보기 기준 자리가 글자와 겹치지 않게)
    cards.forEach((c) => { try { layoutMemos(c); } catch (e) { /* 그대로 둠 */ } });
    const fontCSS = await buildFontEmbedCSS(cards);
    for (const card of cards) await rasterizeHtmlLayers(card);
    return await makeImagesOf(cards, fontCSS, onProgress);
  } finally {
    exporting = false;
    document.body.classList.remove('exporting');
    renderAfterExport = false;
    render(); // 줄 고정을 풀고 원래 미리보기로
  }
}
async function makeImagesOf(cards, fontCSS, onProgress) {
  for (const card of cards) {
    card.querySelectorAll('.narr, .bubble, .card-title, .credit').forEach((el) => {
      if (el.querySelector('.wrap-float, .bimg-box, .tok-img')) return; // 이미지가 들어간 문단은 브라우저 배치 그대로
      // 제목의 소제목 줄은 따로 둠 (스킨이 배지처럼 꾸민 소제목이 줄 나누기에 잘려 빈 조각이 남지 않게)
      const sub = el.classList.contains('card-title') ? el.querySelector(':scope > .card-sub-line') : null;
      if (sub) sub.remove();
      // 줄을 고정하면 말풍선이 글자 폭에 딱 맞게 줄어 (오른쪽 말풍선은 글자가 오른쪽으로 밀려) 메모 · 꼬리 자리와 어긋남 → 지금 폭 그대로 붙잡음
      const w0 = getComputedStyle(el).width;
      if (w0 && w0 !== 'auto' && parseFloat(w0) > 0) el.style.width = w0;
      try { freezeLines(el, currentScale); } catch (e) { /* 원래 상태로 둠 */ }
      if (sub) el.append(sub);
    });
  }
  const out = [];
  for (let i = 0; i < cards.length; i++) {
    if (onProgress) onProgress(i, cards.length);
    out.push(await cardToPng(cards[i], fontCSS));
  }
  return out;
}

/* ---------- 저장 폴더 (Chrome · Edge 데스크톱) ---------- */
const idb = (() => {
  let dbp;
  const open = () => dbp || (dbp = new Promise((res, rej) => {
    const r = indexedDB.open('ninining', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  }));
  const tx = async (mode, fn) => {
    const db = await open();
    return new Promise((res, rej) => {
      const t = db.transaction('kv', mode);
      const q = fn(t.objectStore('kv'));
      t.oncomplete = () => res(q && q.result);
      t.onerror = () => rej(t.error);
    });
  };
  return {
    get: (k) => tx('readonly', (st) => st.get(k)).catch(() => undefined),
    set: (k, v) => tx('readwrite', (st) => st.put(v, k)),
    del: (k) => tx('readwrite', (st) => st.delete(k)),
    keys: () => tx('readonly', (st) => st.getAllKeys()).then((v) => v || []).catch(() => []),
  };
})();

const canPickFolder = typeof window.showDirectoryPicker === 'function' && !isMobile();
let dirHandle = null;

async function folderPermission(handle, ask) {
  const opts = { mode: 'readwrite' };
  try {
    if ((await handle.queryPermission(opts)) === 'granted') return true;
    if (!ask) return false;
    return (await handle.requestPermission(opts)) === 'granted';
  } catch (e) { return false; }
}
async function pickFolder() {
  try {
    const hnd = await window.showDirectoryPicker({ id: 'ninining', mode: 'readwrite', startIn: dirHandle || 'pictures' });
    dirHandle = hnd;
    await idb.set('dir', hnd).catch(() => {});
    updateFolderUI();
    toast(`이제 ‘${hnd.name}’ 폴더에 저장돼요`);
    return true;
  } catch (e) {
    if (e && e.name !== 'AbortError') toast('폴더를 열지 못했어요');
    return false;
  }
}
async function clearFolder() {
  dirHandle = null;
  await idb.del('dir').catch(() => {});
  updateFolderUI();
  toast('저장 폴더 지정을 해제했어요 · 다운로드 폴더로 저장돼요');
}
async function uniqueName(dir, name) {
  const dot = name.lastIndexOf('.');
  const base = name.slice(0, dot), ext = name.slice(dot);
  for (let n = 1; n < 1000; n++) {
    const candidate = n === 1 ? name : `${base} (${n})${ext}`;
    try { await dir.getFileHandle(candidate); } catch (e) { return candidate; }
  }
  return `${base}-${Date.now()}${ext}`;
}
async function saveToFolder(urls) {
  for (let i = 0; i < urls.length; i++) {
    const blob = await (await fetch(urls[i])).blob();
    const fh = await dirHandle.getFileHandle(await uniqueName(dirHandle, fileName(i)), { create: true });
    const w = await fh.createWritable();
    await w.write(blob);
    await w.close();
  }
  return urls.length;
}
function updateFolderUI() {
  const line = $('#folder-line');
  const menuItem = $('[data-act="folder"]');
  if (menuItem) {
    menuItem.hidden = !canPickFolder;
    menuItem.textContent = dirHandle ? `저장 폴더: ${dirHandle.name}` : '저장 폴더 지정…';
  }
  if (!line) return;
  line.hidden = !canPickFolder;
  line.innerHTML = '';
  if (!canPickFolder) return;
  if (dirHandle) {
    line.append(h('span', { class: 'folder-ico', html: icon('folder') }), h('span', {}, '저장 폴더 '), h('b', {}, dirHandle.name),
      h('button', { type: 'button', class: 'link-btn', onclick: pickFolder }, '변경'),
      h('button', { type: 'button', class: 'link-btn muted', onclick: clearFolder }, '해제'));
  } else {
    line.append(h('span', { class: 'folder-ico', html: icon('folder') }), h('span', {}, '다운로드 폴더에 저장돼요'),
      h('button', { type: 'button', class: 'link-btn', onclick: pickFolder }, '원하는 폴더 지정'));
  }
  $('#btn-folder-save').hidden = !canPickFolder;
  // 화면 탭 '저장 폴더'
  const row = $('#folder-row');
  if (row) {
    row.innerHTML = '';
    if (!canPickFolder) {
      row.append(h('div', { class: 'folder-now' }, h('span', { class: 'folder-ico', html: icon('folder') }),
        h('div', {}, h('b', {}, '다운로드 폴더'), h('small', {}, isMobile()
          ? '휴대폰에서는 저장할 때 뜨는 창에서 ‘이미지 저장’이나 ‘파일에 저장’을 골라요.'
          : '이 브라우저는 폴더 지정을 지원하지 않아요. PC의 크롬 · 엣지 · 웨일에서 원하는 폴더를 지정할 수 있어요.'))));
    } else {
      row.append(h('div', { class: 'folder-now' }, h('span', { class: 'folder-ico', html: icon('folder') }),
        h('div', {}, h('b', {}, dirHandle ? dirHandle.name : '다운로드 폴더'), h('small', {}, dirHandle ? '‘이미지 저장’을 누르면 이 폴더에 바로 저장돼요. 같은 이름이 있으면 (2)를 붙여요.' : '폴더를 지정하면 ‘이미지 저장’이 그 폴더에 바로 쌓여요.'))),
        h('div', { class: 'folder-actions' },
          h('button', { type: 'button', class: 'btn btn-sm', onclick: pickFolder }, dirHandle ? '폴더 바꾸기' : '폴더 지정'),
          dirHandle ? h('button', { type: 'button', class: 'link-btn muted', onclick: clearFolder }, '해제') : null));
    }
  }
}

let lastImages = [];
async function exportImages() {
  if (busy) return;
  if (!(await loadExporter())) { toast('이미지 변환 도구를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.'); return; }
  const btn = $('#btn-save');
  const label = $('.btn-label', btn);
  const orig = label.textContent;
  busy = true;
  btn.disabled = true;
  // 권한 요청은 클릭 직후에 해야 함
  const toFolder = dirHandle ? await folderPermission(dirHandle, true) : false;
  try {
    label.textContent = '만드는 중…';
    stampNow();
    lastImages = await makeImages(null, (i, n) => { if (n > 1) label.textContent = `${i + 1} / ${n}`; });
    if (toFolder) {
      const n = await saveToFolder(lastImages);
      toast(`‘${dirHandle.name}’ 폴더에 ${n}장 저장했어요`, { label: '미리보기', fn: showResult });
    } else showResult();
  } catch (err) {
    console.error(err);
    toast('이미지를 만들지 못했어요. 다시 시도해 주세요.', null, 3600);
  } finally {
    busy = false;
    btn.disabled = false;
    label.textContent = orig;
  }
}
$('#btn-save').addEventListener('click', exportImages);

/* ---------- 복사 ---------- */
const canCopyImage = !!(navigator.clipboard && window.ClipboardItem);
function copyPage(i) {
  if (!canCopyImage) { toast('이 브라우저는 이미지 복사를 지원하지 않아요'); return; }
  if (busy) return;
  busy = true;
  const total = $$('#stage .card').length;
  const blob = makeImages([i]).then(([u]) => fetch(u)).then((r) => r.blob());
  navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
    .then(() => toast(total > 1 ? `${i + 1}번째 장을 복사했어요` : '이미지를 복사했어요 · 붙여넣기 하세요'))
    .catch((e) => { console.error(e); toast('복사하지 못했어요'); })
    .finally(() => { busy = false; });
}
$('#btn-copy').addEventListener('click', () => {
  const n = $$('#stage .card').length;
  if (n <= 1) { copyPage(0); return; }
  openPop(h('div', {},
    h('div', { class: 'pop-title' }, '복사할 장을 고르세요'),
    h('div', { class: 'page-pick' }, Array.from({ length: n }, (_, i) =>
      h('button', { type: 'button', class: 'btn', onclick: () => { closePop(); copyPage(i); } }, `${i + 1}장`)))), $('#btn-copy'));
});

async function imageFiles(urls) {
  return Promise.all(urls.map(async (u, i) => new File([await (await fetch(u)).blob()], fileName(i), { type: 'image/png' })));
}
async function shareImages(urls) {
  try {
    const files = await imageFiles(urls);
    await navigator.share({ files });
  } catch (e) {
    if (e && e.name !== 'AbortError') toast('공유하지 못했어요');
  }
}
const canShareFiles = (() => {
  try { return !!(navigator.canShare && navigator.canShare({ files: [new File([''], 'a.png', { type: 'image/png' })] })); } catch (e) { return false; }
})();

/* 휴대폰: 공유 창의 '이미지 저장'으로 사진 앱에 바로 넣기
   (사파리는 누른 직후에 공유 창을 열어야 해서, 파일은 결과 창을 열 때 미리 만들어 둠) */
let photoFiles = null;
const photoMode = () => isMobile() && canShareFiles;
async function saveToPhotos(urls, ready) {
  try {
    await navigator.share({ files: ready || await imageFiles(urls) });
  } catch (e) {
    if (e && e.name === 'AbortError') return;
    // 준비가 늦어 '누른 직후'를 놓친 경우: 다시 누르면 바로 열림
    toast(e && e.name === 'NotAllowedError' ? '한 번 더 눌러 주세요' : '저장 창을 열지 못했어요 · 이미지를 길게 눌러 저장해 주세요', null, 3600);
  }
}
function showResult() {
  const list = $('#result-list');
  list.innerHTML = '';
  const canCopy = !!(navigator.clipboard && window.ClipboardItem);
  const photos = photoMode();
  photoFiles = null;
  if (photos) { const urls = lastImages; imageFiles(urls).then((f) => { if (urls === lastImages) photoFiles = f; }).catch(() => {}); }
  const itemFiles = [];
  lastImages.forEach((url, i) => {
    if (photos) {
      // 휴대폰: 장마다 '사진에 저장' 하나만 (나머지는 아래 '파일로 저장')
      imageFiles([url]).then((f) => { itemFiles[i] = f; }).catch(() => {});
      list.append(h('div', { class: 'result-item' },
        h('img', { src: url, alt: `${i + 1}번째 이미지` }),
        lastImages.length > 1 ? h('div', { class: 'row-btns' },
          h('button', { type: 'button', class: 'btn btn-sm', onclick: () => saveToPhotos([url], itemFiles[i]) }, `${i + 1}장만 저장`)) : null));
      return;
    }
    list.append(h('div', { class: 'result-item' },
      h('img', { src: url, alt: `${i + 1}번째 이미지` }),
      h('div', { class: 'row-btns' },
        h('a', { class: 'btn btn-sm', href: url, download: fileName(i) }, '다운로드'),
        canCopy ? h('button', {
          type: 'button', class: 'btn btn-sm',
          onclick: async () => {
            try {
              const blob = await (await fetch(url)).blob();
              await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
              toast('클립보드에 복사했어요');
            } catch (err) { toast('복사하지 못했어요'); }
          },
        }, '복사') : null,
        canShareFiles ? h('button', { type: 'button', class: 'btn btn-sm', onclick: () => shareImages([url]) }, '공유') : null)));
  });
  const n = lastImages.length;
  $('#result-title').textContent = n > 1 ? `이미지 ${n}장이 준비됐어요` : '이미지가 준비됐어요';
  $('#result-sub').textContent = photos
    ? '‘사진 앱에 저장’을 누르고, 뜨는 창에서 ‘이미지 저장’을 고르면 사진 앱에 들어가요'
    : isMobile() ? '이미지를 길게 눌러 ‘사진 앱에 저장’을 고르면 사진 앱에 들어가요'
    : `${state.canvas.width * state.canvas.scale}px 너비 PNG · 모바일에서는 이미지를 길게 눌러 저장할 수도 있어요`;
  $('#result-filename').textContent = fileName(0, n);
  $('#btn-dl-all').lastChild.textContent = photos ? '파일로 저장' : n > 1 ? '전부 다운로드' : '다운로드';
  $('#btn-dl-all').classList.toggle('btn-primary', !photos);
  $('#btn-dl-all').classList.toggle('btn-soft', photos);
  $('#btn-photos').hidden = !photos;
  $('#btn-photos').lastChild.textContent = n > 1 ? `사진 앱에 ${n}장 저장` : '사진 앱에 저장';
  updateFolderUI();
  $('#btn-share-all').hidden = !canShareFiles || photos;
  list.classList.toggle('single', n === 1);
  $('#result .modal-box').classList.toggle('narrow', n === 1);
  openModal('#result');
}
$('#btn-dl-all').addEventListener('click', async () => {
  for (let i = 0; i < lastImages.length; i++) {
    download(lastImages[i], fileName(i));
    await new Promise((r) => setTimeout(r, 350));
  }
});
$('#btn-share-all').addEventListener('click', () => shareImages(lastImages));
$('#btn-photos').addEventListener('click', () => saveToPhotos(lastImages, photoFiles));
$('#btn-filename-edit').addEventListener('click', () => {
  closeModals();
  setPane('template', true);
  uiState.open = uiState.open || {};
  setTimeout(() => {
    const t = [...$$('[data-fields="save"] .section-title')].find((x) => x.textContent === '파일 이름');
    if (t) t.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }, 60);
});
$('#btn-folder-save').addEventListener('click', async () => {
  if (!dirHandle) { if (!(await pickFolder())) return; }
  else if (!(await folderPermission(dirHandle, true))) { toast('폴더 접근이 허용되지 않았어요'); return; }
  try {
    const n = await saveToFolder(lastImages);
    toast(`‘${dirHandle.name}’ 폴더에 ${n}장 저장했어요`);
    closeModals();
  } catch (e) { console.error(e); toast('폴더에 저장하지 못했어요'); }
});

/* =========================================================
   사진 자르기: 끌어서 위치 · 확대로 보일 부분 고르기, 모양(정사각형 · 직사각형 · 원) 선택
   ========================================================= */
const CROP_SHAPES = [['custom', '자유'], ['free', '원본'], ['1:1', '정사각형'], ['4:3', '가로 4:3'], ['3:4', '세로 3:4'], ['16:9', '와이드'], ['circle', '원']];
let cropJob = null;
let lastCropShape = ''; // 마지막으로 자른 모양 (원이면 테두리도 동그랗게)
function loadImg(src) {
  return new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = src; });
}
/** src를 잘라 dataURL로 돌려줌. 취소하면 null, '자르지 않고 넣기'면 원래 src.
 *  opts: { avatar: true } — 원형 미리보기 · 정사각형 256px 고정 */
/* =========================================================
   배경 지우기: 가장자리와 이어진 단색 배경을 투명하게 (크기는 그대로)
   - 바탕색은 가장자리 픽셀 중 가장 많은 색 (또는 미리보기를 눌러 직접 고르기)
   - 비슷한 정도(허용 범위) 안의 색을 가장자리부터 번져 가며 지움, 경계는 부드럽게
   ========================================================= */
function openBgRemove(anchor, src, onApply) {
  closePop();
  const img = new Image();
  img.onload = () => {
    const MAX = 1400;
    const k = Math.min(1, MAX / Math.max(img.naturalWidth, img.naturalHeight));
    const W = Math.max(1, Math.round(img.naturalWidth * k)), H = Math.max(1, Math.round(img.naturalHeight * k));
    const base = document.createElement('canvas'); base.width = W; base.height = H;
    const bctx = base.getContext('2d', { willReadFrequently: true });
    bctx.drawImage(img, 0, 0, W, H);
    const px = bctx.getImageData(0, 0, W, H).data;
    // 가장자리에서 가장 많은 색 = 바탕색
    const count = new Map();
    const edge = (x, y) => { const i = (y * W + x) * 4; if (px[i + 3] < 20) return; const q = ((px[i] >> 3) << 10) | ((px[i + 1] >> 3) << 5) | (px[i + 2] >> 3); count.set(q, (count.get(q) || 0) + 1); };
    for (let x = 0; x < W; x++) { edge(x, 0); edge(x, H - 1); }
    for (let y = 0; y < H; y++) { edge(0, y); edge(W - 1, y); }
    let best = 0, bq = 0;
    count.forEach((n, q) => { if (n > best) { best = n; bq = q; } });
    let bg = [((bq >> 10) & 31) * 8 + 4, ((bq >> 5) & 31) * 8 + 4, (bq & 31) * 8 + 4];
    const opt = { tol: 18, all: false };
    // 미리보기 (체크무늬 위)
    const view = document.createElement('canvas');
    const vk = Math.min(1, 300 / Math.max(W, H));
    view.width = Math.round(W * vk); view.height = Math.round(H * vk);
    view.className = 'bgr-view';
    view.title = '눌러서 지울 바탕색 고르기';
    let result = null;
    const run = () => {
      const tol = opt.tol * 4.41; // 0~100 → RGB 거리
      const n = W * H;
      const dist = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const j = i * 4;
        dist[i] = px[j + 3] < 10 ? 0 : Math.hypot(px[j] - bg[0], px[j + 1] - bg[1], px[j + 2] - bg[2]);
      }
      const gone = new Uint8Array(n);
      if (opt.all) { for (let i = 0; i < n; i++) if (dist[i] <= tol) gone[i] = 1; }
      else {
        const stack = [];
        const seed = (i) => { if (!gone[i] && dist[i] <= tol) { gone[i] = 1; stack.push(i); } };
        for (let x = 0; x < W; x++) { seed(x); seed((H - 1) * W + x); }
        for (let y = 0; y < H; y++) { seed(y * W); seed(y * W + W - 1); }
        while (stack.length) {
          const i = stack.pop(), x = i % W;
          if (x > 0) seed(i - 1);
          if (x < W - 1) seed(i + 1);
          if (i >= W) seed(i - W);
          if (i < n - W) seed(i + W);
        }
      }
      const out = new ImageData(new Uint8ClampedArray(px), W, H);
      const d = out.data;
      const soft = Math.max(6, tol * 0.8);
      let x0 = W, y0 = H, x1 = -1, y1 = -1;
      for (let i = 0; i < n; i++) {
        const j = i * 4;
        if (gone[i]) { d[j + 3] = 0; continue; }
        // 지운 곳 바로 옆 픽셀은 바탕색에 가까울수록 반투명 (경계 부드럽게)
        const x = i % W;
        const nb = (x > 0 && gone[i - 1]) || (x < W - 1 && gone[i + 1]) || (i >= W && gone[i - W]) || (i < n - W && gone[i + W]);
        if (nb && dist[i] < tol + soft) d[j + 3] = Math.round(d[j + 3] * Math.min(1, (dist[i] - tol) / soft + 0.15));
        if (d[j + 3] > 12) { const y = (i - x) / W; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      }
      const c = document.createElement('canvas'); c.width = W; c.height = H;
      c.getContext('2d').putImageData(out, 0, 0);
      let crop = { x: 0, y: 0, w: W, h: H };
      result = { canvas: c, crop, empty: x1 < 0 };
      const v = view.getContext('2d');
      v.clearRect(0, 0, view.width, view.height);
      v.drawImage(c, 0, 0, view.width, view.height);
      sw.style.background = `rgb(${bg.join(',')})`;
    };
    let raf = 0;
    const later = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(run); };
    view.addEventListener('click', (e) => {
      const r = view.getBoundingClientRect();
      const x = Math.min(W - 1, Math.max(0, Math.round(((e.clientX - r.left) / r.width) * W)));
      const y = Math.min(H - 1, Math.max(0, Math.round(((e.clientY - r.top) / r.height) * H)));
      const j = (y * W + x) * 4;
      bg = [px[j], px[j + 1], px[j + 2]];
      later();
    });
    const sw = h('span', { class: 'bgr-sw' });
    const outEl = h('output', {}, String(opt.tol));
    const sl = h('input', { type: 'range', class: 'slider', min: 1, max: 60, step: 1, value: opt.tol, 'aria-label': '허용 범위' });
    const pct = (v) => `${((v - 1) / 59) * 100}%`;
    sl.style.setProperty('--p', pct(sl.value));
    sl.addEventListener('input', () => { opt.tol = +sl.value; outEl.textContent = sl.value; sl.style.setProperty('--p', pct(sl.value)); later(); });
    const sw1 = h('input', { type: 'checkbox', class: 'switch', role: 'switch', checked: opt.all, onchange: (e) => { opt.all = e.target.checked; later(); } });
    const apply = () => {
      if (!result) return;
      if (result.empty) { toast('이미지가 전부 지워져요. 허용 범위를 줄여 주세요'); return; }
      const { canvas: c, crop } = result;
      const o = document.createElement('canvas'); o.width = crop.w; o.height = crop.h;
      o.getContext('2d').drawImage(c, crop.x, crop.y, crop.w, crop.h, 0, 0, crop.w, crop.h);
      // 투명을 지키는 형식으로 (webp가 안 되면 png)
      const webp = o.toDataURL('image/webp', 0.92);
      const url = webp.startsWith('data:image/webp') ? webp : o.toDataURL('image/png');
      closePop();
      onApply(url, crop.w / W);
    };
    openPop(h('div', { class: 'bgr-pop' },
      h('div', { class: 'pop-title' }, '배경 지우기'),
      h('div', { class: 'bgr-stage' }, view),
      h('p', { class: 'memo-tip', style: 'margin:6px 2px 0' }, '단색 배경에 잘 맞아요. 지울 색이 다르면 미리보기에서 그 색을 눌러요.'),
      h('div', { class: 'pop-label row-top' }, h('span', { class: 'bgr-lab' }, '지울 바탕색', sw), ''),
      h('div', { class: 'pop-label row-top' }, '허용 범위', outEl), sl,
      h('label', { class: 'row bgr-row' }, labelEl('선택한 색 모두 지우기', '끄면 테두리와 이어진 바탕만 지워요. 켜면 그림 안쪽(구멍 · 글자 속 등)에 있는 같은 색까지 지워요'), sw1),
      h('div', { class: 'pop-foot' },
        h('button', { type: 'button', class: 'link-btn muted', onclick: closePop }, '취소'),
        h('button', { type: 'button', class: 'btn btn-primary btn-sm', onclick: apply }, '적용'))), anchor, null, { beside: anchor });
    run();
  };
  img.onerror = () => toast('이미지를 불러오지 못했어요');
  img.src = src;
}

async function cropImage(src, opts = {}) {
  if (!/^data:/i.test(src)) return src; // 외부에서 막힌 링크는 자를 수 없음
  let im;
  try { im = await loadImg(src); } catch (e) { return src; }
  if (cropJob) cropJob.resolve(null);
  return new Promise((resolve) => {
    const stage = $('#crop-stage'), img = $('#crop-img'), frame = $('#crop-frame'), zoom = $('#crop-zoom');
    const job = cropJob = { resolve: (v) => { if (cropJob === job) cropJob = null; $('#crop').hidden = true; resolve(v); } };
    const iw = im.naturalWidth, ih = im.naturalHeight;
    let shape = opts.avatar ? 'circle' : (opts.shape || '1:1');
    let fr, base, s, tx, ty;
    $('#crop-title').textContent = opts.avatar ? '프로필 사진 위치' : '사진 자르기';
    $('#crop-sub').textContent = opts.avatar ? '끌어서 얼굴이 원 안에 오도록 맞추고, 확대해서 크기를 골라요.' : '모양을 고르고, 끌어서 위치를 옮기고 확대해서 보일 부분을 골라요.';
    $('#crop-skip').hidden = !!opts.avatar;
    img.src = src;
    const box = $('#crop-shapes');
    box.innerHTML = '';
    box.hidden = !!opts.avatar;
    if (!opts.avatar) {
      box.append(segEl(CROP_SHAPES, shape, (v) => { shape = v; layout(true); }, true));
    }
    const aspect = () => {
      if (shape === 'free' || shape === 'custom') return iw / ih;
      if (shape === 'circle') return 1;
      const [a, b] = shape.split(':').map(Number);
      return a / b;
    };
    const clamp = () => {
      s = Math.max(base, s);
      tx = Math.min(fr.x, Math.max(fr.x + fr.w - iw * s, tx));
      ty = Math.min(fr.y, Math.max(fr.y + fr.h - ih * s, ty));
    };
    const paint = () => {
      clamp();
      img.style.width = `${iw * s}px`; img.style.height = `${ih * s}px`;
      img.style.transform = `translate(${tx}px, ${ty}px)`;
      zoom.value = String(s / base);
      zoom.style.setProperty('--p', `${((s / base - 1) / 3) * 100}%`);
    };
    const layout = (reset) => {
      const SW = stage.clientWidth, SH = stage.clientHeight, m = 22;
      const ar = aspect();
      let w = SW - m * 2, hh = w / ar;
      if (hh > SH - m * 2) { hh = SH - m * 2; w = hh * ar; }
      const cx = fr ? fr.x + fr.w / 2 : 0, cy = fr ? fr.y + fr.h / 2 : 0;
      const keep = !reset && fr && s ? { rx: (cx - tx) / s, ry: (cy - ty) / s, z: s / base } : null;
      fr = { x: (SW - w) / 2, y: (SH - hh) / 2, w, h: hh };
      Object.assign(frame.style, { left: `${fr.x}px`, top: `${fr.y}px`, width: `${w}px`, height: `${hh}px` });
      frame.classList.toggle('round', shape === 'circle');
      frame.classList.toggle('custom', shape === 'custom');
      if (!frame.querySelector('.crop-h')) ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'].forEach((d) => frame.append(h('i', { class: `crop-h ch-${d}`, 'data-d': d })));
      base = Math.max(w / iw, hh / ih);
      // 모양을 바꿔도 보던 곳의 가운데를 유지
      const prev = keep || (reset && s ? { rx: (cx - tx) / s, ry: (cy - ty) / s, z: 1 } : null);
      s = base * (prev ? prev.z : 1);
      const rx = prev ? prev.rx : iw / 2, ry = prev ? prev.ry : ih / 2;
      tx = fr.x + w / 2 - rx * s; ty = fr.y + hh / 2 - ry * s;
      paint();
    };
    const zoomAt = (ns, px, py) => {
      ns = Math.min(base * 4, Math.max(base, ns));
      tx = px - ((px - tx) / s) * ns; ty = py - ((py - ty) / s) * ns; s = ns; paint();
    };
    // 끌기 · 두 손가락 확대
    const pts = new Map();
    let last = null;
    // '자유' 모양: 틀의 모서리 · 변 손잡이를 끌어 크기를 바꿈 (틀은 사진과 화면 안에서만)
    let rz = null;
    const resize = (e) => {
      const dx = e.clientX - rz.x0, dy = e.clientY - rz.y0, d = rz.d, o = rz.fr;
      const SW = stage.clientWidth, SH = stage.clientHeight, MIN = 24;
      const L = Math.max(0, tx), T = Math.max(0, ty), R = Math.min(SW, tx + iw * s), B = Math.min(SH, ty + ih * s);
      let l = o.x, t = o.y, r = o.x + o.w, b = o.y + o.h;
      if (d.includes('w')) l = Math.min(r - MIN, Math.max(L, o.x + dx));
      if (d.includes('e')) r = Math.max(l + MIN, Math.min(R, o.x + o.w + dx));
      if (d.includes('n')) t = Math.min(b - MIN, Math.max(T, o.y + dy));
      if (d.includes('s')) b = Math.max(t + MIN, Math.min(B, o.y + o.h + dy));
      fr = { x: l, y: t, w: r - l, h: b - t };
      Object.assign(frame.style, { left: `${fr.x}px`, top: `${fr.y}px`, width: `${fr.w}px`, height: `${fr.h}px` });
      base = Math.max(fr.w / iw, fr.h / ih);
      paint();
    };
    stage.onpointerdown = (e) => {
      e.preventDefault(); stage.setPointerCapture(e.pointerId);
      const hd = e.target.closest('.crop-h');
      if (hd && shape === 'custom') { rz = { d: hd.dataset.d, x0: e.clientX, y0: e.clientY, fr: { ...fr }, id: e.pointerId }; return; }
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); last = null;
    };
    stage.onpointermove = (e) => {
      if (rz && rz.id === e.pointerId) { resize(e); return; }
      if (!pts.has(e.pointerId)) return;
      const prev = pts.get(e.pointerId);
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 1) { tx += e.clientX - prev.x; ty += e.clientY - prev.y; paint(); return; }
      const [a, b] = [...pts.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const r = stage.getBoundingClientRect();
      if (last) zoomAt(s * (dist / last), (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
      last = dist;
    };
    stage.onpointerup = stage.onpointercancel = (e) => { if (rz && rz.id === e.pointerId) rz = null; pts.delete(e.pointerId); last = null; };
    stage.onwheel = (e) => {
      e.preventDefault();
      const r = stage.getBoundingClientRect();
      zoomAt(s * Math.exp(-e.deltaY * 0.0015), e.clientX - r.left, e.clientY - r.top);
    };
    zoom.oninput = () => zoomAt(base * +zoom.value, fr.x + fr.w / 2, fr.y + fr.h / 2);
    $('#crop-skip').onclick = () => { lastCropShape = ''; job.resolve(src); };
    $('#crop-ok').onclick = () => {
      const sx = (fr.x - tx) / s, sy = (fr.y - ty) / s, sw = fr.w / s, sh = fr.h / s;
      const max = opts.avatar ? 256 : 1600;
      const k = Math.min(1, max / Math.max(sw, sh));
      const cw = Math.max(1, Math.round(sw * k)), ch = Math.max(1, Math.round(sh * k));
      const cv = document.createElement('canvas');
      cv.width = cw; cv.height = ch;
      const g = cv.getContext('2d');
      if (shape === 'circle' && !opts.avatar) { g.beginPath(); g.arc(cw / 2, ch / 2, Math.min(cw, ch) / 2, 0, Math.PI * 2); g.clip(); }
      g.imageSmoothingQuality = 'high';
      g.drawImage(im, sx, sy, sw, sh, 0, 0, cw, ch);
      let out;
      try {
        if (shape === 'circle' && !opts.avatar) out = cv.toDataURL('image/png');
        else { out = cv.toDataURL('image/webp', 0.9); if (!out.startsWith('data:image/webp')) out = cv.toDataURL('image/jpeg', 0.92); }
      } catch (err) { out = src; }
      lastCropShape = shape;
      job.resolve(out);
    };
    $('#crop').hidden = false;
    requestAnimationFrame(() => layout(true));
  });
}
// 닫기 버튼 · 바깥 누르기로 닫으면 취소
new MutationObserver(() => { if ($('#crop').hidden && cropJob) cropJob.resolve(null); }).observe($('#crop'), { attributes: true, attributeFilter: ['hidden'] });

/* 모달 */
function openModal(sel) { $(sel).hidden = false; }
function closeModals() { $$('.modal').forEach((m) => (m.hidden = true)); }
$$('.modal').forEach((m) => {
  m.addEventListener('click', (e) => { if (e.target === m || e.target.closest('[data-close]')) m.hidden = true; });
});

/* =========================================================
   메뉴 · 설정 파일
   ========================================================= */
/* 처음 한 번만: 미리보기를 눌러서 고칠 수 있다는 걸 알려 줌 */
function showTapHint() {
  if (uiState.tapHintSeen) return;
  const stage = $('#stage');
  const card = $('#stage .page-wrap');
  if (!stage || !card) return;
  const done = () => { if (!hint.isConnected) return; hint.remove(); uiState.tapHintSeen = true; saveUi(); window.removeEventListener('resize', place); afterTapHint(); };
  const hint = h('div', { class: 'tap-hint', role: 'status' },
    h('span', { class: 'tap-hint-dot', 'aria-hidden': 'true' }),
    h('span', {}, '미리보기에서 말풍선 · 메모 · 표 · 각주를 눌러서 바로 고칠 수 있어요'),
    h('button', { type: 'button', class: 'tap-hint-x', 'aria-label': '닫기', onclick: done }, '×'));
  document.body.append(hint);
  const place = () => {
    const r = card.getBoundingClientRect();
    hint.style.left = `${Math.max(8, r.left + r.width / 2 - hint.offsetWidth / 2)}px`;
    // 위에 자리가 없으면(휴대폰 등) 카드 안쪽 위에
    const above = r.top - hint.offsetHeight - 10;
    hint.classList.toggle('inside', above < 64);
    hint.style.top = `${above < 64 ? r.top + 10 : above}px`;
  };
  requestAnimationFrame(place);
  window.addEventListener('resize', place);
  // 미리보기를 한 번 누르면 알았다고 보고 닫음
  stage.addEventListener('click', done, { once: true });
}
setTimeout(showTapHint, 700);

/* 닝췌기 발췌 도우미(크롬 확장) 안내: 머리줄 버튼 · 메뉴에서 열고, 컴퓨터로 처음 오면 한 번 자동으로 */
function openExtNotice() {
  openModal('#ext-notice');
  const v = $('#ext-notice video');
  if (v) { v.currentTime = 0; v.play().catch(() => {}); }
  uiState.extNoticeSeen = true; saveUi();
}
// 공지 메뉴: 발췌 도우미 · 공유 안내 · 오픈채팅 (안 열어 본 공지가 있으면 점 표시)
const NOTICE_VER = 1;
const noticeDot = () => { $('#notice-dot').hidden = (uiState.noticeSeen || 0) >= NOTICE_VER; };
$('#btn-notice').addEventListener('click', () => {
  const m = $('#notice-menu'); m.hidden = !m.hidden; $('#menu').hidden = true;
  if (!m.hidden && (uiState.noticeSeen || 0) < NOTICE_VER) { uiState.noticeSeen = NOTICE_VER; saveUi(); noticeDot(); }
});
noticeDot();
$$('#ext-notice [data-dismiss]').forEach((b) => b.addEventListener('click', () => { $('#ext-notice').hidden = true; }));
// 창을 닫으면 그다음 안내(크리스마스 등)를 이어서
new MutationObserver(() => { if ($('#ext-notice').hidden) setTimeout(() => window.showXmasTip && window.showXmasTip(), 400); }).observe($('#ext-notice'), { attributes: true, attributeFilter: ['hidden'] });
if (/[?&]ext=1\b/.test(location.search)) setTimeout(openExtNotice, 600); // 다른 니니닝 사이트의 공지에서 넘어옴
else if (!uiState.extNoticeSeen && !isMobile() && !/[?&]from=ext\b/.test(location.search)) setTimeout(openExtNotice, 900);

/* 12월 · 처음 한 번만: 크리스마스 배경 추천 (누르면 배경 탭으로 가서 두 배경을 반짝 표시) */
const XMAS_BGS = ['크리스마스 파티', '크리스마스 카드'];
function afterTapHint() { if (isMobile()) setTimeout(showXmasTip, 400); }
function showXmasTip() {
  if (!isXmas || uiState.xmasTipSeen || $('.xmas-tip')) return;
  if (!$('#ext-notice').hidden) return; // 확장 안내 창을 닫은 뒤에
  // 휴대폰은 화면이 좁아서 첫 안내(미리보기 누르기)를 닫은 다음에 보여 줌
  if (isMobile() && $('.tap-hint')) return;
  const close = () => { tip.classList.add('out'); setTimeout(() => tip.remove(), 250); uiState.xmasTipSeen = true; saveUi(); };
  const go = () => {
    close();
    setPane('skin', false);
    if (isMobile()) setSheet(true);
    requestAnimationFrame(() => {
      const row = $('#html-presets');
      if (!row) return;
      row.scrollIntoView({ block: 'center', behavior: 'smooth' });
      const chips = XMAS_BGS.map((n) => row.querySelector(`.chip[data-name="${n}"]`)).filter(Boolean);
      chips.forEach((c) => {
        c.classList.add('xmas-pick');
        c.addEventListener('click', () => chips.forEach((x) => x.classList.remove('xmas-pick')), { once: true });
      });
      setTimeout(() => chips.forEach((c) => c.classList.remove('xmas-pick')), 9000);
    });
  };
  const tip = h('div', { class: 'xmas-tip', role: 'status' },
    h('button', { type: 'button', class: 'xmas-tip-main', onclick: go },
      h('span', { class: 'xmas-tip-ico', html: BRAND_XMAS }),
      h('span', { class: 'xmas-tip-text' }, h('b', {}, '크리스마스 스킨 보러 가기')),
      h('span', { class: 'xmas-tip-go', 'aria-hidden': 'true' }, '›')),
    h('button', { type: 'button', class: 'xmas-tip-x', 'aria-label': '닫기', onclick: close }, '×'));
  document.body.append(tip);
}
setTimeout(showXmasTip, 1100);
window.showXmasTip = showXmasTip;

/* 확장 프로그램 '니니닝 발췌 도우미' 연결
   - 확장이 켠 사이트에서 보낸 글을 받아 발췌 (주소에 글을 싣지 않아 방문 기록에 남지 않음)
   - 등록한 캐릭터(이름 · 말풍선 색 · 얼굴 사진)를 확장에 알려 줌 → 드래그 팝업의 캐릭터 버튼
   - 같은 사이트 안의 연결 스크립트(bridge.js)와만 주고받음 */
(function extBridge() {
  let linked = false, lastSent = '', timer = 0;
  const post = (m) => window.postMessage({ source: 'ning-page', ...m }, location.origin);
  const charsPayload = () => state.chars.filter((c) => (c.name || '').trim()).slice(0, 80).map((c) => ({
    name: c.name.trim(),
    bg: c.custom ? c.bg : state.bubble.bg,
    color: c.custom ? c.color : state.bubble.color,
    avatar: typeof c.avatar === 'string' && c.avatar.startsWith('data:image/') && c.avatar.length < 120000 ? c.avatar : '',
  }));
  // 내 프리셋 목록 (각 프리셋의 캐릭터 포함) · 얼굴 사진은 너무 크면 빼고 보냄
  const presetKey = (st, i) => `${st.createdAt || i}:${st.name || ''}`;
  const presetsPayload = () => {
    let budget = 3000000;
    return myStyles.slice(0, 30).map((st, i) => ({
      key: presetKey(st, i),
      name: st.name || `프리셋 ${i + 1}`,
      chars: ((st.data && st.data.chars) || []).filter((c) => (c.name || '').trim()).slice(0, 40).map((c) => {
        const b = (st.data && st.data.bubble) || state.bubble;
        let avatar = typeof c.avatar === 'string' && c.avatar.startsWith('data:image/') && c.avatar.length < 120000 ? c.avatar : '';
        if (avatar) { if (avatar.length > budget) avatar = ''; else budget -= avatar.length; }
        return { name: c.name.trim(), bg: c.custom ? c.bg : b.bg || '#ffffff', color: c.custom ? c.color : b.color || '#222222', avatar };
      }),
    }));
  };
  const sendChars = () => {
    if (!linked) return;
    const list = charsPayload();
    const presets = presetsPayload();
    const key = JSON.stringify([list, presets]);
    if (key === lastSent) return;
    lastSent = key;
    post({ type: 'chars', chars: list, presets });
  };
  window.extCharsSoon = () => { if (linked) { clearTimeout(timer); timer = setTimeout(sendChars, 1000); } };
  // 캐릭터를 골라 보낸 조각: 지문 · 대사 구분 없이 모든 줄을 그 캐릭터 말풍선으로
  // (줄 앞에 원래 다른 이름이 붙어 있어도 이 캐릭터로 · 조각마다 다른 캐릭터를 골라도 섞이지 않게, 전체 설정은 건드리지 않음)
  // 외국어 줄 바로 다음(빈 줄 하나까지)의 한국어 줄은 번역: 이름을 붙이지 않고 ( )로 감싸 같은 말풍선 아래 번역으로
  const isForeign = (t) => { const p = plainOf(t); return !HAS_HANGUL.test(p) && /[A-Za-z]{2,}|[\u3040-\u30ff\u3400-\u9fff]/.test(p); };
  const withSpeaker = (text, name) => {
    const out = [];
    let prevForeign = false, blank = 0;
    for (const l of text.split('\n')) {
      const t = l.trim();
      if (!t) { out.push(l); blank++; continue; }
      if (prevForeign && blank <= 1 && HAS_HANGUL.test(plainOf(t))) {
        while (out.length && !out[out.length - 1].trim()) out.pop(); // 원문 바로 아래로 붙임
        const w = matchFormat(t, dialogueRules()); // 번역이 따옴표로 감싸져 있으면 원문처럼 따옴표는 빼고
        const tt = w ? w.inner : t;
        out.push(/[()（）]/.test(tt) ? t : `(${tt})`);
        prevForeign = false; blank = 0;
        continue;
      }
      const sp = splitSpeaker(t);
      const body = sp && findChar(sp.name) ? sp.rest : t; // 등록된 다른 캐릭터 이름만 떼어 냄
      out.push(`${name}: ${body}`);
      prevForeign = isForeign(body); blank = 0;
    }
    return out.join('\n');
  };
  // 나레이션 · 이름 없는 대사로 보낸 조각: 줄마다 [나레이션] · [대사] 표시 (닝췌기에서 표시를 지우면 다시 자동으로)
  const withMark = (text, mark) => text.split('\n').map((l) => (l.trim() ? `[${mark}] ${l.trim()}` : l)).join('\n');
  // 글 모양으로 나눈 대사만: 기울임 줄(나레이션)은 빼고 나머지는 대사로
  // - 닝췌기가 원래 대사로 알아보는 줄(이름 · 따옴표)은 그대로 둬서 화자가 유지되게
  // - 그 밖의 줄만 [대사] 표시 (이름 없는 대사) · 외국어 줄 바로 다음 한국어 줄은 ( )로 같은 말풍선의 번역
  /* 공통 규칙: 내 '대사 인식' 설정과 상관없이 흔한 채팅 형식을 알아봄
     (이름 | "대사" · 이름: 대사 · [이름] 대사 · 이름만 있는 줄 · "" “” '' 「」 『』 따옴표) */
  const UNIVERSAL = { formats: ['dq', 'sq', 'corner', 'wcorner'], custom: [], mode: 'marked', auto: true, nameless: 'none' };
  const parseWith = (text, over) => {
    const sp = state.parse, st = state.text;
    state.parse = { ...sp, ...over };
    state.text = text;
    try { return parseText(); } finally { state.parse = sp; state.text = st; }
  };
  const sameBubbles = (a, b) => {
    const x = a.filter((k) => k.type === 'bubble'), y = b.filter((k) => k.type === 'bubble');
    return x.length === y.length && x.every((k, i) => k.inner === y[i].inner && (k.name || '') === (y[i].name || ''));
  };
  const markBubble = (b) => [`[대사${b.name ? `:${b.name}` : ''}] ${b.inner}`, ...(b.tl || []).map((t) => `(${t.inner})`)];
  // 가져온 글을 공통 규칙으로 정리 · 대사 신호(따옴표 · 이름)가 없거나 내 설정과 결과가 같으면 null (그대로 넣음)
  function autoText(text, dialogueOnly) {
    const uni = parseWith(text, UNIVERSAL);
    if (!uni.some((b) => b.type === 'bubble')) return null;
    const mine = parseWith(text, {});
    if (sameBubbles(uni, mine)) return null; // 내 설정으로도 똑같이 읽히면 그대로
    const out = [];
    for (const b of uni) {
      if (b.type === 'bubble') out.push(...markBubble(b), '');
      else if (b.type === 'narr' && !dialogueOnly) out.push(bubbleAlone(b.text) ? `[나레이션] ${b.text}` : b.text, '');
    }
    return out.join('\n').trim();
  }
  const universalAlone = (line) => { const r = parseWith(line, UNIVERSAL); return r.length === 1 && r[0].type === 'bubble' ? r[0] : null; };
  const bubbleAlone = (line) => {
    const saved = state.text;
    state.text = line;
    try { const r = parseText(); return r.length === 1 && r[0].type === 'bubble' ? r[0] : null; } finally { state.text = saved; }
  };
  // withNarr: 토끼(나레이션도 넣음) · 아니면 가위(대사만)
  const styledText = (styled, withNarr) => {
    const out = [];
    let prevForeign = false, gap = 0, any = false, name = '';
    const lines = styled.map((x) => ({ t: String((x && x.t) || '').trim(), it: !!(x && x.it) }));
    lines.forEach(({ t, it }, i) => {
      if (!t) { gap++; return; }
      const w = matchFormat(t, dialogueRules());
      const body = w ? w.inner : t;
      // 외국어 대사 바로 아래(빈 줄 없이)의 한국어 줄은 글 모양이 나레이션 같아도 번역
      if (prevForeign && HAS_HANGUL.test(plainOf(body)) && !splitSpeaker(t) && (gap === 0 || (!it && gap <= 1))) {
        // 이미 (번역)으로 감싼 줄은 그대로 · 속에만 괄호가 있으면 이중 괄호가 되지 않게 대사로
        out.push(/^[(（][^]*[)）]$/.test(body) ? body : /[()（）]/.test(body) ? `[대사] ${body}` : `(${body})`);
        prevForeign = false; gap = 0;
        return;
      }
      if (it) {
        name = '';
        if (!withNarr) { gap = 1; prevForeign = false; return; }
        if (any && gap) out.push('');
        out.push(bubbleAlone(t) ? `[나레이션] ${t}` : t); // 대사로 읽힐 모양이면 나레이션 표시
        any = true; prevForeign = false; gap = 0;
        return;
      }
      // 이름만 있는 줄 (바로 아래 대사의 화자): '헤이든' ↵ ❝ … ❞
      const next = lines[i + 1];
      if (next && next.t && !next.it && isBareName(t) && !matchFormat(t, dialogueRules())) { name = cleanName(t); gap = 0; return; }
      if (any && gap) out.push('');
      const sp = name;
      name = '';
      const b = sp ? null : bubbleAlone(t);
      const u = b ? null : (universalAlone(t) || universalAlone(`"${body}"`));
      if (b) out.push(t);
      else if (u) out.push(...markBubble(sp ? { ...u, name: sp } : u));
      else out.push(`[대사${sp ? `:${sp}` : ''}] ${body}`);
      const got = b || u;
      any = true; prevForeign = !(got && got.tl && got.tl.length) && isForeign(got ? got.inner : body); gap = 0;
    });
    return out.join('\n');
  };
  function importText(text, speaker, mode, kind, preset, styled) {
    text = String(text).replace(/\r/g, '').slice(0, 200000).trim();
    if (!text) return;
    // 도우미에서 고른 프리셋: 바뀌었을 때만 적용 (니니닝에서 고친 설정을 매번 덮지 않게)
    let presetName = '';
    if (!preset && uiState.extPreset) { uiState.extPreset = ''; saveUi(); } // '지금 설정 그대로'로 돌아오면 다음에 다시 고를 때 적용되게
    if (preset && preset !== uiState.extPreset) {
      const i = myStyles.findIndex((st, k) => presetKey(st, k) === preset);
      if (i >= 0) { applyStyle(myStyles[i]); presetName = myStyles[i].name || ''; }
      uiState.extPreset = preset; saveUi();
    }
    const ch = speaker ? findChar(speaker) : null;
    const hasStyle = Array.isArray(styled) && styled.some((x) => x && x.it) && styled.some((x) => x && !x.it && String(x.t || '').trim());
    if (ch) text = withSpeaker(text, ch.name.trim());
    else if (kind === 'raw' && hasStyle) text = styledText(styled, true); // 토끼: 사이트 글 모양(기울임 · 색)이 있으면 그걸로 나눔
    else if (kind === 'raw') text = autoText(text, false) ?? text; // 없으면 공통 규칙(따옴표 · 이름) → 내 설정과 다를 때만 표시
    else if (kind === 'cut') {
      // 가위: 사이트 글 모양(기울임 = 나레이션)이 있으면 그걸로, 없으면 내 설정대로 나눴을 때 말풍선이 되는 줄만
      text = hasStyle ? styledText(styled, false) : (autoText(text, true) ?? keepBubbleLines(text).text);
      if (!text.trim()) { toast('말풍선으로 인식된 대사가 없어서 넣지 않았어요'); return; }
    } else if (kind === 'narr') text = withMark(text, '나레이션');
    else if (kind === 'bubble') text = withMark(text, '대사');
    commit();
    if (hasSample()) {
      Object.assign(state, { title: '', subtitle: '', credit: '', creator: '', overrides: {}, memoPos: {}, memoStyle: {} });
      state.chars = state.chars.filter((c) => !isSampleChar(c));
      state.text = '';
    }
    const append = mode === 'append' && (state.text || '').trim();
    state.text = append ? `${state.text.replace(/\s+$/, '')}\n\n${text}` : text;
    src.value = state.text;
    changed(); commit();
    buildChars(); buildFields(); buildQuickInsert();
    setPane('text', false);
    const how = ch ? ` · ‘${ch.name}’ 대사로` : kind === 'narr' ? ' · 나레이션으로' : kind === 'bubble' ? ' · 대사로' : kind === 'cut' ? ' · 말풍선만' : '';
    toast(`${presetName ? `‘${presetName}’ 프리셋으로 · ` : ''}${append ? '이어 붙였어요' : '글을 가져왔어요'}${how}`, { label: '되돌리기', fn: undo }, 4200);
  }
  window.addEventListener('message', (e) => {
    if (e.source !== window || e.origin !== location.origin) return;
    const d = e.data;
    if (!d || d.source !== 'ning-ext') return;
    if (d.type === 'hello') { linked = true; post({ type: 'ready' }); sendChars(); }
    if (d.type === 'import' && typeof d.text === 'string') {
      importText(d.text, typeof d.speaker === 'string' ? d.speaker : '', d.mode === 'append' ? 'append' : 'replace',
        ['narr', 'bubble', 'cut'].includes(d.kind) ? d.kind : 'raw', typeof d.preset === 'string' ? d.preset : '',
        Array.isArray(d.styled) ? d.styled.slice(0, 5000).map((x) => ({ t: String((x && x.t) || ''), it: !!(x && x.it) })) : null);
    }
  });
  post({ type: 'ready' }); // 연결 스크립트가 먼저 떠 있던 경우
  // 주소의 ?from=ext 는 지움 (새로고침해도 다시 가져오지 않게)
  if (/[?&]from=ext\b/.test(location.search)) history.replaceState(null, '', location.pathname + location.search.replace(/[?&]from=ext\b/, '').replace(/^&/, '?') + location.hash);
})();
$('#btn-clear-sample').addEventListener('click', clearSample);
$('#btn-more').addEventListener('click', () => { $('#menu').hidden = !$('#menu').hidden; $('#notice-menu').hidden = true; });
document.addEventListener('click', (e) => {
  const act = e.target.closest('[data-act]');
  if (!act) return;
  $('#menu').hidden = true; $('#notice-menu').hidden = true;
  const a = act.dataset.act;
  if (a === 'help') openModal('#help');
  else if (a === 'ext') openExtNotice();
  else if (a === 'folder') pickFolder();
  else if (a === 'export-json') {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    stampNow();
    download(url, `${fileBase()}_작업.json`);
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  } else if (a === 'reset') {
    buildResetList();
    openModal('#reset');
  }
});

/* 초기화: 필요한 범위만 골라서 (모두 되돌리기 가능) */
const RESETS = [
  { id: 'skin', icon: 'code', title: '스킨만 초기화', desc: 'CSS 스킨과 HTML 배경을 비워요', done: '스킨을 초기화했어요',
    run() { dropBgChars(); state.skin = ''; state.bgHtml = ''; state.bgRef = ''; } },
  { id: 'design', icon: 'type', title: '디자인 초기화', desc: '서체 · 말풍선 · 화면 · 스킨을 기본 디자인으로. 글과 캐릭터는 그대로예요', done: '디자인을 기본으로 되돌렸어요',
    run() {
      for (const k of DESIGN_KEYS) state[k] = copyState(DEFAULTS[k]);
      dropBgChars();
      state.skin = ''; state.bgHtml = ''; state.bgRef = '';
      state.overrides = Object.fromEntries(Object.entries(state.overrides).map(([k, v]) => {
        const { shape, side, ...rest } = v;
        return [k, rest];
      }).filter(([, v]) => Object.keys(v).length));
      state.chars.forEach((c) => { c.shape = ''; c.custom = false; c.side = c.homeSide || c.side; });
    } },
  { id: 'chars', icon: 'person', title: '캐릭터 모두 지우기', desc: '등록한 캐릭터와 말풍선마다 바꾼 화자 · 위치 · 모양을 지워요. 글은 그대로예요', done: '캐릭터를 모두 지웠어요',
    run() {
      // 글에 남아 있는 이름이 곧바로 다시 자동 등록되지 않게
      parseText().forEach((b) => { if (b.type === 'bubble' && b.name) autoTried.add(b.name); });
      state.chars = [];
      state.overrides = {};
      state.parse.nameless = 'none';
    } },
  { id: 'text', icon: 'text', title: '글 지우기', desc: '입력한 글과 제목 · 출처 · 제작자를 비워요', done: '글을 비웠어요',
    run() { state.text = ''; state.title = ''; state.credit = ''; state.creator = ''; state.overrides = {}; state.memoPos = {}; state.memoStyle = {}; state.images = {}; state.stickers = []; } },
  { id: 'all', icon: 'refresh', title: '전부 처음부터', desc: '글 · 캐릭터 · 디자인 · 대사 인식 설정까지 모두 처음 상태로', done: '처음 상태로 되돌렸어요', danger: true,
    run() {
      // 『어린 왕자』 예시는 처음 접속했을 때만: 초기화하면 글 · 제목 · 출처 · 예시 인물 없이 빈 상태로
      state = copyState(DEFAULTS);
      Object.assign(state, { text: '', title: '', subtitle: '', credit: '', creator: '' });
      state.chars = state.chars.filter((c) => !isSampleChar(c));
      autoTried.clear();
    } },
];
function runReset(id) {
  const r = RESETS.find((x) => x.id === id);
  if (!r) return;
  commit();
  r.run();
  commit(); rebuildAll(); save();
  closeModals();
  toast(r.done, { label: '되돌리기', fn: undo }, 3600);
}
function buildResetList() {
  const list = $('#reset-list');
  list.innerHTML = '';
  RESETS.forEach((r) => list.append(h('button', { type: 'button', class: 'reset-item' + (r.danger ? ' danger' : ''), onclick: () => runReset(r.id) },
    h('span', { class: 'ri-ico', html: icon(r.icon) }),
    h('span', { class: 'ri-text' }, h('b', {}, r.title), h('small', {}, r.desc)),
    h('span', { class: 'ri-chev', html: icon('chevron') }))));
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-reset]');
  if (b) runReset(b.dataset.reset);
});
$('#file-import-json').addEventListener('change', async (e) => {
  const f = e.target.files[0];
  e.target.value = '';
  $('#menu').hidden = true;
  if (!f) return;
  try {
    const raw = JSON.parse(await f.text());
    state = migrate(deepMerge(copyState(DEFAULTS), raw), raw);
    commit(); rebuildAll(); save();
    toast('설정을 불러왔어요', { label: '되돌리기', fn: undo });
  } catch (err) { toast('설정 파일을 읽지 못했어요'); }
});

/* =========================================================
   단축키 · 드래그 앤 드롭 · 시작
   ========================================================= */
document.addEventListener('keydown', (e) => {
  const mod = e.metaKey || e.ctrlKey;
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
  if (e.key === 'Escape') { closePop(); closeModals(); $('#menu').hidden = true; $('#notice-menu').hidden = true; return; }
  if (!mod) return;
  const k = e.key.toLowerCase();
  if (k === 's') { e.preventDefault(); exportImages(); }
  else if (k === 'z' && !typing) { e.preventDefault(); e.shiftKey ? redo() : undo(); }
  else if (k === 'y' && !typing) { e.preventDefault(); redo(); }
  else if (k === '=' || k === '+') { e.preventDefault(); stepZoom(1); }
  else if (k === '-') { e.preventDefault(); stepZoom(-1); }
  else if (k === '0') { e.preventDefault(); zoom = 'fit'; rescale(); }
});

dropTarget($('#canvas-area'), isImageFile, async (f) => {
  state.canvas.bgType = 'image';
  await setImagePath('canvas.bgImage', f);
  buildFields();
  toast('배경 이미지로 넣었어요', { label: '되돌리기', fn: undo });
});
document.addEventListener('dragover', (e) => e.preventDefault());
document.addEventListener('drop', (e) => e.preventDefault());

$('#btn-undo').innerHTML = icon('undo');
$('#btn-redo').innerHTML = icon('redo');
$('#btn-more').innerHTML = icon('more');
$('.brand-mark').innerHTML = isXmas ? BRAND_XMAS : BRAND;
if (isXmas) {
  // 탭 아이콘도 빨간 산타 니니닝으로 · 인사 글꼴은 이때만 불러옴
  const fav = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#d92b33"/><g fill="#fff" transform="translate(6 5) scale(2.17)">${BUNNY}${SANTA_HAT}<circle cx="9.4" cy="14.8" r="1" fill="#d92b33"/><circle cx="14.6" cy="14.8" r="1" fill="#d92b33"/></g></svg>`)}`;
  $$('link[rel="icon"], link[rel="apple-touch-icon"]').forEach((l) => { l.href = fav; });
  document.head.append(h('link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Pinyon+Script&display=swap' }));
}
$$('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
$$('[data-close]').forEach((el) => (el.innerHTML = icon('close')));
$('#zoom-in').innerHTML = icon('plus');
$('#zoom-out').innerHTML = icon('minus');
$('#zoom-fit').innerHTML = icon('fit');
$('#btn-undo').addEventListener('click', undo);
$('#btn-redo').addEventListener('click', redo);
$('#zoom-in').addEventListener('click', () => stepZoom(1));
$('#zoom-out').addEventListener('click', () => stepZoom(-1));
$('#zoom-label').addEventListener('click', () => { zoom = 'fit'; rescale(); });
$('#zoom-fit').addEventListener('click', () => { zoom = 'fit'; rescale(); });

function rebuildAll() {
  const scroll = $('#panel-scroll').scrollTop;
  buildFmtBar();
  if (src.value !== state.text) src.value = state.text;
  buildFields();
  buildChars();
  buildQuickInsert();
  buildSkin();
  buildAiHelp();
  buildBgPad();
  applySkin();
  render();
  $('#panel-scroll').scrollTop = scroll;
}

if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => requestAnimationFrame(rescale)).observe($('#stage'));
else window.addEventListener('resize', () => requestAnimationFrame(rescale));
if (document.fonts) {
  document.fonts.addEventListener('loadingdone', (e) => {
    if (e.fontfaces && e.fontfaces.length && e.fontfaces.every((f) => f.family.replace(/"/g, '').startsWith('pv-'))) return;
    scheduleRender();
  });
  document.fonts.ready.then(scheduleRender);
}

buildRail();
buildTemplates();
idb.get('styles').then((v) => { myStyles = Array.isArray(v) ? v : []; buildMyStyles(); if (window.extCharsSoon) window.extCharsSoon(); });
if (canPickFolder) idb.get('dir').then((hnd) => { if (hnd) dirHandle = hnd; updateFolderUI(); }); else updateFolderUI();
setPane('text', false);
if (isMobile()) setSheet(true);
rebuildAll();
resetHistory();
// 따로 보관한 사진을 불러와 다시 그림 (예전 설정은 다음 자동 저장 때 사진만 옮겨 짐)
restoreImages().then((n) => { if (n) { rebuildAll(); resetHistory(); } save(); });
// MENAGERIE 예전 기본 소제목(EST. 2041)을 그대로 쓰고 있으면 새 기본값으로
if (state.accord && state.accord.sub === 'MERIDIAN SOLUTIONS / EST. 2041') { state.accord.sub = 'MERIDIAN SOLUTIONS'; save(); }
// MISFIT 예전 기본 소제목은 지움
// 없앤 설정: '문장 속 대사도 분리'는 늘 끔 · '아랫줄 번역은 같은 말풍선에'는 늘 켬
if (state.parse) { state.parse.inline = false; state.parse.mergeTl = true; }
if (state.subtitle === "FOMO's FIRST BOY GROUP") { state.subtitle = ''; save(); }
if (/^@?도와줘요 ?마마$/.test(state.creator || '') && state.creator !== '도와줘요마마') { state.creator = '도와줘요마마'; save(); }
// 예전 ACCORD가 채워 둔 예시 제작자(@dogpig)는 비움
if ((state.creator || '').trim() === '@dogpig') { state.creator = ''; save(); }
if (state.accord && state.accord.sub) {
  if (/(accord|menagerie)\.html$/.test(state.bgRef || '') && !String(state.subtitle || '').trim()) state.subtitle = state.accord.sub;
  state.accord.sub = ''; save();
}
// 구일오 신문 · 인물 상자: 예전에 넣은 것도 '종이 배경' 스위치가 있는 새 모양으로 (코드를 직접 고치지 않았으면)
Object.values(state.boxes || {}).forEach((bx) => {
  if ((bx.preset === 'gu_news' || bx.preset === 'gu_people') && !/pg-\{\{bgpaper\}\}/.test(bx.code || '') && /<div class="x-pg">/.test(bx.code || '')) {
    const pr = BOX_PRESETS[bx.preset];
    bx.code = pr.code; bx.fields = copyState(pr.fields); bx.vals = { bgpaper: 'on', ...(bx.vals || {}) };
  }
});
// 구일오 관계 카드 · 신문 기사: 예전 코드 그대로면 고친 줄만 바꿈 (본문 끝 맞춤 · 판 글자 크기)
Object.values(state.boxes || {}).forEach((bx) => {
  if (!bx.code) return;
  if (bx.preset === 'gu_rel') bx.code = bx.code.replace('.x-r { margin-left: .5em; padding: .95em;', '.x-r { margin-left: 0; padding: .95em;');
  if (bx.preset === 'gu_news') bx.code = bx.code.replace("font: 400 .6em/1.5 'IBM Plex Mono', monospace; color: #67685a;", "font: 400 .68em/1.5 'IBM Plex Mono', 'Pretendard', monospace; color: #67685a;");
});
// 폰 화면: 예전 칸 이름 글자(크고 넓은 자간)를 새 크기로 · 인터뷰 위젯은 폰 화면(인터뷰만 켬)으로 옮김
Object.values(state.boxes || {}).forEach((bx) => {
  if (bx.preset === 'phone' && bx.code) bx.code = bx.code.replace("  .x-cap { margin: 0 0 .85em .1em; font: 800 .7em/1 'Archivo', 'Pretendard', sans-serif; letter-spacing: .22em; color: rgba(242,242,238,.38); }", "  .x-cap { margin: 0 0 .9em .1em; font: 800 .6em/1 'Archivo', 'Pretendard', sans-serif; letter-spacing: .16em; color: rgba(242,242,238,.4); }");
  if (bx.preset === 'phone' && bx.code) bx.code = bx.code.replace("  .x-tag { font: 800 .74em/1 'Archivo', 'Pretendard', sans-serif; letter-spacing: .2em; color: #7ed957; }\n  .x-who { font: 800 .74em/1 'Archivo', 'Pretendard', sans-serif; letter-spacing: .06em; color: rgba(242,242,238,.45); text-transform: uppercase; }\n  .x-row", "  .x-tag { font: 800 .6em/1 'Archivo', 'Pretendard', sans-serif; letter-spacing: .16em; color: rgba(242,242,238,.4); }\n  .x-who { font: 800 .6em/1 'Archivo', 'Pretendard', sans-serif; letter-spacing: .1em; color: rgba(242,242,238,.4); text-transform: uppercase; }\n  .x-row");
  if (bx.preset === 'interview') {
    const pr = BOX_PRESETS.phone, v = bx.vals || {};
    Object.assign(bx, { preset: 'phone', code: pr.code, fields: copyState(pr.fields),
      vals: { ...Object.fromEntries(pr.fields.flat().map(([k, , d]) => [k, d])), bar: 'off', emo_on: 'off', msg_on: 'off', iv_on: 'on', who: bx.head || '', q: v.q || '', a: v.a || '' }, head: '' });
  }
});
// 목록에서 빠진 등록 배경(예: 생존 게임)을 쓰던 중이면 배경을 비움
if (state.bgRef && !HTML_BG_PRESETS.some((x) => x.file === state.bgRef)) { state.bgRef = ''; save(); }
if (state.bgRef) loadBgRef(state.bgRef).then(() => { htmlBg.cache.clear(); render(); }).catch(() => toast('배경을 불러오지 못했어요'));



/* =========================================================
   휴대폰 글 탭: 글 칸은 화면 가득, 미리보기는 작은 창으로
   - 작은 창: 누르면 크게 · 꾹 누르면 누르는 동안만 크게 · 끌어서 다른 모서리로 · 접으면 작은 버튼
   - 작은 창은 커서가 있는 줄 근처를 보여 줌 (따로 그리지 않고 실제 미리보기를 줄여서 보여 줌)
   ========================================================= */
var pvUpdate = null;
(function writeMode() {
  const app = $('#app'), area = $('#canvas-area'), stage = $('#stage');
  const ctrl = h('div', { class: 'pv-ctrl' },
    h('button', { type: 'button', class: 'pv-fold', 'aria-label': '미리보기 창 접기', title: '접기', html: icon('minus'), onclick: (e) => { e.stopPropagation(); uiState.pvFold = true; saveUi(); update(); } }),
    h('button', { type: 'button', class: 'pv-close', onclick: (e) => { e.stopPropagation(); setSheet(true); } }, '편집으로 돌아가기'));
  area.append(ctrl);
  const fab = h('button', { type: 'button', class: 'pv-fab', 'aria-label': '미리보기 창 펴기', html: icon('frame') + '<span>미리보기</span>',
    onclick: () => { uiState.pvFold = false; saveUi(); update(); } });
  document.body.append(fab);
  let busy = false;
  function update() {
    if (busy) return;
    busy = true;
    const on = isMobile() && sheetOpen();
    const big = on && app.classList.contains('pv-big');
    const fold = on && !big && !!uiState.pvFold;
    app.classList.toggle('write-mode', on);
    // remove()는 바뀌는 게 없어도 class를 다시 써서 감시가 또 불리므로 toggle로
    if (!on) { app.classList.toggle('pv-big', false); app.classList.toggle('pv-peek', false); }
    app.classList.toggle('pv-mini', on && !big && !fold);
    app.classList.toggle('pv-folded', fold);
    const corner = uiState.pvCorner || 'br';
    ['tl', 'tr', 'bl', 'br'].forEach((c) => app.classList.toggle(`pv-${c}`, on && c === corner));
    if (!app.classList.contains('pv-mini')) { area.style.left = area.style.top = ''; $$('#stage .pv-cur').forEach((x) => x.classList.remove('pv-cur')); }
    busy = false;
    requestAnimationFrame(() => { rescale(); syncMini(); });
  }
  pvUpdate = update;
  new MutationObserver(update).observe(app, { attributes: true, attributeFilter: ['class'] });
  mq.addEventListener ? mq.addEventListener('change', update) : mq.addListener(update);

  // 커서가 있는 줄을 미리보기에서 찾아 작은 창 가운데로
  const norm = (t) => (t || '').replace(/[\s"'“”‘’「」『』()（）*=_~\[\]]/g, '');
  const plainLine = (l) => l
    .replace(/\[\[(?:#[0-9a-fA-F]{3,8}|%[^|\]]*|@[^|\]]*)\|/g, '').replace(/\]\]/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[\^[^\]]+\]/g, '')
    .replace(/^\s*[^\s:：]{1,16}\s*[:：]\s*/, '');
  let syncT;
  function syncMini() {
    if (!app.classList.contains('pv-mini')) return;
    const v = src.value, pos = src.selectionStart || 0;
    const ls = v.lastIndexOf('\n', pos - 1) + 1;
    let le = v.indexOf('\n', pos); if (le < 0) le = v.length;
    const key = norm(plainLine(v.slice(ls, le))).slice(0, 16);
    let target = null;
    if (key.length >= 2) target = [...stage.querySelectorAll('.card-title, .narr, .bubble, td, th, li, .card-footer')].find((e) => norm(e.textContent).includes(key));
    $$('#stage .pv-cur').forEach((x) => { if (x !== target) x.classList.remove('pv-cur'); });
    const wraps = [...stage.querySelectorAll('.page-wrap')];
    if (target && activeTab === 'write') target.classList.add('pv-cur');
    if (wraps.length > 1) {
      // 여러 장: 커서가 있는 장을 창에 딱 맞게
      let w = target && target.closest('.page-wrap');
      if (!w) w = wraps[Math.min(wraps.length - 1, Math.floor((v.length ? ls / v.length : 0) * wraps.length))];
      stage.scrollTop += w.getBoundingClientRect().top - stage.getBoundingClientRect().top;
    } else if (target) {
      const r = target.getBoundingClientRect(), sr = stage.getBoundingClientRect();
      stage.scrollTop += (r.top + r.height / 2) - (sr.top + sr.height / 2);
    } else {
      stage.scrollTop = (v.length ? ls / v.length : 0) * (stage.scrollHeight - stage.clientHeight);
    }
  }
  const later = () => { clearTimeout(syncT); syncT = setTimeout(syncMini, 260); };
  ['input', 'click', 'keyup', 'focus'].forEach((ev) => src.addEventListener(ev, later));
  document.addEventListener('selectionchange', () => { if (document.activeElement === src) later(); });
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(later).observe(stage);

  // 작은 창 손동작
  let g = null, swallowClick = 0;
  area.addEventListener('pointerdown', (e) => {
    if (!app.classList.contains('pv-mini') || e.target.closest('.pv-ctrl')) return;
    e.preventDefault(); e.stopPropagation();
    const r = area.getBoundingClientRect();
    g = { x: e.clientX, y: e.clientY, l0: r.left, t0: r.top, moved: false, peek: false, id: e.pointerId };
    g.timer = setTimeout(() => { if (g && !g.moved) { g.peek = true; showBig(); } }, 380);
    try { area.setPointerCapture(e.pointerId); } catch (err) { /* 무시 */ }
  }, true);
  area.addEventListener('pointermove', (e) => {
    if (!g || g.peek) return;
    const dx = e.clientX - g.x, dy = e.clientY - g.y;
    if (!g.moved && Math.hypot(dx, dy) < 8) return;
    if (!g.moved) { g.moved = true; clearTimeout(g.timer); app.classList.add('pv-drag'); }
    area.style.left = `${g.l0 + dx}px`; area.style.top = `${g.t0 + dy}px`;
  }, true);
  const end = (e) => {
    if (!g) return;
    const x = g; g = null;
    clearTimeout(x.timer);
    swallowClick = Date.now();
    e.stopPropagation();
    if (x.peek) { setSheet(true); return; }
    if (x.moved) {
      const r = area.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      uiState.pvCorner = (cy < innerHeight / 2 ? 't' : 'b') + (cx < innerWidth / 2 ? 'l' : 'r'); saveUi();
      app.classList.remove('pv-drag');
      area.style.left = area.style.top = '';
      update();
      return;
    }
    showBig();
  };
  // 메뉴판을 내려서 원래 미리보기로 (작은 창에서 보던 장이 맨 위에 오게)
  function showBig() {
    const sr = stage.getBoundingClientRect();
    const ws = [...stage.querySelectorAll('.page-wrap')];
    const k = Math.max(0, ws.findIndex((w) => w.getBoundingClientRect().bottom > sr.top + 4));
    setSheet(false);
    if (ws.length < 2) return;
    setTimeout(() => { const w = stage.querySelectorAll('.page-wrap')[k]; if (w) stage.scrollTop += w.getBoundingClientRect().top - stage.getBoundingClientRect().top - 36; }, 380);
  }
  area.addEventListener('pointerup', end, true);
  area.addEventListener('pointercancel', end, true);
  area.addEventListener('click', (e) => { if (Date.now() - swallowClick < 450 && !e.target.closest('.pv-ctrl')) { e.stopPropagation(); e.preventDefault(); } }, true);

  // 키보드가 올라오면: 아래 탭 바를 숨기고, 작은 창은 키보드 위로
  const vv = window.visualViewport;
  if (vv) {
    const kb = () => {
      const gap = Math.max(0, innerHeight - vv.height - vv.offsetTop);
      const open = isMobile() && gap > 120;
      app.classList.toggle('kb-open', open);
      document.documentElement.style.setProperty('--kb', `${open ? gap : 0}px`);
    };
    vv.addEventListener('resize', kb); vv.addEventListener('scroll', kb);
  }
  update();
})();


/* 휴대폰: 입력창에서 글자를 드래그하면 꾸미기 도구(Aa)가 고른 글자 아래에 팝업으로
   - 도구 줄의 버튼을 그대로 본뜬 것이라 누르면 같은 기능이 실행됨 */
const fmtPop = h('div', { class: 'fmt-pop-sel', hidden: true, role: 'toolbar', 'aria-label': '고른 글자 꾸미기' });
document.body.append(fmtPop);
// textarea 안 글자 위치 (같은 모양의 보이지 않는 칸에 그 자리까지 글을 넣어 잼)
function caretXY(ta, pos) {
  const cs = getComputedStyle(ta);
  const m = document.createElement('div');
  ['fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing', 'wordSpacing', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'borderTopWidth', 'borderLeftWidth', 'boxSizing', 'textIndent', 'tabSize', 'wordBreak', 'overflowWrap']
    .forEach((k) => { m.style[k] = cs[k]; });
  Object.assign(m.style, { position: 'absolute', visibility: 'hidden', whiteSpace: 'pre-wrap', top: '0', left: '-9999px', width: `${ta.clientWidth}px`, borderStyle: 'solid', borderColor: 'transparent' });
  m.textContent = ta.value.slice(0, pos);
  const mk = document.createElement('span'); mk.textContent = '\u200b'; m.append(mk);
  document.body.append(m);
  const r = ta.getBoundingClientRect();
  const x = r.left + mk.offsetLeft - ta.scrollLeft, y = r.top + mk.offsetTop - ta.scrollTop, lh = mk.offsetHeight;
  m.remove();
  return { x, y, lh };
}
function buildFmtPop() {
  fmtPop.innerHTML = '';
  const src0 = [...document.querySelectorAll('#fmt-bar .ft-scroll > [data-g="fmt"], #fmt-bar .ft-scroll > [data-g="both"]')];
  src0.forEach((el) => {
    if (el.classList.contains('ft-sep')) return;
    const c = el.cloneNode(true);
    c.removeAttribute('id'); c.removeAttribute('data-g'); c.style.display = '';
    const orig = el.matches('button') ? [el] : [...el.querySelectorAll('button')];
    const copy = c.matches('button') ? [c] : [...c.querySelectorAll('button')];
    copy.forEach((b, i) => {
      b.addEventListener('pointerdown', (e) => e.preventDefault()); // 고른 글자 유지
      b.addEventListener('mousedown', (e) => e.preventDefault());
      b.addEventListener('click', (e) => {
        e.preventDefault(); e.stopPropagation();
        const o = orig[i]; if (!o) return;
        if (document.activeElement !== src) { try { src.focus({ preventScroll: true }); } catch (err) { src.focus(); } }
        // 색 · 모양을 고르는 창(▾ · 모자이크 · 메모)은 팝업을 닫고 열기
        if (o.classList.contains('ft-more') || /모자이크|메모/.test(o.textContent)) fmtPop.hidden = true;
        o.click();
        setTimeout(fmtPopSync, 60);
      });
    });
    fmtPop.append(c);
  });
}
let fmtPopT;
function fmtPopSync() {
  clearTimeout(fmtPopT);
  fmtPopT = setTimeout(() => {
    const popOpen = [...document.querySelectorAll('.pop')].some((x) => !x.hidden && x.getClientRects().length > 0);
    const has = !popOpen && isMobile() && document.activeElement === src && src.selectionStart !== src.selectionEnd && !!src.value.slice(src.selectionStart, src.selectionEnd).trim();
    if (!has) { fmtPop.hidden = true; return; }
    if (fmtPop.hidden || !fmtPop.children.length) buildFmtPop();
    fmtPop.hidden = false;
    const r = src.getBoundingClientRect();
    const end = caretXY(src, src.selectionEnd);
    const bw = fmtPop.offsetWidth, bh = fmtPop.offsetHeight;
    const vv = window.visualViewport;
    const vTop = vv ? vv.offsetTop : 0, vBot = vv ? vv.offsetTop + vv.height : innerHeight;
    // 고른 글자 아래 (휴대폰 기본 복사 메뉴는 보통 위에 뜸), 자리가 없으면 위로
    // 사파리는 고른 글자의 파란 바탕 · 손잡이를 모든 화면 위에 그려서, 팝업이 고른 글자에 닿으면 파란 바가 팝업 위로 보임
    // → 고른 글자와 멀리 떨어진 쪽(화면 위 또는 아래 끝)에 붙임
    const st = caretXY(src, src.selectionStart);
    const selTop = st.y - 24, selBot = end.y + end.lh + 34; // 손잡이 · 기본 메뉴 자리까지 여유
    const roomAbove = selTop - (vTop + 8), roomBelow = (vBot - 8) - selBot;
    let top;
    if (roomBelow >= bh) top = vBot - 8 - bh; // 아래 끝
    else if (roomAbove >= bh) top = vTop + 8; // 위 끝
    else top = roomBelow >= roomAbove ? vBot - 8 - bh : vTop + 8;
    fmtPop.style.top = `${top}px`;
    fmtPop.style.left = `${Math.max(8, (innerWidth - bw) / 2)}px`;
  }, 180);
}
src.addEventListener('scroll', () => { if (!fmtPop.hidden) fmtPopSync(); }, { passive: true });
src.addEventListener('blur', () => setTimeout(() => { if (document.activeElement !== src) fmtPop.hidden = true; }, 200));
document.addEventListener('pointerdown', (e) => { if (!fmtPop.hidden && !fmtPop.contains(e.target) && e.target !== src) fmtPop.hidden = true; });
if (window.visualViewport) visualViewport.addEventListener('resize', () => { if (!fmtPop.hidden) fmtPopSync(); });

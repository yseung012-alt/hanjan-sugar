/* 「한 잔의 당」 — 클라이언트 로직 (의존성 없음, 서버 없음) */
(function () {
  'use strict';

  var DATA = window.HANJAN_DATA;
  if (!DATA) return;
  var META = DATA.meta;
  var PRODUCTS = DATA.products;
  var CATS = DATA.categories;
  var PRIORITY = DATA.catPriority || {};
  var BY_ID = {};
  PRODUCTS.forEach(function (p) { BY_ID[p.id] = p; });

  var MEMO_KEY = 'hanjan-sugar-memo-v1';
  var TABS = ['home', 'today', 'compare', 'memo'];
  var CUBE_G = META.sugarCubeGrams || 3;

  var state = {
    cat: 'all',
    sort: 'genrank',
    basis: 'per1',
    tab: 'home',
    memo: [],
    fromLink: false,
    a: 'imalive-organic-kombucha-original',
    b: 'coca-cola-original-250',
    query: '',
    searchActive: false,
    searchLimit: 50,
    mfdsSort: 'relevance',
    todayQuery: '',
    todaySearchLimit: 12
  };

  var PRESETS = [
    { label: '골든브루 480mL ↔ 코카콜라 250mL', a: 'goldenbrew-organic-green-tea-kombucha', b: 'coca-cola-original-250' },
    { label: '티젠 스틱 ↔ 아임얼라이브 315mL', a: 'teazen-kombucha-lemon', b: 'imalive-organic-kombucha-original' },
    { label: '몬스터 울트라 ↔ 티젠 스틱', a: 'monster-ultra-355', b: 'teazen-kombucha-lemon' }
  ];

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function trimNum(x, d) {
    if (x == null || isNaN(x)) return '';
    var s = Number(x).toFixed(d == null ? 2 : d);
    if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s;
  }
  function fmtCubes(c) {
    var n = Number(c) || 0;
    if (Math.abs(n) < 0.005) return '0';
    if (n < 1) return trimNum(n, 2);
    return n.toFixed(1);
  }
  function dotClass(sugar) {
    var s = Number(sugar) || 0;
    if (s < 0.05) return 'dot dot--zero';
    if (s < 15) return 'dot dot--mid';
    return 'dot dot--high';
  }
  function vals(p, basis) {
    var v = basis === 'per500' ? p.per500 : p.per1;
    return {
      sugar: Number(v.sugar),
      cubes: Number(v.cubes),
      kcal: Number(v.kcal),
      caffeine: v.caffeine == null ? null : Number(v.caffeine)
    };
  }
  function cubesHTML(cubes) {
    var n = Number(cubes) || 0;
    var total = Math.max(10, Math.ceil(n - 1e-6));
    var out = '';
    for (var i = 0; i < total; i++) {
      var f = Math.max(0, Math.min(1, n - i));
      if (f >= 0.995) out += '<i class="cube cube--full"></i>';
      else if (f > 0.005) out += '<i class="cube cube--part" style="--fill:' + Math.round(f * 100) + '%"></i>';
      else out += '<i class="cube cube--empty"></i>';
    }
    return out;
  }
  function basisShort(p, basis) {
    if (basis === 'per1') {
      return p.form === 'concentrate' ? '1잔(원액 25g + 물)' : p.servingDesc;
    }
    if (p.form === 'stick') return '1스틱을 500mL에 탄 값';
    if (p.form === 'concentrate') return '원액 100g + 물 400mL (1:4)';
    if (p.servingVolumeMl === 500) return '500mL 그대로';
    return p.servingVolumeMl + 'mL를 500mL로 환산(×' + trimNum(500 / p.servingVolumeMl, 3) + ')';
  }
  function servingLine(p, basis) {
    return basis === 'per1'
      ? '1회 제공량 · ' + basisShort(p, 'per1')
      : '500mL 기준 · ' + basisShort(p, 'per500');
  }
  function cafText(p, basis) {
    var v = vals(p, basis);
    if (v.caffeine == null) return null;
    var s = trimNum(v.caffeine) + ' mg';
    if (String(p.caffeineDisplay || '').indexOf('이하') >= 0) s += ' 이하';
    return s;
  }
  function basisCaption(basis) {
    if (basis === 'per1') {
      return '지금은 ‘1회 제공량’ 기준 — 스틱 1개, 병·캔 1개, 유자차 1잔(원액 25g). 제품 표시사항의 1회 제공량 값 그대로입니다.';
    }
    return '지금은 ‘500mL 기준’ — 스틱은 1스틱을 500mL에 탄 값 그대로, 병·캔은 같은 농도로 500mL를 마셨을 때(× 500 ÷ 용량), 유자차는 1:4 희석 500mL(원액 100g + 물 400mL).';
  }

  /* ───────────── 장보기 메모 저장 ───────────── */
  function loadMemo() {
    try {
      var raw = localStorage.getItem(MEMO_KEY);
      if (!raw) return [];
      var arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr.filter(function (id) { return !!BY_ID[id]; }) : [];
    } catch (e) { return []; }
  }
  function saveMemo() {
    try { localStorage.setItem(MEMO_KEY, JSON.stringify(state.memo)); } catch (e) { /* 저장 불가 환경 무시 */ }
  }
  function buildShareUrl() {
    var origin = (location.origin && location.origin !== 'null') ? location.origin : '';
    var q = state.memo.length ? '?list=' + state.memo.map(encodeURIComponent).join(',') : '';
    return origin + location.pathname + q + '#memo';
  }

  /* ───────────── ① 오늘 한 잔 ───────────── */
  function visibleProducts() {
    var list = PRODUCTS.filter(function (p) { return state.cat === 'all' || p.cat === state.cat; });
    var grRank = function (p) { return p.genrank ? p.genrank.rank : 999; };
    var grScore = function (p) { return (p.genrank && p.genrank.score != null) ? p.genrank.score : -1; };
    var sug = function (p) { return vals(p, state.basis).sugar; };
    list.sort(function (a, b) {
      if (state.sort === 'sugar-asc') {
        return (sug(a) - sug(b)) || (grRank(a) - grRank(b)) || (a.index - b.index);
      }
      if (state.sort === 'sugar-desc') {
        return (sug(b) - sug(a)) || (grRank(a) - grRank(b)) || (a.index - b.index);
      }
      if (state.sort === 'caf-desc') {
        var ca = vals(a, state.basis).caffeine;
        var cb = vals(b, state.basis).caffeine;
        if (ca == null && cb == null) return (grRank(a) - grRank(b)) || (a.index - b.index);
        if (ca == null) return 1;
        if (cb == null) return -1;
        return (cb - ca) || (grRank(a) - grRank(b)) || (a.index - b.index);
      }
      return (PRIORITY[a.cat] - PRIORITY[b.cat]) || (grRank(a) - grRank(b)) || (grScore(b) - grScore(a)) || (a.index - b.index);
    });
    return list;
  }

  function cardHTML(p) {
    var v = vals(p, state.basis);
    var g = p.genrank;
    var inMemo = state.memo.indexOf(p.id) >= 0;
    var badge = g
      ? '<span class="gr-badge">' + esc(g.shortBadge) + (g.scoreText ? ' <span class="gr-score">· ' + esc(g.scoreText) + '</span>' : '') + '</span>'
      : '<span class="gr-badge gr-badge--none">GenRank 미측정 · 대조군</span>';
    var caf = v.caffeine == null
      ? '<span class="badge-tbd">미표기</span>'
      : '<span class="badge-caf">' + esc(cafText(p, state.basis)) + '</span>';
    return '<article class="card" data-id="' + esc(p.id) + '" tabindex="0" aria-label="' + esc(p.name) + ' — 영양정보 라벨 열기">' +
      '<div class="card-top">' + badge +
        '<button type="button" class="memo-btn" data-memo="' + esc(p.id) + '" aria-pressed="' + inMemo + '" aria-label="' + esc(p.name) + ' 장보기 메모 ' + (inMemo ? '빼기' : '담기') + '">' + (inMemo ? '✓ 담김' : '＋ 담기') + '</button>' +
      '</div>' +
      '<p class="card-brand">' + esc(p.brand) + '</p>' +
      '<h3 class="card-name">' + esc(p.shortName) + '</h3>' +
      '<p class="card-serving">' + esc(servingLine(p, state.basis)) + '</p>' +
      '<div class="card-sugar">' +
        '<div class="sugar-line">' +
          '<span class="' + dotClass(v.sugar) + '" aria-hidden="true"></span>' +
          '<span class="sugar-num">' + esc(trimNum(v.sugar)) + '<small>g</small></span>' +
          '<span class="sugar-eq">= 각설탕 <b>' + esc(fmtCubes(v.cubes)) + '</b>개</span>' +
        '</div>' +
        '<div class="cubes" role="img" aria-label="각설탕 ' + esc(fmtCubes(v.cubes)) + '개 (1개 = 3g)">' + cubesHTML(v.cubes) + '</div>' +
      '</div>' +
      '<dl class="facts">' +
        '<div class="fact"><dt>열량</dt><dd><span class="num">' + esc(trimNum(v.kcal)) + '</span> kcal</dd></div>' +
        '<div class="fact"><dt>카페인</dt><dd>' + caf + '</dd></div>' +
        '<div class="fact fact--wide"><dt>대체당</dt><dd>' + esc(p.altText) + '</dd></div>' +
      '</dl>' +
    '</article>';
  }

  function renderHome() {
    var chips = $('catChips');
    if (chips) {
      var counts = { all: PRODUCTS.length };
      PRODUCTS.forEach(function (p) { counts[p.cat] = (counts[p.cat] || 0) + 1; });
      chips.innerHTML = CATS.map(function (c) {
        var chipLabel = c.id === 'all' ? 'GenRank' : c.label;
        return '<button type="button" class="chip" data-cat="' + esc(c.id) + '" aria-pressed="' + (state.cat === c.id) + '">' +
          esc(chipLabel) + ' <span class="n">' + (counts[c.id] || 0) + '</span></button>';
      }).join('');
    }
    var list = visibleProducts();
    $('cardGrid').innerHTML = list.map(cardHTML).join('');
    var catLabel = (CATS.filter(function (c) { return c.id === state.cat; })[0] || CATS[0]).label;
    var sortNames = { 'genrank': 'GenRank AI 추천순', 'sugar-asc': '당류 낮은 순', 'sugar-desc': '당류 높은 순', 'caf-desc': '카페인 높은 순' };
    var isAll = state.cat === 'all';
    var countLead = isAll
      ? (state.sort === 'genrank' ? '기본 보기 ' : '') + 'GenRank <b>' + list.length + '</b>개'
      : 'GenRank ' + esc(catLabel) + ' <b>' + list.length + '</b>개';
    var mfdsHint = '검색 시 식약처 <b>' + MFDS_TOTAL_LABEL + '</b>건';
    $('listCount').innerHTML =
      '<span class="lm-main">' + countLead + ' · ' + mfdsHint + '</span>' +
      '<span class="lm-sub">' + esc(sortNames[state.sort]) + ' · ' + (state.basis === 'per1' ? '1회 제공량 기준' : '500mL 기준') + '</span>';
    $('basisCaption').textContent = basisCaption(state.basis);
  }

  /* ───────────── ② 한 잔 vs 한 캔 ───────────── */
  function sortedForSelect() {
    return PRODUCTS.slice().sort(function (a, b) {
      var ra = a.genrank ? a.genrank.rank : 999;
      var rb = b.genrank ? b.genrank.rank : 999;
      return (PRIORITY[a.cat] - PRIORITY[b.cat]) || (ra - rb) || (a.index - b.index);
    });
  }
  function fillSelect(el, value) {
    var groups = CATS.filter(function (c) { return c.id !== 'all'; });
    var order = sortedForSelect();
    var html = groups.map(function (c) {
      var opts = order.filter(function (p) { return p.cat === c.id; }).map(function (p) {
        return '<option value="' + esc(p.id) + '">' + esc(p.name) + '</option>';
      }).join('');
      return '<optgroup label="' + esc(c.label) + '">' + opts + '</optgroup>';
    }).join('');
    el.innerHTML = html;
    el.value = value;
  }
  function renderSelects() {
    fillSelect($('selA'), state.a);
    fillSelect($('selB'), state.b);
    var row = $('presetRow');
    row.innerHTML = '<span class="preset-label">빠른 비교</span>' + PRESETS.map(function (pr, i) {
      var on = pr.a === state.a && pr.b === state.b;
      return '<button type="button" class="preset" data-preset="' + i + '" aria-pressed="' + on + '">' + esc(pr.label) + '</button>';
    }).join('');
  }
  function vsCol(tag, p, v) {
    return '<section class="vs-col" aria-label="' + tag + ' · ' + esc(p.name) + '">' +
      '<span class="vs-col-tag">' + tag + '</span>' +
      '<p class="vs-brand">' + esc(p.brand) + '</p>' +
      '<h3 class="vs-name">' + esc(p.shortName) + '</h3>' +
      '<p class="vs-serving">' + esc(servingLine(p, state.basis)) + '</p>' +
      '<div class="vs-sugar">' +
        '<div class="sugar-line">' +
          '<span class="' + dotClass(v.sugar) + '" aria-hidden="true"></span>' +
          '<span class="sugar-num">' + esc(trimNum(v.sugar)) + '<small>g</small></span>' +
        '</div>' +
        '<p class="vs-eq">= 각설탕 <b>' + esc(fmtCubes(v.cubes)) + '</b>개</p>' +
        '<div class="cubes" role="img" aria-label="각설탕 ' + esc(fmtCubes(v.cubes)) + '개">' + cubesHTML(v.cubes) + '</div>' +
      '</div>' +
    '</section>';
  }
  function cmpTableHTML(a, b, va, vb) {
    var basisLabel = state.basis === 'per1' ? '1회 제공량 기준' : '500mL 기준';
    function row(label, ca, cb, cls) {
      var c = cls ? ' class="' + cls + '"' : '';
      return '<tr><th scope="row">' + esc(label) + '</th><td' + c + '>' + ca + '</td><td' + c + '>' + cb + '</td></tr>';
    }
    function cafCell(v) {
      return v.caffeine == null
        ? '<span class="badge-tbd">미표기</span>'
        : '<span class="num">' + esc(trimNum(v.caffeine)) + '</span> mg';
    }
    var dotA = dotClass(va.sugar).replace('dot ', '');
    var dotB = dotClass(vb.sugar).replace('dot ', '');
    var thead = '<thead><tr>' +
      '<th scope="col">항목</th>' +
      '<th scope="col"><span class="t-tag">A</span><span class="t-brand">' + esc(a.brand) + '</span><span class="t-name">' + esc(a.shortName) + '</span></th>' +
      '<th scope="col"><span class="t-tag">B</span><span class="t-brand">' + esc(b.brand) + '</span><span class="t-name">' + esc(b.shortName) + '</span></th>' +
      '</tr></thead>';
    var tbody = '<tbody>' +
      row('당류', '<span class="dot ' + dotA + '" aria-hidden="true"></span><span class="num">' + esc(trimNum(va.sugar)) + '</span> g', '<span class="dot ' + dotB + '" aria-hidden="true"></span><span class="num">' + esc(trimNum(vb.sugar)) + '</span> g', 'num') +
      row('각설탕(3g)', '<span class="num">' + esc(fmtCubes(va.cubes)) + '</span>개', '<span class="num">' + esc(fmtCubes(vb.cubes)) + '</span>개', 'num') +
      row('열량', '<span class="num">' + esc(trimNum(va.kcal)) + '</span> kcal', '<span class="num">' + esc(trimNum(vb.kcal)) + '</span> kcal', 'num') +
      row('카페인', cafCell(va), cafCell(vb), 'num') +
      row('대체당', esc(a.altText), esc(b.altText)) +
      row('1회 제공량', esc(a.servingDesc), esc(b.servingDesc)) +
      '</tbody>';
    return '<caption class="sr-only">' + esc(a.name) + '와 ' + esc(b.name) + ' 비교 — ' + basisLabel + '</caption>' + thead + tbody;
  }
  function summaryHTML(a, b, va, vb) {
    var basisWord = state.basis === 'per1' ? '1회 제공량 기준' : '500mL 기준';
    var A = esc(a.sentenceName), B = esc(b.sentenceName);
    var d = Math.abs(va.sugar - vb.sugar);
    var main;
    if (d < 0.005) {
      main = basisWord + ' 당류는 둘 다 <span class="num">' + esc(trimNum(va.sugar)) + '</span>g로 같습니다(각설탕 <span class="num">' + esc(fmtCubes(va.cubes)) + '</span>개).';
    } else {
      var hi = va.sugar > vb.sugar ? A : B;
      main = basisWord + ' · ' + A + ' <span class="num">' + esc(trimNum(va.sugar)) + '</span>g(각설탕 <span class="num">' + esc(fmtCubes(va.cubes)) + '</span>개) vs ' +
        B + ' <span class="num">' + esc(trimNum(vb.sugar)) + '</span>g(각설탕 <span class="num">' + esc(fmtCubes(vb.cubes)) + '</span>개) — 차이 <span class="num">' + esc(trimNum(d)) + '</span>g, 각설탕 <span class="num">' + esc(fmtCubes(d / CUBE_G)) + '</span>개. 더 많은 쪽은 ' + hi + '.';
    }
    var sub;
    if (va.caffeine != null && vb.caffeine != null) {
      var dc = Math.abs(va.caffeine - vb.caffeine);
      if (dc < 0.005) {
        sub = '카페인은 둘 다 ' + trimNum(va.caffeine) + 'mg입니다.';
      } else {
        sub = '카페인 ' + trimNum(va.caffeine) + 'mg vs ' + trimNum(vb.caffeine) + 'mg — 차이 ' + trimNum(dc) + 'mg. 더 많은 쪽은 ' + (va.caffeine > vb.caffeine ? A : B) + '.';
      }
    } else if (va.caffeine != null) {
      sub = '카페인은 ' + A + ' ' + trimNum(va.caffeine) + 'mg 표시 · ' + B + ' 미표기.';
    } else if (vb.caffeine != null) {
      sub = '카페인은 ' + B + ' ' + trimNum(vb.caffeine) + 'mg 표시 · ' + A + ' 미표기.';
    } else {
      sub = '카페인은 두 제품 모두 mg 표시가 없어 ‘미표기’로 둡니다.';
    }
    var foot = '표시된 영양성분 수치의 비교이며, 우열이나 건강 효능 판정이 아닙니다. ' +
      (state.basis === 'per500'
        ? '스틱은 1스틱을 500mL에 탄 값 그대로, 병·캔은 같은 농도로 500mL를 마셨을 때, 유자차는 1:4 희석 500mL 기준입니다.'
        : '1회 제공량은 스틱 1개·병/캔 1개·유자차 1잔(원액 25g) 기준입니다.');
    return '<span class="summary-tag">차이 요약</span>' +
      '<p class="summary-main">' + main + '</p>' +
      '<p class="summary-sub">' + sub + '</p>' +
      '<p class="summary-foot">' + foot + '</p>';
  }
  function renderCompare() {
    var a = BY_ID[state.a], b = BY_ID[state.b];
    if (!a || !b) return;
    var va = vals(a, state.basis), vb = vals(b, state.basis);
    $('vsGrid').innerHTML = vsCol('A', a, va) + vsCol('B', b, vb);
    $('cmpTable').innerHTML = cmpTableHTML(a, b, va, vb);
    $('cmpSummary').innerHTML = summaryHTML(a, b, va, vb);
    $('cmpBasisCaption').textContent = state.basis === 'per1'
      ? '두 제품 모두 1회 제공량(스틱 1개·병/캔 1개·유자차 1잔) 기준으로 비교합니다.'
      : '두 제품 모두 500mL 기준으로 비교합니다 — 스틱은 1스틱을 500mL에 탄 값, 병·캔은 같은 농도 500mL 환산, 유자차는 1:4 희석 500mL.';
    if ($('selA').value !== state.a) $('selA').value = state.a;
    if ($('selB').value !== state.b) $('selB').value = state.b;
    Array.prototype.forEach.call(document.querySelectorAll('#presetRow .preset'), function (btn, i) {
      btn.setAttribute('aria-pressed', String(PRESETS[i].a === state.a && PRESETS[i].b === state.b));
    });
  }

  /* ───────────── ③ 장보기 메모 ───────────── */
  function memoItemHTML(p) {
    var v = vals(p, state.basis);
    var caf = v.caffeine == null ? '미표기' : trimNum(v.caffeine) + ' mg';
    return '<div class="memo-item">' +
      '<div class="memo-main">' +
        '<p class="memo-brand">' + esc(p.brand) + '</p>' +
        '<h3 class="memo-name">' + esc(p.name) + '</h3>' +
        '<p class="memo-facts"><span class="' + dotClass(v.sugar) + '" aria-hidden="true"></span> 당류 <span class="num">' + esc(trimNum(v.sugar)) + '</span> g · 각설탕 <span class="num">' + esc(fmtCubes(v.cubes)) + '</span>개 · <span class="num">' + esc(trimNum(v.kcal)) + '</span> kcal · 카페인 ' + esc(caf) + '</p>' +
      '</div>' +
      '<div class="memo-actions">' +
        '<button type="button" class="mini-btn" data-open="' + esc(p.id) + '">라벨</button>' +
        '<button type="button" class="mini-btn mini-btn--remove" data-memo="' + esc(p.id) + '">빼기</button>' +
      '</div>' +
    '</div>';
  }
  function renderMemo() {
    var notice = $('memoNotice');
    notice.hidden = !state.fromLink;
    if (state.fromLink) notice.textContent = '공유 링크(?list=)에서 장보기 메모 ' + state.memo.length + '개를 불러왔어요.';
    var memoCap = $('memoBasisCaption');
    if (memoCap) memoCap.textContent = state.basis === 'per1'
      ? '합계는 1회 제공량 기준입니다 — 스틱 1개, 병·캔 1개, 유자차 1잔(원액 25g).'
      : '합계는 500mL 기준입니다 — 스틱은 1스틱을 500mL에 탄 값 그대로, 병·캔은 같은 농도 500mL 환산, 유자차는 1:4 희석 500mL.';
    var share = $('memoShare');
    if (!state.memo.length) {
      $('memoSummary').innerHTML = '';
      $('memoList').innerHTML = '<div class="memo-empty"><p>아직 담은 음료가 없어요.<br>‘오늘 한 잔’에서 마음에 드는 음료의 <b>＋ 담기</b>를 눌러 보세요.</p>' +
        '<button type="button" class="btn btn--ghost" data-goto="home">오늘 한 잔 보기 →</button></div>';
      share.hidden = true;
      return;
    }
    share.hidden = false;
    var sugar = 0, cubes = 0, kcal = 0, cafSum = 0, cafN = 0, tbd = 0;
    state.memo.forEach(function (id) {
      var v = vals(BY_ID[id], state.basis);
      sugar += v.sugar; cubes += v.cubes; kcal += v.kcal;
      if (v.caffeine == null) tbd += 1; else { cafSum += v.caffeine; cafN += 1; }
    });
    var basisText = state.basis === 'per1' ? '1회 제공량 기준 합계' : '500mL 기준 합계';
    $('memoSummary').innerHTML =
      '<div class="memo-totals">' +
        '<div><span>합계 당류</span><b>' + esc(trimNum(sugar)) + '<small>g</small></b></div>' +
        '<div><span>합계 각설탕</span><b>' + esc(fmtCubes(cubes)) + '<small>개</small></b></div>' +
        '<div><span>합계 열량</span><b>' + esc(trimNum(kcal)) + '<small>kcal</small></b></div>' +
      '</div>' +
      '<p class="memo-basis-note">' + basisText + ' · 카페인 ' + (cafN ? '표시 제품 합 ' + trimNum(cafSum) + 'mg' : '표시 없음') + (tbd ? ' · 미표기 ' + tbd + '개' : '') + '</p>';
    $('memoList').innerHTML = state.memo.map(function (id) { return memoItemHTML(BY_ID[id]); }).join('');
    $('shareUrl').value = buildShareUrl();
  }
  function renderMemoBar() {
    var bar = $('memoBar');
    var show = state.memo.length > 0 && state.tab !== 'memo';
    bar.hidden = !show;
    var count = $('tabMemoCount');
    count.hidden = state.memo.length === 0;
    count.textContent = String(state.memo.length);
    if (!show) return;
    $('memoBarCount').textContent = String(state.memo.length);
    var cubes = state.memo.reduce(function (s, id) { return s + vals(BY_ID[id], state.basis).cubes; }, 0);
    $('memoBarCubes').textContent = fmtCubes(cubes);
  }

  function toggleMemo(id, origin) {
    if (!BY_ID[id]) return;
    var i = state.memo.indexOf(id);
    var added = i < 0;
    if (added) state.memo.push(id); else state.memo.splice(i, 1);
    saveMemo();
    renderAll();
    if (origin === 'card') {
      var b1 = document.querySelector('#cardGrid [data-memo="' + id + '"]');
      if (b1) b1.focus();
    } else if (origin === 'dialog') {
      var b2 = document.querySelector('#dlgBody [data-memo]');
      if (b2) b2.focus();
    }
    if (origin !== 'silent') {
      toast(added ? '장보기 메모에 담았어요 (' + state.memo.length + '개)' : '장보기 메모에서 뺐어요 (' + state.memo.length + '개)');
    }
  }

  /* ───────────── 상세 라벨 모달 ───────────── */
  var currentLabelId = null;
  var currentMfdsIndex = -1;
  function cafCellModal(v) {
    return v == null ? '<span class="badge-tbd">미표기</span>' : '<span class="num">' + esc(trimNum(v)) + '</span> mg';
  }
  function dialogHTML(p) {
    var v1 = p.per1, v500 = p.per500;
    var inMemo = state.memo.indexOf(p.id) >= 0;
    var metaRows = [];
    metaRows.push(['대체당', esc(p.altText)]);
    if (p.otherSweetenersNote && p.otherSweetenersNote.indexOf('대체당 없음') !== 0) metaRows.push(['기타 표기', esc(p.otherSweetenersNote)]);
    if (p.mixNote) metaRows.push(['섭취 방법', esc(p.mixNote)]);
    if (p.caffeineDisplay && p.caffeine != null) metaRows.push(['카페인 표기', esc(p.caffeineDisplay)]);
    if (p.caffeineNote) metaRows.push(['카페인 메모', esc(p.caffeineNote)]);
    if (p.notes) metaRows.push(['비고', esc(p.notes)]);

    var label = '<section class="label-sheet" aria-label="영양정보 라벨">' +
      '<div class="label-head">' +
        '<p class="label-title">영양정보</p>' +
        '<p class="label-serving">1회 제공량 ' + esc(p.servingDesc) + '<br>대표 맛 기준</p>' +
      '</div>' +
      '<table class="label-table">' +
        '<thead><tr><th scope="col">1회 제공량당</th><th scope="col">함량</th></tr></thead>' +
        '<tbody>' +
          '<tr><th scope="row">열량</th><td>' + esc(trimNum(v1.kcal)) + ' kcal</td></tr>' +
          '<tr><th scope="row">당류</th><td><span class="' + dotClass(v1.sugar) + '" aria-hidden="true"></span>' + esc(trimNum(v1.sugar)) + ' g<span class="eq">각설탕 ' + esc(fmtCubes(v1.cubes)) + '개</span></td></tr>' +
          '<tr><th scope="row">탄수화물</th><td>' + (p.carb == null ? '<span class="badge-tbd">미표기</span>' : esc(trimNum(p.carb)) + ' g') + '</td></tr>' +
          '<tr><th scope="row">나트륨</th><td>' + (p.sodium == null ? '<span class="badge-tbd">미표기</span>' : esc(trimNum(p.sodium)) + ' mg') + '</td></tr>' +
          '<tr><th scope="row">카페인</th><td>' + cafCellModal(v1.caffeine) + '</td></tr>' +
        '</tbody>' +
      '</table>' +
      '<div class="label-rule" aria-hidden="true"></div>' +
      '<div class="label-500"><span class="l500-tag">500mL 기준</span>' +
        '당류 <b class="num">' + esc(trimNum(v500.sugar)) + ' g</b>(각설탕 <b class="num">' + esc(fmtCubes(v500.cubes)) + '개</b>) · 열량 <b class="num">' + esc(trimNum(v500.kcal)) + ' kcal</b> · 카페인 ' +
        (v500.caffeine == null ? '<span class="badge-tbd">미표기</span>' : '<b class="num">' + esc(trimNum(v500.caffeine)) + ' mg</b>') +
        '<br><span class="ev-basis">' + esc(v500.basis) + '</span>' +
      '</div>' +
    '</section>';

    var meta = '<section class="dlg-section" aria-label="제품 표기 메모">' +
      '<p class="section-tag">제품 표기 메모</p>' +
      '<dl class="meta-rows">' + metaRows.map(function (r) {
        return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>';
      }).join('') + '</dl>' +
    '</section>';

    var g = p.genrank;
    var evidence;
    if (!g) {
      evidence = '<section class="dlg-section" aria-label="GenRank 측정 근거">' +
        '<p class="section-tag">GENRANK 측정 근거</p>' +
        '<p class="ev-line">GenRank 질문·카테고리 상위 측정에 없는 <b>대조군</b> 제품입니다.</p>' +
        '<p class="ev-note">AI 추천 순위와 같은 양식으로 나란히 놓기 위해 함께 담은 일반 음료로, GenRank.com 순위는 없습니다.</p>' +
        '<p class="ev-basis">에디션 ' + esc(META.edition) + ' · ' + esc(META.editionDate) + ' 측정 · 방법론 v' + esc(META.methodology) + ' · GenRank API ' + esc(META.apiVersion) + '</p>' +
        '<div class="ev-links"><a class="ev-link" href="' + esc((META.pages && META.pages.softdrinks_category) || 'https://www.genrank.com/ko-kr/c/products-food-softdrinks') + '" target="_blank" rel="noopener noreferrer">GenRank.com 탄산음료 카테고리 ↗</a></div>' +
      '</section>';
    } else if (g.kind === 'question') {
      var parts = String(g.mentions || '').split('/');
      var mentionLine = parts.length === 2 ? (parts[1] + '개 답변 중 ' + parts[0] + '개에서 언급 (' + g.mentions + ')') : g.mentions;
      evidence = '<section class="dlg-section" aria-label="GenRank 측정 근거">' +
        '<p class="section-tag">GENRANK 측정 근거</p>' +
        '<p class="ev-line">질문 “' + esc(g.question.text) + '” → <b>' + g.rank + '위</b></p>' +
        '<dl class="ev-rows">' +
          '<div><dt>언급</dt><dd>' + esc(mentionLine) + '</dd></div>' +
          '<div><dt>질문 순위</dt><dd>' + g.rank + '위 · 점수 <span class="num">' + g.score.toFixed(1) + '</span> (' + esc(g.ci || '') + ')</dd></div>' +
          '<div><dt>에디션</dt><dd>' + esc(g.edition) + ' · ' + esc(g.editionDate) + ' · 방법론 v' + esc(META.methodology) + '</dd></div>' +
          '<div><dt>측정 패널</dt><dd class="soft">' + esc(META.panelText) + '</dd></div>' +
        '</dl>' +
        '<p class="ev-note">' + esc(META.genrankNote) + ' 질문 하나의 수치는 흐름 참고용이며, AI 추천은 품질 순위가 아닙니다.</p>' +
        '<div class="ev-links">' +
          '<a class="ev-link" href="' + esc(g.question.pageUrl) + '" target="_blank" rel="noopener noreferrer">GenRank에서 이 질문 보기 ↗</a>' +
          (g.entityUrl ? '<a class="ev-link" href="' + esc(g.entityUrl) + '" target="_blank" rel="noopener noreferrer">브랜드 페이지 ↗</a>' : '') +
        '</div>' +
      '</section>';
    } else {
      evidence = '<section class="dlg-section" aria-label="GenRank 측정 근거">' +
        '<p class="section-tag">GENRANK 측정 근거</p>' +
        '<p class="ev-line">카테고리 “' + esc(g.category.name) + '” → <b>' + g.rank + '위</b></p>' +
        '<dl class="ev-rows">' +
          '<div><dt>카테고리</dt><dd>' + esc(g.category.name) + ' · 질문 ' + g.category.questions + '개 · 브랜드 ' + g.category.brands + '개</dd></div>' +
          '<div><dt>순위·점수</dt><dd>' + g.rank + '위 · 점수 <span class="num">' + g.score.toFixed(1) + '</span></dd></div>' +
          '<div><dt>에디션</dt><dd>' + esc(g.edition) + ' · ' + esc(g.editionDate) + ' · 방법론 v' + esc(META.methodology) + '</dd></div>' +
          '<div><dt>측정 패널</dt><dd class="soft">' + esc(META.panelText) + '</dd></div>' +
        '</dl>' +
        '<p class="ev-note">카테고리 순위·점수는 GenRank API /categories/{key}/rankings 응답값입니다. GenRank는 브랜드 단위 순위이며, 이 제품은 그 브랜드의 대표 맛입니다.</p>' +
        '<div class="ev-links">' +
          '<a class="ev-link" href="' + esc(g.category.pageUrl) + '" target="_blank" rel="noopener noreferrer">GenRank에서 이 카테고리 보기 ↗</a>' +
          (g.entityUrl ? '<a class="ev-link" href="' + esc(g.entityUrl) + '" target="_blank" rel="noopener noreferrer">브랜드 페이지 ↗</a>' : '') +
        '</div>' +
      '</section>';
    }

    var sources = '<section class="dlg-section" aria-label="공식 출처">' +
      '<p class="section-tag">공식 출처 · 제품 표시 영양성분</p>' +
      '<ol class="source-list">' + p.sources.map(function (s) {
        return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.label) + '</a></li>';
      }).join('') + '</ol>' +
    '</section>';

    var actions = '<div class="dlg-actions">' +
      '<button type="button" class="btn btn--primary" data-memo="' + esc(p.id) + '">' + (inMemo ? '✓ 장보기 메모에서 빼기' : '＋ 장보기 메모에 담기') + '</button>' +
      '<button type="button" class="btn btn--ghost" data-today-genrank="' + esc(p.id) + '">＋ 오늘 기록</button>' +
      '<button type="button" class="btn btn--ghost" data-close>닫기</button>' +
    '</div>' +
    '<p class="dlg-disclaimer">' + esc(META.footerLine2) + '<br>' + esc(META.footerLine1) + '</p>';

    return label + meta + evidence + sources + actions;
  }
  function renderDialog(p) {
    $('dlgTitle').textContent = p.name;
    $('dlgSub').textContent = p.brand + ' · 1회 제공량 ' + p.servingDesc + ' · 대표 맛 기준';
    $('dlgBody').innerHTML = dialogHTML(p);
  }
  function openLabel(id) {
    var p = BY_ID[id];
    if (!p) return;
    currentLabelId = id;
    currentMfdsIndex = -1;
    renderDialog(p);
    var dlg = $('labelDialog');
    if (typeof dlg.showModal === 'function') {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute('open', '');
    }
    $('dlgBody').scrollTop = 0;
  }
  function closeLabel() {
    var dlg = $('labelDialog');
    if (dlg.open && typeof dlg.close === 'function') dlg.close();
    else dlg.removeAttribute('open');
    currentLabelId = null;
    currentMfdsIndex = -1;
  }

  /* ═══════════════ v2: 통합 검색 (GenRank 19 + 식약처 39,539) ═══════════════ */
  var MFDS = {
    state: 'idle', // idle | loading | ready | error
    promise: null,
    meta: null,
    cats: [],
    rows: [],
    error: null
  };
  var MFDS_URL = 'data/mfds_index.json';
  var MFDS_TOTAL_LABEL = '39,539';

  function normQ(s) {
    return String(s == null ? '' : s).toLowerCase().replace(/\s+/g, ' ').trim();
  }
  function toNumOrNull(x) {
    if (x == null || x === '') return null;
    var n = Number(x);
    return (isFinite(n)) ? n : null;
  }
  function round2(x) { return Math.round((Number(x) || 0) * 100) / 100; }

  function genrankHay(p) {
    return (p.name + ' ' + (p.shortName || '') + ' ' + p.brand + ' ' + (p.altText || '') + ' ' + p.servingDesc + ' ' + p.cat).toLowerCase();
  }
  function searchGenrank(q) {
    var nq = normQ(q);
    if (!nq) return [];
    var toks = nq.split(' ');
    var list = PRODUCTS.filter(function (p) {
      var hay = genrankHay(p);
      for (var i = 0; i < toks.length; i++) if (hay.indexOf(toks[i]) < 0) return false;
      return true;
    });
    var grRank = function (p) { return p.genrank ? p.genrank.rank : 999; };
    var grScore = function (p) { return (p.genrank && p.genrank.score != null) ? p.genrank.score : -1; };
    list.sort(function (a, b) {
      return (PRIORITY[a.cat] - PRIORITY[b.cat]) || (grRank(a) - grRank(b)) || (grScore(b) - grScore(a)) || (a.index - b.index);
    });
    return list;
  }

  function mfdsBasisLabel(r) {
    return r.basis === '100g' ? '100g 기준' : (trimNum(r.ml) + 'mL 기준');
  }
  function mfdsCode(r) { return 'P109-' + (r.code || ''); }
  function mfdsNeedWarn(r) { return Number(r.sugar) > 60; }

  function decodeMfds(d) {
    var cats = d.cats || [];
    var raw = d.rows || [];
    var rows = new Array(raw.length);
    for (var i = 0; i < raw.length; i++) {
      var a = raw[i];
      var name = a[0] || '';
      var brand = a[1] || '';
      var cat = cats[a[2]] || '';
      var r = {
        i: i,
        name: name,
        brand: brand,
        cat: cat,
        ml: a[3] == null ? 100 : Number(a[3]),
        sugar: a[4] == null ? 0 : Number(a[4]),
        kcal: a[5] == null ? null : Number(a[5]),
        basis: a[6] === 1 ? '100g' : '100ml',
        sweet: a[7] || '',
        code: a[8] || '',
        nameL: name.toLowerCase(),
        brandL: brand.toLowerCase()
      };
      r.hay = (name + ' ' + brand + ' ' + cat).toLowerCase();
      rows[i] = r;
    }
    return rows;
  }

  function loadMfds() {
    if (MFDS.state === 'ready') return Promise.resolve(MFDS);
    if (MFDS.state === 'loading') return MFDS.promise;
    MFDS.state = 'loading';
    MFDS.error = null;
    var p = fetch(MFDS_URL, { credentials: 'omit' }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    }).then(function (d) {
      MFDS.meta = d.meta || {};
      MFDS.cats = d.cats || [];
      MFDS.rows = decodeMfds(d);
      MFDS.state = 'ready';
      onMfdsReady();
      return MFDS;
    }).catch(function (err) {
      MFDS.state = 'error';
      MFDS.error = err;
      onMfdsError();
      throw err;
    });
    MFDS.promise = p;
    p.catch(function () {});
    return p;
  }
  function onMfdsReady() {
    if (state.searchActive) renderSearch();
    if (state.todayQuery) renderTodaySearch();
  }
  function onMfdsError() {
    if (state.searchActive) renderSearch();
    if (state.todayQuery) renderTodaySearch();
  }

  function searchMfds(q, sort, limit) {
    var nq = normQ(q);
    if (!nq || MFDS.state !== 'ready') return { total: 0, rows: [] };
    var toks = nq.split(' ');
    var first = toks[0];
    var out = [];
    var rows = MFDS.rows;
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      var ok = true;
      for (var k = 0; k < toks.length; k++) {
        if (r.hay.indexOf(toks[k]) < 0) { ok = false; break; }
      }
      if (!ok) continue;
      var b;
      if (r.nameL.indexOf(nq) === 0) b = 0;
      else if (r.nameL.indexOf(first) === 0) b = 1;
      else if (r.nameL.indexOf(first) >= 0) b = 2;
      else if (r.brandL.indexOf(first) >= 0) b = 3;
      else b = 4;
      out.push({ r: r, b: b });
    }
    if (sort === 'sugar-asc') {
      out.sort(function (x, y) { return (x.r.sugar - y.r.sugar) || (x.b - y.b) || (x.r.name.length - y.r.name.length) || x.r.name.localeCompare(y.r.name); });
    } else if (sort === 'sugar-desc') {
      out.sort(function (x, y) { return (y.r.sugar - x.r.sugar) || (x.b - y.b) || (x.r.name.length - y.r.name.length) || x.r.name.localeCompare(y.r.name); });
    } else {
      out.sort(function (x, y) { return (x.b - y.b) || (x.r.name.length - y.r.name.length) || (x.r.sugar - y.r.sugar) || x.r.name.localeCompare(y.r.name); });
    }
    return { total: out.length, rows: out.slice(0, limit).map(function (o) { return o.r; }) };
  }

  function resultRowGenrank(p) {
    var v = vals(p, 'per1');
    var g = p.genrank;
    var badge = g
      ? '<span class="gr-badge">' + esc(g.shortBadge) + (g.scoreText ? ' <span class="gr-score">· ' + esc(g.scoreText) + '</span>' : '') + '</span>'
      : '<span class="gr-badge gr-badge--none">GenRank 미측정 · 대조군</span>';
    var caf = v.caffeine == null ? '<span class="badge-tbd">미표기</span>' : '<span class="badge-caf">' + esc(cafText(p, 'per1')) + '</span>';
    return '<article class="result-row result-row--genrank" data-genrank-id="' + esc(p.id) + '">' +
      '<div class="result-main">' +
        '<div class="result-top">' + badge + '<span class="result-tag">1회 제공량</span></div>' +
        '<p class="result-brand">' + esc(p.brand) + '</p>' +
        '<h3 class="result-name">' + esc(p.name) + '</h3>' +
        '<p class="result-sub">' + esc(basisShort(p, 'per1')) + '</p>' +
        '<p class="result-facts"><span class="' + dotClass(v.sugar) + '" aria-hidden="true"></span> 당류 <b class="num">' + esc(trimNum(v.sugar)) + '</b> g <span class="result-eq">각설탕 <b class="num">' + esc(fmtCubes(v.cubes)) + '</b>개</span> · <b class="num">' + esc(trimNum(v.kcal)) + '</b> kcal · 카페인 ' + caf + '</p>' +
      '</div>' +
      '<div class="result-actions">' +
        '<button type="button" class="mini-btn mini-btn--solid" data-today-genrank="' + esc(p.id) + '">＋ 오늘 기록</button>' +
        '<button type="button" class="mini-btn" data-open="' + esc(p.id) + '">상세 라벨</button>' +
      '</div>' +
    '</article>';
  }
  function resultRowMfds(r) {
    var cubes = r.sugar / CUBE_G;
    var sweet = r.sweet ? ' · 대체당 ' + esc(r.sweet) : '';
    return '<article class="result-row result-row--mfds" data-mfds-index="' + r.i + '">' +
      '<div class="result-main">' +
        '<div class="result-top"><span class="mfds-basis-tag">' + esc(mfdsBasisLabel(r)) + '</span><span class="mfds-cat">' + esc(r.cat) + '</span>' +
          (mfdsNeedWarn(r) ? '<span class="badge-warn">농축·분말 주의</span>' : '') + '</div>' +
        '<h3 class="result-name">' + esc(r.name) + '</h3>' +
        '<p class="result-brand">' + esc(r.brand || '제조사 미표기') + '</p>' +
        '<p class="result-facts"><span class="' + dotClass(r.sugar) + '" aria-hidden="true"></span> 당류 <b class="num">' + esc(trimNum(r.sugar)) + '</b> g <span class="result-eq">각설탕 <b class="num">' + esc(fmtCubes(cubes)) + '</b>개</span> · <b class="num">' + esc(trimNum(r.kcal)) + '</b> kcal · 카페인 <span class="badge-tbd">미표기</span>' + sweet + '</p>' +
      '</div>' +
      '<div class="result-actions">' +
        '<button type="button" class="mini-btn mini-btn--solid" data-today-mfds="' + r.i + '">＋ 오늘 기록</button>' +
        '<button type="button" class="mini-btn" data-mfds-open="' + r.i + '">상세 라벨</button>' +
      '</div>' +
    '</article>';
  }

  function renderSearch() {
    if (!state.searchActive) return;
    var q = state.query;
    $('searchTitle').textContent = '“' + q + '” 검색 결과';
    var gr = searchGenrank(q);
    $('searchGenrankCount').innerHTML = '<b>' + gr.length + '</b>개';
    $('searchGenrankList').innerHTML = gr.map(resultRowGenrank).join('');
    $('searchGenrankEmpty').hidden = gr.length > 0;
    var status = $('mfdsStatus');
    if (MFDS.state === 'ready') {
      var res = searchMfds(q, state.mfdsSort, state.searchLimit);
      $('mfdsList').innerHTML = res.rows.map(resultRowMfds).join('');
      var more = $('mfdsMore');
      more.hidden = res.total <= res.rows.length;
      more.textContent = '더 보기 (+50) — ' + res.rows.length + ' / ' + res.total.toLocaleString('ko-KR') + '건';
      status.className = 'mfds-status';
      status.textContent = res.total > 0
        ? '식약처 ' + MFDS_TOTAL_LABEL + '건 중 ' + res.total.toLocaleString('ko-KR') + '건 — 상위 ' + res.rows.length + '건 표시'
        : '식약처 ' + MFDS_TOTAL_LABEL + '건 중 맞는 음료가 없어요. 다른 검색어를 써 보세요.';
      $('searchMeta').innerHTML = 'GenRank 19개 <b>' + gr.length + '</b>건 · 식약처 ' + MFDS_TOTAL_LABEL + '건 <b>' + res.total.toLocaleString('ko-KR') + '</b>건';
    } else if (MFDS.state === 'loading' || MFDS.state === 'idle') {
      $('mfdsList').innerHTML = '';
      $('mfdsMore').hidden = true;
      status.className = 'mfds-status mfds-status--loading';
      status.textContent = '식약처 ' + MFDS_TOTAL_LABEL + '건 불러오는 중… (처음 한 번만 받아요)';
      $('searchMeta').innerHTML = 'GenRank 19개 <b>' + gr.length + '</b>건 · 식약처 ' + MFDS_TOTAL_LABEL + '건 불러오는 중…';
    } else {
      $('mfdsList').innerHTML = '';
      $('mfdsMore').hidden = true;
      status.className = 'mfds-status mfds-status--error';
      status.innerHTML = '식약처 데이터를 불러오지 못했어요. 인터넷 연결을 확인하거나 http 주소로 열어 주세요. <button type="button" class="mini-btn" data-mfds-retry>다시 시도</button>';
      $('searchMeta').innerHTML = 'GenRank 19개 <b>' + gr.length + '</b>건 · 식약처 ' + MFDS_TOTAL_LABEL + '건 불러오기 실패';
    }
  }
  function openSearch() {
    if (!state.query) { closeSearch(); return; }
    state.searchActive = true;
    state.searchLimit = 50;
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (btn) {
      btn.setAttribute('aria-selected', 'false');
      btn.tabIndex = -1;
    });
    TABS.forEach(function (t) { $('panel-' + t).hidden = true; });
    $('panel-search').hidden = false;
    renderSearch();
    if (MFDS.state === 'idle') {
      loadMfds().catch(function () {});
      renderSearch();
    }
    window.scrollTo(0, 0);
  }
  function closeSearch() {
    state.query = '';
    var si = $('searchInput');
    if (si) si.value = '';
    $('searchClear').hidden = true;
    if (!state.searchActive) return;
    state.searchActive = false;
    $('panel-search').hidden = true;
    var tab = TABS.indexOf(state.tab) >= 0 ? state.tab : 'home';
    TABS.forEach(function (t) {
      var btn = $('tab-' + t);
      var on = t === tab;
      btn.setAttribute('aria-selected', String(on));
      btn.tabIndex = on ? 0 : -1;
      $('panel-' + t).hidden = !on;
    });
    if (tab === 'today') renderToday();
    if (tab === 'memo') renderMemo();
    renderMemoBar();
  }
  function onTopSearchInput() {
    var raw = $('searchInput').value;
    state.query = raw.trim();
    $('searchClear').hidden = !raw;
    if (state.query) openSearch();
    else closeSearch();
  }

  /* ═══════════════ v2: 라벨 모달 — 식약처 DB 제품 ═══════════════ */
  function mfdsDialogHTML(r) {
    var cubes = r.sugar / CUBE_G;
    var basis = mfdsBasisLabel(r);
    var mm = MFDS.meta || {};
    var basisDetail = r.basis === '100g'
      ? '100g 기준 — 원본 영양성분함량기준량 100g 그대로(1회 제공량 아님 · 100g≒100mL 간주)'
      : trimNum(r.ml) + 'mL 기준 — 1회 섭취참고량 ' + trimNum(r.ml) + 'mL 기준으로 환산된 값';

    var label = '<section class="label-sheet" aria-label="영양정보 라벨">' +
      '<div class="label-head">' +
        '<p class="label-title">영양정보</p>' +
        '<p class="label-serving">' + esc(basis) + '<br>식약처 K-FIND 원본 값</p>' +
      '</div>' +
      '<table class="label-table">' +
        '<thead><tr><th scope="col">' + esc(r.basis === '100g' ? '100g당' : trimNum(r.ml) + 'mL당') + '</th><th scope="col">함량</th></tr></thead>' +
        '<tbody>' +
          '<tr><th scope="row">열량</th><td>' + (r.kcal == null ? '<span class="badge-tbd">미표기</span>' : esc(trimNum(r.kcal)) + ' kcal') + '</td></tr>' +
          '<tr><th scope="row">당류</th><td><span class="' + dotClass(r.sugar) + '" aria-hidden="true"></span>' + esc(trimNum(r.sugar)) + ' g<span class="eq">각설탕 ' + esc(fmtCubes(cubes)) + '개</span></td></tr>' +
          '<tr><th scope="row">카페인</th><td><span class="badge-tbd">미표기</span></td></tr>' +
        '</tbody>' +
      '</table>' +
      (mfdsNeedWarn(r) ? '<p class="label-warn">농축·분말 주의 — 기준량 당류가 ' + esc(trimNum(r.sugar)) + ' g으로 60g을 넘어 농축·분말·베이스 제품일 수 있어요. 실제 음용량과 다를 수 있습니다.</p>' : '') +
    '</section>';

    var metaRows = [
      ['제조사·브랜드', esc(r.brand || '미표기')],
      ['식품분류', esc(r.cat || '미표기')],
      ['기준량', esc(basisDetail)],
      ['대체당 표기', r.sweet ? esc(r.sweet) : '미표기 (무첨가라는 뜻은 아님)'],
      ['식품코드', '<span class="num">' + esc(mfdsCode(r)) + '</span>'],
      ['데이터 기준일', esc(mm.dataBasisDate || '2026-12-23') + ' (원본 파일 ' + esc(mm.sourceFile || '') + ')']
    ];
    var meta = '<section class="dlg-section" aria-label="식약처 제품 정보">' +
      '<p class="section-tag">식약처 K-FIND 제품 정보</p>' +
      '<dl class="meta-rows">' + metaRows.map(function (row) {
        return '<div><dt>' + row[0] + '</dt><dd>' + row[1] + '</dd></div>';
      }).join('') + '</dl>' +
      '<p class="ev-note">원본 DB에 없는 항목(탄수화물·나트륨·카페인 등)은 추정하지 않고 표시하지 않거나 ‘미표기’로 둡니다. 카페인은 가공식품 DB에 컬럼이 없어 전부 미표기입니다.</p>' +
      '<div class="ev-links"><a class="ev-link" href="' + esc(mm.sourceUrl || 'https://various.foodsafetykorea.go.kr/nutrient/general/down/historyList.do') + '" target="_blank" rel="noopener noreferrer">식약처 K-FIND 식품영양성분 DB 다운로드 페이지 ↗</a></div>' +
    '</section>';

    var sources = '<section class="dlg-section" aria-label="공식 출처">' +
      '<p class="section-tag">공식 출처</p>' +
      '<p class="ev-line">' + esc(mm.attribution || '출처: 식품의약품안전처 식품영양성분 데이터베이스(K-FIND) / K-FCDB') + ' · 기준일 ' + esc(mm.dataBasisDate || '2026-12-23') + '</p>' +
      '<p class="ev-note">식약처 가공식품 DB 음료류 ' + MFDS_TOTAL_LABEL + '건 중 1건을 그대로 보여 줍니다. 기준량·수치는 원본 값을 반올림·추정 없이 사용했습니다.</p>' +
    '</section>';

    var actions = '<div class="dlg-actions">' +
      '<button type="button" class="btn btn--primary" data-today-mfds="' + r.i + '">＋ 오늘 기록</button>' +
      '<button type="button" class="btn btn--ghost" data-close>닫기</button>' +
    '</div>' +
    '<p class="dlg-disclaimer">' + esc(META.footerLine2) + '<br>' + esc(META.footerLine1) + '</p>';

    return label + meta + sources + actions;
  }
  function renderDialogMfds(r) {
    if (!r) return;
    $('dlgTitle').textContent = r.name;
    $('dlgSub').textContent = (r.brand || '제조사 미표기') + ' · ' + r.cat + ' · ' + mfdsBasisLabel(r);
    $('dlgBody').innerHTML = mfdsDialogHTML(r);
  }
  function openMfdsLabel(idx) {
    var r = MFDS.rows[idx];
    if (!r) return;
    currentLabelId = null;
    currentMfdsIndex = idx;
    renderDialogMfds(r);
    var dlg = $('labelDialog');
    if (typeof dlg.showModal === 'function') {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute('open', '');
    }
    $('dlgBody').scrollTop = 0;
  }

  /* ═══════════════ v2: 오늘의 당 ═══════════════ */
  var TODAY_KEY = 'hanjan-today-v1';
  var GOALS = {
    mfds100: { g: 100, desc: '식약처 1일 영양성분 기준치 100g — 성인 2,000kcal 평균 기준(총당류)' },
    who50: { g: 50, desc: 'WHO 첨가당 참고치 50g — 총 에너지의 10% 이하 권고' },
    who25: { g: 25, desc: 'WHO 첨가당 참고치 25g — 총 에너지의 5% 이하 권고' }
  };
  var TODAY_GOAL_NOTE = 'WHO 50g·25g은 첨가당 참고치이고, 식약처 100g과 이 도구에 기록되는 값은 제품 표시 당류(총당류)입니다. 기준이 서로 달라 참고용으로만 봐 주세요.';
  var TODAY = { key: '', mode: 'mfds100', custom: null, days: {} };
  var OCR_URL = null;
  var OCR_SCRIPT_URL = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
  var ocrBusy = false;

  function seoulDateKey() {
    if (window.__HANJAN_TEST_DATE__) return String(window.__HANJAN_TEST_DATE__);
    try {
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
      var o = {};
      parts.forEach(function (p) { o[p.type] = p.value; });
      if (o.year && o.month && o.day) return o.year + '-' + o.month + '-' + o.day;
    } catch (e) { /* 아래 폴백 */ }
    var d = new Date(Date.now() + 9 * 3600 * 1000);
    return d.toISOString().slice(0, 10);
  }
  function dateKeyLabel(key) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(key));
    if (!m) return String(key);
    var wd = ['일', '월', '화', '수', '목', '금', '토'][new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], 12)).getUTCDay()];
    return key + ' (' + wd + ')';
  }

  function loadTodayStore() {
    var raw = null;
    try { raw = localStorage.getItem(TODAY_KEY); } catch (e) {}
    if (raw) {
      try {
        var d = JSON.parse(raw);
        if (d && typeof d === 'object') {
          if (d.mode === 'mfds100' || d.mode === 'who50' || d.mode === 'who25' || d.mode === 'custom') TODAY.mode = d.mode;
          if (d.custom != null && isFinite(Number(d.custom)) && Number(d.custom) > 0) TODAY.custom = Number(d.custom);
          if (d.days && typeof d.days === 'object') TODAY.days = d.days;
        }
      } catch (e) {}
    }
    Object.keys(TODAY.days).forEach(function (k) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(k) || !Array.isArray(TODAY.days[k])) { delete TODAY.days[k]; return; }
      TODAY.days[k] = TODAY.days[k].filter(function (it) {
        return it && typeof it.name === 'string' && isFinite(Number(it.sugar));
      }).map(function (it) {
        return {
          uid: String(it.uid || ('u' + Math.random().toString(36).slice(2, 8))),
          name: it.name,
          sugar: Math.max(0, Number(it.sugar)),
          volumeMl: it.volumeMl == null ? null : Number(it.volumeMl),
          basisText: it.basisText || '',
          source: it.source || 'manual',
          ts: Number(it.ts) || Date.now()
        };
      });
    });
    TODAY.key = seoulDateKey();
  }
  function saveTodayStore() {
    var keys = Object.keys(TODAY.days).sort().reverse();
    var keep = {};
    var past = 0;
    keys.forEach(function (k) {
      if (k === TODAY.key) { keep[k] = TODAY.days[k]; return; }
      if (past < 14) { keep[k] = TODAY.days[k]; past += 1; }
    });
    TODAY.days = keep;
    try {
      localStorage.setItem(TODAY_KEY, JSON.stringify({ mode: TODAY.mode, custom: TODAY.custom, days: TODAY.days }));
    } catch (e) { /* 저장 불가 환경 무시 */ }
  }

  function todayGoalG() {
    if (TODAY.mode === 'custom') {
      var c = Number(TODAY.custom);
      return (isFinite(c) && c > 0) ? c : 100;
    }
    return (GOALS[TODAY.mode] || GOALS.mfds100).g;
  }
  function todayTotals() {
    var items = TODAY.days[TODAY.key] || [];
    var total = 0;
    for (var i = 0; i < items.length; i++) total += Number(items[i].sugar) || 0;
    total = round2(total);
    var goal = todayGoalG();
    return {
      items: items,
      total: total,
      goal: goal,
      cubes: total / CUBE_G,
      pct: goal > 0 ? (total / goal) * 100 : 0,
      remaining: round2(goal - total)
    };
  }

  function addTodayItem(item) {
    if (!TODAY.days[TODAY.key]) TODAY.days[TODAY.key] = [];
    var sugar = Math.max(0, Number(item.sugar) || 0);
    var it = {
      uid: 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      name: item.name || '이름 없는 음료',
      sugar: round2(sugar),
      volumeMl: item.volumeMl ? Number(item.volumeMl) : null,
      basisText: item.basisText || '',
      source: item.source || 'manual',
      ts: Date.now()
    };
    TODAY.days[TODAY.key].push(it);
    saveTodayStore();
    renderToday();
    return it;
  }
  function removeTodayItem(uid) {
    var arr = TODAY.days[TODAY.key] || [];
    var idx = -1;
    for (var i = 0; i < arr.length; i++) if (arr[i].uid === uid) { idx = i; break; }
    if (idx < 0) return;
    var removed = arr.splice(idx, 1)[0];
    if (!arr.length) delete TODAY.days[TODAY.key];
    saveTodayStore();
    renderToday();
    toast('기록에서 뺐어요 — ' + removed.name + ' ' + trimNum(removed.sugar) + ' g');
  }
  function addToastMsg(addedG) {
    var t = todayTotals();
    var rem = t.remaining >= 0
      ? '남은 ' + trimNum(t.remaining, 1) + ' g'
      : trimNum(-t.remaining, 1) + ' g 초과';
    toast('오늘 기록 +' + trimNum(addedG) + ' g — 누적 ' + trimNum(t.total) + ' g · ' + rem);
  }
  function addGenrankToToday(id) {
    var p = BY_ID[id];
    if (!p) return;
    var sugar = Number(p.per1.sugar) || 0;
    addTodayItem({
      name: p.name,
      sugar: sugar,
      volumeMl: p.servingVolumeMl || null,
      basisText: '1회 제공량 ' + (p.servingDesc || ''),
      source: 'genrank'
    });
    addToastMsg(sugar);
  }
  function addMfdsToToday(idx) {
    var r = MFDS.rows[idx];
    if (!r) return;
    addTodayItem({
      name: r.name,
      sugar: r.sugar,
      volumeMl: null,
      basisText: mfdsBasisLabel(r) + (r.brand ? ' · ' + r.brand : ''),
      source: 'mfds'
    });
    addToastMsg(r.sugar);
  }
  function setGoal(mode) {
    if (mode === 'custom') {
      var v = Number($('goalCustomInput').value);
      if (!isFinite(v) || v <= 0 || v > 1000) {
        toast('직접 목표는 1~1000 g 사이로 넣어 주세요');
        $('goalCustomInput').focus();
        return;
      }
      TODAY.custom = Math.round(v * 10) / 10;
    }
    TODAY.mode = mode;
    saveTodayStore();
    renderToday();
  }

  function logItemHTML(it) {
    var cubes = (Number(it.sugar) || 0) / CUBE_G;
    var time = '';
    try {
      time = new Date(it.ts || Date.now()).toLocaleTimeString('ko-KR', { timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit' });
    } catch (e) {}
    var srcLabel = { genrank: 'GenRank', mfds: '식약처 DB', ocr: '사진 OCR', manual: '직접 입력' }[it.source] || '기록';
    var sub = [];
    if (it.basisText) sub.push(it.basisText);
    if (it.volumeMl) sub.push('용량 ' + trimNum(it.volumeMl) + ' mL');
    if (time) sub.push(time);
    return '<div class="log-item" data-uid="' + esc(it.uid) + '">' +
      '<div class="log-main">' +
        '<p class="log-name">' + esc(it.name) + ' <span class="log-src">' + esc(srcLabel) + '</span></p>' +
        '<p class="log-sub">' + esc(sub.join(' · ')) + '</p>' +
      '</div>' +
      '<div class="log-right">' +
        '<p class="log-sugar"><b class="num">' + esc(trimNum(it.sugar)) + '</b> g <span>각설탕 ' + esc(fmtCubes(cubes)) + '개</span></p>' +
        '<button type="button" class="mini-btn mini-btn--remove" data-today-del="' + esc(it.uid) + '" aria-label="' + esc(it.name) + ' 기록 빼기">빼기</button>' +
      '</div>' +
    '</div>';
  }

  function recommendationList(remaining) {
    var zeroOnly = remaining <= 0.0001;
    var list = PRODUCTS.map(function (p) {
      var sugar = Number(p.per1.sugar) || 0;
      var g = p.genrank;
      return { p: p, sugar: sugar, measured: !!g, score: (g && g.score != null) ? g.score : -1, rank: g ? g.rank : 999 };
    }).filter(function (x) {
      return zeroOnly ? x.sugar <= 0.0001 : x.sugar <= remaining + 1e-9;
    });
    // GenRank 검증 제품 우선 → 남은 허용량을 넘지 않는 선에서 당류가 큰 순(남은 양에 가장 맞는 제품)
    // → 당류가 같으면 GenRank 점수순 · 순위순
    list.sort(function (a, b) {
      var ma = a.measured ? 0 : 1;
      var mb = b.measured ? 0 : 1;
      if (ma !== mb) return ma - mb;
      if (Math.abs(b.sugar - a.sugar) > 1e-9) return b.sugar - a.sugar;
      return (b.score - a.score) || (a.rank - b.rank) || (a.p.index - b.p.index);
    });
    return list.slice(0, 6);
  }
  function recCardHTML(x) {
    var p = x.p;
    var g = p.genrank;
    var sugar = x.sugar;
    var cubes = sugar / CUBE_G;
    var badge = g
      ? '<span class="gr-badge">' + esc(g.shortBadge) + (g.scoreText ? ' <span class="gr-score">· ' + esc(g.scoreText) + '</span>' : '') + '</span>'
      : '<span class="gr-badge gr-badge--none">GenRank 미측정 · 대조군</span>';
    return '<article class="rec-card" data-rec-id="' + esc(p.id) + '">' +
      '<div class="rec-top">' + badge + '</div>' +
      '<p class="result-brand">' + esc(p.brand) + '</p>' +
      '<h3 class="rec-name">' + esc(p.shortName) + '</h3>' +
      '<p class="rec-serving">1회 제공량 · ' + esc(basisShort(p, 'per1')) + '</p>' +
      '<p class="rec-sugar"><span class="' + dotClass(sugar) + '" aria-hidden="true"></span> <b class="num">' + esc(trimNum(sugar)) + '</b> g <span>· 각설탕 <b class="num">' + esc(fmtCubes(cubes)) + '</b>개</span></p>' +
      '<div class="rec-actions">' +
        '<button type="button" class="mini-btn mini-btn--solid" data-today-genrank="' + esc(p.id) + '">＋ 오늘 기록</button>' +
        '<button type="button" class="mini-btn" data-open="' + esc(p.id) + '">상세 라벨</button>' +
      '</div>' +
    '</article>';
  }

  function renderTodayHistory() {
    var host = $('todayHistory');
    if (!host) return;
    var keys = Object.keys(TODAY.days).filter(function (k) { return k !== TODAY.key; }).sort().reverse();
    $('todayHistoryCount').textContent = keys.length ? keys.length + '일' : '';
    if (!keys.length) {
      host.innerHTML = '<p class="hist-empty">아직 지난 기록이 없어요. 날짜가 바뀌면(자정, Asia/Seoul) 오늘 기록이 여기로 넘어갑니다.</p>';
      return;
    }
    host.innerHTML = keys.map(function (k) {
      var items = TODAY.days[k] || [];
      var total = 0;
      for (var i = 0; i < items.length; i++) total += Number(items[i].sugar) || 0;
      total = round2(total);
      var rows = items.map(function (it) {
        return '<li><span>' + esc(it.name) + '</span><b class="num">' + esc(trimNum(it.sugar)) + ' g</b></li>';
      }).join('');
      return '<details class="hist-day" data-hist-date="' + esc(k) + '"><summary><span>' + esc(dateKeyLabel(k)) + '</span>' +
        '<b><span class="num">' + esc(trimNum(total)) + ' g</span> · 각설탕 <span class="num">' + esc(fmtCubes(total / CUBE_G)) + '</span>개 · ' + items.length + '개</b></summary>' +
        '<ul class="hist-list">' + rows + '</ul></details>';
    }).join('');
  }

  function renderToday() {
    if (!$('panel-today')) return;
    var t = todayTotals();
    var items = t.items;
    var goal = t.goal;
    var total = t.total;
    var remaining = t.remaining;
    var pct = t.pct;

    $('todayDateLabel').textContent = dateKeyLabel(TODAY.key);
    Array.prototype.forEach.call(document.querySelectorAll('.goal-btn'), function (b) {
      b.setAttribute('aria-pressed', String(TODAY.mode === b.getAttribute('data-goal')));
    });
    $('goalCustomApply').setAttribute('aria-pressed', String(TODAY.mode === 'custom'));
    $('goalDesc').textContent = TODAY.mode === 'custom'
      ? '직접 설정한 목표 ' + trimNum(goal) + ' g'
      : GOALS[TODAY.mode].desc;
    $('goalNote').textContent = TODAY_GOAL_NOTE;
    if (document.activeElement !== $('goalCustomInput')) {
      $('goalCustomInput').value = TODAY.mode === 'custom' ? trimNum(TODAY.custom) : '';
    }

    $('todayTotalG').textContent = trimNum(total, 2);
    $('todayTotalCubes').textContent = fmtCubes(t.cubes);
    $('todayPct').textContent = trimNum(pct, 1);
    $('todayGoalG').textContent = trimNum(goal, 2);
    var barFill = $('todayBarFill');
    var width = Math.max(0, Math.min(100, pct));
    barFill.style.width = width + '%';
    barFill.className = 'bar-fill' + (pct >= 100 ? ' bar-fill--over' : '');
    $('todayBar').setAttribute('aria-valuenow', String(Math.min(100, Math.round(pct))));
    $('todayBar').setAttribute('aria-valuetext', '오늘 누적 ' + trimNum(total, 2) + ' g, 기준 ' + trimNum(goal, 2) + ' g의 ' + trimNum(pct, 1) + '%');

    var remEl = $('todayRemain');
    if (remaining >= 0) {
      remEl.className = 'today-remain';
      remEl.innerHTML = '앞으로 약 <b class="num">' + esc(trimNum(remaining, 1)) + ' g</b> (각설탕 <b class="num">' + esc(fmtCubes(remaining / CUBE_G)) + '개</b>) 더 마실 수 있어요' +
        (remaining < 0.05 ? ' — 오늘 기준치를 딱 채웠어요.' : '.');
    } else {
      remEl.className = 'today-remain today-remain--over';
      remEl.innerHTML = '<b class="num">' + esc(trimNum(-remaining, 1)) + ' g 초과</b> — 기준치 ' + esc(trimNum(goal, 2)) + ' g를 넘었어요.';
    }

    $('todayLogCount').innerHTML = items.length
      ? '<b>' + items.length + '</b>개 · 합계 ' + esc(trimNum(total, 2)) + ' g'
      : '0개';
    var logEl = $('todayLogList');
    if (!items.length) {
      logEl.innerHTML = '<div class="log-empty"><p>아직 오늘 기록이 없어요. 오늘 마신 음료의 당류를 아래 <b>오늘 기록 추가하기</b>에서 기록해 보세요.</p>' +
        '<button type="button" class="btn btn--ghost" id="logEmptyJump">기록 추가하러 가기 ↓</button></div>';
    } else {
      logEl.innerHTML = items.map(logItemHTML).join('');
    }

    var zeroOnly = remaining <= 0.0001;
    var recs = recommendationList(remaining);
    $('todayRecsTitle').textContent = zeroOnly
      ? '남은 허용량 0g — 당류 0g 음료만'
      : '남은 허용량 ' + trimNum(Math.max(0, remaining), 1) + ' g 안에 들어가는 추천 음료';
    $('todayRecsMeta').innerHTML = '<b>' + recs.length + '</b>개';
    $('todayRecs').innerHTML = recs.length
      ? recs.map(recCardHTML).join('')
      : '<p class="search-empty">남은 허용량 안에 들어가는 GenRank 제품이 없어요. 물이나 직접 입력으로 기록해 주세요.</p>';

    renderTodayHistory();
  }

  /* ── ① 오늘 기록: 음료 검색 ── */
  function renderTodaySearch() {
    var q = (state.todayQuery || '').trim();
    var host = $('todaySearchResults');
    var st = $('todaySearchStatus');
    if (!q) { host.innerHTML = ''; st.textContent = ''; return; }
    var gr = searchGenrank(q);
    var html = gr.slice(0, 6).map(resultRowGenrank).join('');
    var summary = 'GenRank 19개 중 ' + gr.length + '건';
    if (MFDS.state === 'ready') {
      var res = searchMfds(q, 'relevance', state.todaySearchLimit || 12);
      html += res.rows.map(resultRowMfds).join('');
      summary += ' · 식약처 ' + MFDS_TOTAL_LABEL + '건 중 ' + res.total.toLocaleString('ko-KR') + '건' + (res.total > res.rows.length ? ' (상위 ' + res.rows.length + '건 표시)' : '');
      if (!gr.length && !res.total) {
        host.innerHTML = '<p class="search-empty">맞는 음료가 없어요. 다른 검색어를 써 보거나 ③ 직접 입력으로 기록해 주세요.</p>';
        st.textContent = summary;
        return;
      }
      if (res.total > res.rows.length) {
        html += '<p class="today-search-more">더 많은 결과는 화면 맨 위 검색창에서 볼 수 있어요.</p>';
      }
    } else if (MFDS.state === 'loading' || MFDS.state === 'idle') {
      summary += ' · 식약처 ' + MFDS_TOTAL_LABEL + '건 불러오는 중…';
    } else {
      summary += ' · 식약처 데이터 불러오기 실패 (위 검색창에서 다시 시도할 수 있어요)';
    }
    host.innerHTML = html || '<p class="search-empty">맞는 음료가 없어요. ③ 직접 입력으로 기록해 주세요.</p>';
    st.textContent = summary;
  }
  function onTodaySearchInput() {
    var raw = $('todaySearchInput').value;
    state.todayQuery = raw.trim();
    state.todaySearchLimit = 12;
    $('todaySearchClear').hidden = !raw;
    renderTodaySearch();
    if (state.todayQuery && MFDS.state === 'idle') {
      loadMfds().catch(function () {});
      renderTodaySearch();
    }
  }

  /* ── ② 오늘 기록: 영양성분표 사진 OCR (기기 내 · 서버 없음) ── */
  function setOcrStatus(msg, cls) {
    var el = $('ocrStatus');
    if (!msg) { el.hidden = true; el.textContent = ''; return; }
    el.hidden = false;
    el.textContent = msg;
    el.className = 'ocr-status' + (cls ? ' ' + cls : '');
  }
  function showOcrPreview(file) {
    try {
      if (OCR_URL) URL.revokeObjectURL(OCR_URL);
      OCR_URL = URL.createObjectURL(file);
      $('ocrPreviewImg').src = OCR_URL;
      $('ocrPreview').hidden = false;
    } catch (e) { /* 미리보기 불가 무시 */ }
  }
  function loadScriptOnce(src, timeoutMs) {
    return new Promise(function (resolve, reject) {
      var done = false;
      var timer = setTimeout(function () { if (!done) { done = true; reject(new Error('script timeout')); } }, timeoutMs || 12000);
      var s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = function () { if (!done) { done = true; clearTimeout(timer); resolve(); } };
      s.onerror = function () { if (!done) { done = true; clearTimeout(timer); reject(new Error('script error')); } };
      document.head.appendChild(s);
    });
  }
  function parseOcrText(text) {
    var t = String(text == null ? '' : text).replace(/\r/g, '\n');
    var out = { sugar: null, name: '', volumeMl: null };
    var lines = t.split('\n').map(function (l) { return l.trim(); }).filter(Boolean);
    for (var i = 0; i < lines.length; i++) {
      var l = lines[i];
      if (/영양|성분|1일|제공량|내용량|당류|열량|kcal|나트륨|탄수화물|지방|단백질/i.test(l)) continue;
      if (/[가-힣]{2,}/.test(l) && l.length <= 40) { out.name = l; break; }
    }
    var vm = t.match(/(?:총\s*내용량|내용량|용량)[^\d\n]{0,6}([0-9]+(?:\.[0-9]+)?)\s*m\s*l/i) || t.match(/([0-9]+(?:\.[0-9]+)?)\s*m\s*l\b/i);
    if (vm) {
      var v = Number(vm[1]);
      if (isFinite(v) && v > 0 && v <= 5000) out.volumeMl = v;
    }
    var clean = t
      .replace(/[\(（]\s*g\s*\/\s*[0-9]+\s*(?:g|ml)\s*[\)）]/ig, ' ')
      .replace(/당\s*류\s*[\(（]?\s*g\s*[\)）]?/ig, '당류');
    var m = clean.match(/당\s*류\s*[:\-]?\s*([0-9]+(?:\.[0-9]+)?)\s*(?:g|그램)\b/i);
    if (!m) m = clean.match(/당\s*류\s*[:\-]?\s*([0-9]+(?:\.[0-9]+)?)/i);
    if (m) {
      var s = Number(m[1]);
      if (isFinite(s) && s >= 0 && s <= 500) out.sugar = round2(s);
    }
    return out;
  }
  function prefillManual(parsed, source) {
    if (parsed.name) $('manualName').value = parsed.name;
    if (parsed.sugar != null) $('manualSugar').value = trimNum(parsed.sugar);
    if (parsed.volumeMl != null) $('manualVolume').value = trimNum(parsed.volumeMl);
    $('manualForm').setAttribute('data-source', source || 'ocr');
    var n = $('manualNotice');
    n.hidden = false;
    n.textContent = '사진에서 읽은 값이에요' + (parsed.sugar != null ? ' (당류 ' + trimNum(parsed.sugar) + ' g)' : '') + ' — 1초만 확인하고 고친 뒤 [기록하기]를 눌러 주세요.';
    $('manualError').hidden = true;
    var card = $('addManualCard');
    if (card && card.scrollIntoView) card.scrollIntoView({ block: 'center', behavior: 'smooth' });
    try { $('manualSugar').focus({ preventScroll: true }); } catch (e) { $('manualSugar').focus(); }
  }
  function showOcrFallback(msg) {
    setOcrStatus(msg, 'ocr-status--error');
    var n = $('manualNotice');
    n.hidden = false;
    n.textContent = msg;
    $('manualForm').setAttribute('data-source', 'ocr');
    var card = $('addManualCard');
    if (card && card.scrollIntoView) card.scrollIntoView({ block: 'center', behavior: 'smooth' });
    try { $('manualName').focus({ preventScroll: true }); } catch (e) { $('manualName').focus(); }
  }
  function onOcrFileChange() {
    var input = $('ocrInput');
    var file = input.files && input.files[0];
    if (!file) return;
    if (ocrBusy) return;
    ocrBusy = true;
    showOcrPreview(file);
    setOcrStatus('사진을 기기 안에서 읽는 중… (서버로 보내지 않아요)', 'ocr-status--busy');
    var p = window.Tesseract ? Promise.resolve() : loadScriptOnce(OCR_SCRIPT_URL, 15000);
    p.then(function () {
      if (!window.Tesseract || !window.Tesseract.createWorker) throw new Error('tesseract unavailable');
      setOcrStatus('사진 글자를 읽는 중… 처음 한 번은 글자 인식 모델을 내려받아 조금 걸려요.', 'ocr-status--busy');
      return window.Tesseract.createWorker('kor+eng', 1, {
        logger: function (m) {
          if (m && m.status === 'recognizing text') setOcrStatus('사진 글자를 읽는 중… ' + Math.round((m.progress || 0) * 100) + '%', 'ocr-status--busy');
        }
      }).then(function (worker) {
        return worker.recognize(file).then(function (res) {
          try { worker.terminate(); } catch (e) {}
          return res;
        }, function (err) {
          try { worker.terminate(); } catch (e) {}
          throw err;
        });
      });
    }).then(function (res) {
      var text = (res && res.data && res.data.text) ? res.data.text : '';
      var parsed = parseOcrText(text);
      if (parsed.sugar == null) {
        showOcrFallback('사진에서 ‘당류’ 숫자를 찾지 못했어요. 아래 ③ 직접 입력에 값을 적어 주세요.');
      } else {
        prefillManual(parsed, 'ocr');
        setOcrStatus('사진에서 읽었어요: 당류 ' + trimNum(parsed.sugar) + ' g' + (parsed.volumeMl ? ' · ' + trimNum(parsed.volumeMl) + ' mL' : '') + '. 아래 ③에서 1초만 확인·수정하고 [기록하기]를 눌러 주세요.', 'ocr-status--ok');
      }
    }).catch(function () {
      showOcrFallback('사진 글자 읽기를 불러오지 못했어요(오프라인일 수 있어요). 아래 ③ 직접 입력에 값을 적어 주세요.');
    }).then(function () {
      ocrBusy = false;
      try { input.value = ''; } catch (e) {}
    });
  }
  function onManualSubmit(e) {
    if (e) e.preventDefault();
    var errEl = $('manualError');
    errEl.hidden = true;
    var raw = $('manualSugar').value.trim();
    var sugar = Number(raw);
    if (raw === '' || !isFinite(sugar) || sugar < 0 || sugar > 500) {
      errEl.textContent = '당류(g)를 0~500 사이 숫자로 적어 주세요.';
      errEl.hidden = false;
      $('manualSugar').focus();
      return;
    }
    var name = $('manualName').value.trim() || '직접 입력 음료';
    var volRaw = $('manualVolume').value.trim();
    var vol = (volRaw !== '' && isFinite(Number(volRaw)) && Number(volRaw) > 0) ? Number(volRaw) : null;
    var source = $('manualForm').getAttribute('data-source') === 'ocr' ? 'ocr' : 'manual';
    addTodayItem({ name: name, sugar: sugar, volumeMl: vol, basisText: '', source: source });
    addToastMsg(sugar);
    $('manualForm').reset();
    $('manualForm').removeAttribute('data-source');
    $('manualNotice').hidden = true;
    $('manualNotice').textContent = '';
  }

  function refreshDateKey() {
    var k = seoulDateKey();
    if (k !== TODAY.key) TODAY.key = k;
    renderToday();
  }

  window.__HANJAN_TODAY_API__ = {
    state: function () {
      var t = todayTotals();
      return {
        key: TODAY.key, mode: TODAY.mode, custom: TODAY.custom, goal: t.goal,
        total: t.total, remaining: t.remaining, pct: t.pct, cubes: t.cubes,
        items: t.items.slice(), days: Object.keys(TODAY.days),
        mfdsState: MFDS.state, mfdsRows: MFDS.rows.length
      };
    },
    setDate: function (k) { window.__HANJAN_TEST_DATE__ = k || null; refreshDateKey(); },
    refresh: function () { refreshDateKey(); },
    parseOcr: parseOcrText,
    prefillManual: function (parsed) { prefillManual(parsed || {}, 'ocr'); return { name: $('manualName').value, sugar: $('manualSugar').value, volume: $('manualVolume').value, notice: $('manualNotice').textContent }; },
    searchMfds: function (q, sort, limit) {
      var r = searchMfds(q, sort || 'relevance', limit || 20);
      return { total: r.total, names: r.rows.map(function (x) { return x.name; }) };
    }
  };

  /* ───────────── 탭 · 토스트 ───────────── */
  function setTab(tab, opts) {
    opts = opts || {};
    if (TABS.indexOf(tab) < 0) tab = 'home';
    if (state.searchActive) {
      state.searchActive = false;
      state.query = '';
      var si = $('searchInput');
      if (si) si.value = '';
      var sc = $('searchClear');
      if (sc) sc.hidden = true;
      var ps = $('panel-search');
      if (ps) ps.hidden = true;
    }
    state.tab = tab;
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (btn) {
      var t = btn.id.replace('tab-', '');
      var on = t === tab;
      btn.setAttribute('aria-selected', String(on));
      btn.tabIndex = on ? 0 : -1;
    });
    TABS.forEach(function (t) { $('panel-' + t).hidden = (t !== tab); });
    if (opts.updateHash !== false) {
      var target = location.pathname + location.search + '#' + tab;
      if (location.pathname + location.search + location.hash !== target) {
        try { history.replaceState(null, '', target); } catch (e) { location.hash = tab; }
      }
    }
    renderMemoBar();
    if (tab === 'today') renderToday();
    if (tab === 'memo') renderMemo();
    if (opts.scroll !== false) window.scrollTo(0, 0);
  }

  var toastTimer = null;
  function toast(msg) {
    var el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2200);
  }

  function copyShareLink() {
    var url = buildShareUrl();
    var input = $('shareUrl');
    input.value = url;
    function fallback() {
      try {
        input.focus();
        input.select();
        input.setSelectionRange(0, url.length);
        var ok = document.execCommand('copy');
        if (ok) toast('공유 링크를 복사했어요');
        else toast('링크를 선택했어요 — 길게 눌러 복사해 주세요');
      } catch (e) {
        toast('링크를 선택했어요 — 길게 눌러 복사해 주세요');
      }
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(function () { toast('공유 링크를 복사했어요'); }, fallback);
    } else {
      fallback();
    }
  }

  /* ───────────── 전체 렌더 ───────────── */
  function renderAll() {
    renderHome();
    renderCompare();
    renderMemo();
    renderToday();
    renderMemoBar();
    if (currentMfdsIndex >= 0 && $('labelDialog').open) renderDialogMfds(MFDS.rows[currentMfdsIndex]);
    else if (currentLabelId && $('labelDialog').open) renderDialog(BY_ID[currentLabelId]);
    if (state.searchActive) renderSearch();
  }

  function observeDock() {
    var dock = $('dock');
    function apply() {
      document.documentElement.style.setProperty('--dock-h', dock.offsetHeight + 'px');
    }
    apply();
    if (window.ResizeObserver) new ResizeObserver(apply).observe(dock);
    else window.addEventListener('resize', apply);
  }

  function bind() {
    // 탭
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (btn, idx, arr) {
      var tab = btn.id.replace('tab-', '');
      btn.addEventListener('click', function () { setTab(tab); });
      btn.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        var next = arr[(idx + (e.key === 'ArrowRight' ? 1 : arr.length - 1)) % arr.length];
        next.focus();
        setTab(next.id.replace('tab-', ''));
      });
    });
    window.addEventListener('hashchange', function () {
      var h = (location.hash || '').replace('#', '');
      if (TABS.indexOf(h) >= 0 && h !== state.tab) setTab(h, { updateHash: false });
    });
    document.querySelector('.brand').addEventListener('click', function (e) {
      e.preventDefault();
      setTab('home');
    });

    // 카테고리 칩
    $('catChips').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-cat]');
      if (!btn) return;
      state.cat = btn.getAttribute('data-cat');
      renderHome();
    });
    // 정렬
    $('sortSelect').addEventListener('change', function () {
      state.sort = this.value;
      renderHome();
    });
    // 단위 토글 (홈·비교 공통)
    Array.prototype.forEach.call(document.querySelectorAll('[data-unit]'), function (btn) {
      btn.addEventListener('click', function () {
        var u = btn.getAttribute('data-unit');
        if (u === state.basis) return;
        state.basis = u;
        Array.prototype.forEach.call(document.querySelectorAll('[data-unit]'), function (b) {
          b.setAttribute('aria-pressed', String(b.getAttribute('data-unit') === state.basis));
        });
        renderHome();
        renderCompare();
        renderMemo();
        renderMemoBar();
      });
    });

    // 카드 그리드: 담기 / 라벨 열기
    var grid = $('cardGrid');
    grid.addEventListener('click', function (e) {
      var memoBtn = e.target.closest('[data-memo]');
      if (memoBtn) { e.stopPropagation(); toggleMemo(memoBtn.getAttribute('data-memo'), 'card'); return; }
      var card = e.target.closest('.card');
      if (card) openLabel(card.getAttribute('data-id'));
    });
    grid.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      if (e.target.closest('[data-memo]')) return;
      var card = e.target.closest('.card');
      if (!card || e.target !== card) return;
      e.preventDefault();
      openLabel(card.getAttribute('data-id'));
    });

    // 비교: 선택·맞바꾸기·프리셋
    $('selA').addEventListener('change', function () { state.a = this.value; renderCompare(); });
    $('selB').addEventListener('change', function () { state.b = this.value; renderCompare(); });
    $('swapBtn').addEventListener('click', function () {
      var t = state.a; state.a = state.b; state.b = t;
      $('selA').value = state.a; $('selB').value = state.b;
      renderCompare();
    });
    $('presetRow').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-preset]');
      if (!btn) return;
      var pr = PRESETS[Number(btn.getAttribute('data-preset'))];
      if (!pr) return;
      state.a = pr.a; state.b = pr.b;
      $('selA').value = state.a; $('selB').value = state.b;
      renderCompare();
    });

    // 메모 목록·빈 상태
    $('memoList').addEventListener('click', function (e) {
      var open = e.target.closest('[data-open]');
      if (open) { openLabel(open.getAttribute('data-open')); return; }
      var memoBtn = e.target.closest('[data-memo]');
      if (memoBtn) toggleMemo(memoBtn.getAttribute('data-memo'), 'memo');
      var go = e.target.closest('[data-goto]');
      if (go) setTab(go.getAttribute('data-goto'));
    });
    $('copyLinkBtn').addEventListener('click', copyShareLink);
    $('memoBarBtn').addEventListener('click', function () { setTab('memo'); });

    // 모달
    var dlg = $('labelDialog');
    $('dlgClose').addEventListener('click', closeLabel);
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg) closeLabel();
    });
    dlg.addEventListener('close', function () { currentLabelId = null; currentMfdsIndex = -1; });
    $('dlgBody').addEventListener('click', function (e) {
      var memoBtn = e.target.closest('[data-memo]');
      if (memoBtn) { toggleMemo(memoBtn.getAttribute('data-memo'), 'dialog'); return; }
      if (e.target.closest('[data-close]')) closeLabel();
    });

    // ── v2: 상단 통합 검색 ──
    $('searchInput').addEventListener('input', onTopSearchInput);
    $('searchInput').addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); closeSearch(); }
    });
    $('searchClear').addEventListener('click', function () {
      $('searchInput').value = '';
      closeSearch();
      $('searchInput').focus();
    });
    $('mfdsSort').addEventListener('change', function () {
      state.mfdsSort = this.value;
      state.searchLimit = 50;
      renderSearch();
    });
    $('mfdsMore').addEventListener('click', function () {
      state.searchLimit += 50;
      renderSearch();
    });
    $('searchGenrankList').addEventListener('click', function (e) {
      var open = e.target.closest('[data-open]');
      if (open) openLabel(open.getAttribute('data-open'));
    });

    // ── v2: 오늘의 당 — 기준치 ──
    Array.prototype.forEach.call(document.querySelectorAll('.goal-btn'), function (b) {
      b.addEventListener('click', function () { setGoal(b.getAttribute('data-goal')); });
    });
    $('goalCustomApply').addEventListener('click', function () { setGoal('custom'); });
    $('goalCustomInput').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); setGoal('custom'); }
    });

    // ── v2: 오늘의 당 — 기록 추가 이동/삭제 ──
    function jumpAdd() {
      var sec = $('todayAdd');
      if (sec && sec.scrollIntoView) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    $('todayJumpAdd').addEventListener('click', jumpAdd);
    $('todayLogList').addEventListener('click', function (e) {
      if (e.target.closest('#logEmptyJump')) { jumpAdd(); return; }
    });
    document.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-today-genrank],[data-today-mfds],[data-mfds-open],[data-today-del],[data-mfds-retry]') : null;
      if (!t) return;
      if (t.hasAttribute('data-today-genrank')) { e.preventDefault(); addGenrankToToday(t.getAttribute('data-today-genrank')); return; }
      if (t.hasAttribute('data-today-mfds')) { e.preventDefault(); addMfdsToToday(Number(t.getAttribute('data-today-mfds'))); return; }
      if (t.hasAttribute('data-mfds-open')) { e.preventDefault(); openMfdsLabel(Number(t.getAttribute('data-mfds-open'))); return; }
      if (t.hasAttribute('data-today-del')) { e.preventDefault(); removeTodayItem(t.getAttribute('data-today-del')); return; }
      if (t.hasAttribute('data-mfds-retry')) { e.preventDefault(); loadMfds().catch(function () {}); return; }
    });
    $('todayRecs').addEventListener('click', function (e) {
      var open = e.target.closest('[data-open]');
      if (open) openLabel(open.getAttribute('data-open'));
    });
    $('todaySearchResults').addEventListener('click', function (e) {
      var open = e.target.closest('[data-open]');
      if (open) openLabel(open.getAttribute('data-open'));
    });

    // ── v2: 오늘의 당 — ① 검색 기록 ──
    $('todaySearchInput').addEventListener('input', onTodaySearchInput);
    $('todaySearchClear').addEventListener('click', function () {
      $('todaySearchInput').value = '';
      onTodaySearchInput();
      $('todaySearchInput').focus();
    });

    // ── v2: 오늘의 당 — ② 사진 OCR ──
    $('ocrInput').addEventListener('change', onOcrFileChange);

    // ── v2: 오늘의 당 — ③ 직접 입력 ──
    $('manualForm').addEventListener('submit', onManualSubmit);
  }

  function init() {
    // PWA: 서비스 워커 등록 (https·localhost에서만, 실패해도 앱에는 영향 없음)
    try {
      if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
        navigator.serviceWorker.register('./sw.js').catch(function () {});
      }
    } catch (e) { /* 등록 실패는 조용히 무시 */ }

    // 메타 문구
    $('editionBadge').textContent = '에디션 ' + META.edition + ' · ' + META.editionDate;
    $('heroEdition').textContent = 'GENRANK · 에디션 ' + META.edition + ' · ' + META.editionDate + ' 측정';
    $('footerLine1').textContent = META.footerLine1;
    $('footerLine2').textContent = META.footerLine2;
    document.querySelectorAll('[data-unit]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-unit') === state.basis));
    });

    // ?list= 복원 (링크가 localStorage보다 우선)
    var params = new URLSearchParams(location.search);
    if (params.has('list')) {
      var ids = String(params.get('list') || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
      var seen = {};
      state.memo = ids.filter(function (id) {
        if (!BY_ID[id] || seen[id]) return false;
        seen[id] = true;
        return true;
      });
      state.fromLink = true;
      saveMemo();
    } else {
      state.memo = loadMemo();
    }

    renderSelects();
    loadTodayStore();
    bind();
    observeDock();
    renderAll();

    var h = (location.hash || '').replace('#', '');
    var initialTab = TABS.indexOf(h) >= 0 ? h : (state.fromLink ? 'memo' : 'home');
    setTab(initialTab, { scroll: false });

    // 자정(Asia/Seoul) 날짜 변경 감지 — 페이지를 열어 둔 채 날짜가 바뀌어도 자동 리셋
    setInterval(function () {
      var k = seoulDateKey();
      if (k !== TODAY.key) { TODAY.key = k; renderToday(); }
    }, 30000);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) {
        var k = seoulDateKey();
        if (k !== TODAY.key) { TODAY.key = k; renderToday(); }
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

/* Claude 5.5 effort karşılaştırması — veri: Artificial Analysis (data/claude55.js) */
(function () {
  'use strict';

  const DATA = window.CLAUDE55;
  const ORDER = ['Opus 5.5', 'Sonnet 5.5', 'Haiku 5.5'];
  const COLOR = { 'Opus 5.5': 'var(--s1)', 'Sonnet 5.5': 'var(--s2)', 'Haiku 5.5': 'var(--s3)' };
  const EFFORTS = ['Low', 'Medium', 'High', 'XHigh', 'Max'];
  const SHORT = { Low: 'L', Medium: 'M', High: 'H', XHigh: 'XH', Max: 'Max' };
  const RECS = ['haiku-medium', 'opus-medium', 'opus-high', 'opus-xhigh'];

  // ---------- metinler / strings ----------
  const T = {
    tr: {
      docTitle: 'Claude 5.5: effort seviyesine göre zekâ, maliyet ve hız',
      title: 'Claude 5.5: effort seviyesine göre zekâ, maliyet ve hız',
      lede: (c) => `En zeki seçenek <b>${c.top.name}</b>: ${c.top.intel} puan, görev başı ${c.usd(c.top.cost)}. ` +
        (c.second ? `<b>${c.second.name}</b> ${c.second.intel} puan alıyor; maliyeti %${100 - c.pct} daha düşük, cevaba ${c.faster} kat erken başlıyor. ` : '') +
        `En ucuzu <b>${c.cheap.name}</b>: ${c.cheap.intel} puan, görev başı ${c.usd(c.cheap.cost)}.`,
      sub: (c) => `Veri: Artificial Analysis Intelligence Index v${c.ver}, ${c.date}. 3 model × 5 effort seviyesi.`,
      'rec.h': 'Ne zaman hangisi?',
      'rec.note': 'Rakamlar Artificial Analysis testlerinde görev başı ortalama. Kendi işinde tutarlar değişir, sıralama genelde aynı kalır.',
      'rec.pickLabel': 'Öneri',
      'rec.avoid.h': 'Bunları seçme',
      'rec.avoid.p': 'Daha ucuzu, en az aynı zekâda var:',
      'rec.haiku-medium.h': 'Çok sayıda basit iş',
      'rec.haiku-medium.ex': 'Sınıflandırma, özet, çeviri, veri çıkarma.',
      'rec.haiku-medium.why': 'En ucuzlardan. Cevap hızlı başlıyor.',
      'rec.opus-medium.h': 'Günlük iş',
      'rec.opus-medium.ex': 'Kod yazma, metin, analiz, sohbet.',
      'rec.opus-medium.why': 'Sonnet High\'dan biraz pahalı ama belirgin daha zeki. Opus\'un varsayılan ayarı.',
      'rec.opus-high.h': 'Zor iş',
      'rec.opus-high.ex': 'Büyük kod değişikliği, çok adımlı plan.',
      'rec.opus-high.why': 'Medium\'dan biraz daha zeki. Bekleme hâlâ makul.',
      'rec.opus-xhigh.h': 'En zor iş',
      'rec.opus-xhigh.ex': 'Zor hata ayıklama, araştırma, kritik karar.',
      'rec.opus-xhigh.why': 'Puanı Max\'a çok yakın. Max\'tan çok daha ucuz ve hızlı.',
      'zeka.h': 'Zekâ puanı',
      'zeka.note': 'Artificial Analysis Intelligence Index. Yüksek daha iyi. Fareyle üstüne gelince değerler görünür.',
      'maliyet.h': 'Görev başı maliyet',
      'maliyet.note': 'Index\'teki bir görevin ortalama maliyeti: giriş, çıkış ve düşünme tokenları, liste fiyatıyla. Düşük daha iyi.',
      'hiz.h': 'Hız: cevabın başlaması için bekleme',
      'hiz.note': (c) => `Soruyu gönderdikten sonra cevabın ilk kelimesi gelene kadar geçen ortalama süre. Model bu sürede düşünüyor; effort arttıkça bekleme uzuyor. Dikey eksen logaritmik. Cevap başladıktan sonraki yazma hızı effort'la pek değişmiyor: ${c.tps}.`,
      'harita.h': 'Zekâ–maliyet haritası',
      'harita.note': 'Sol üst en iyisi: ucuz ve zeki. Kesikli çizgi verimli sınır: dolu noktalardan daha ucuz ve en az onlar kadar zeki başka seçenek yok. Boş noktaların daha iyi bir alternatifi var. Yatay eksen logaritmik.',
      'harita.x': 'Görev başı maliyet (log ölçek)',
      'harita.y': 'Zekâ puanı',
      'oran.h': 'Puan başına maliyet',
      'oran.note': 'Görev başı maliyet ÷ zekâ puanı, sent cinsinden. Kısa çubuk daha verimli. Ama en verimli her zaman en iyi değil: zor işte yüksek puan şart.',
      'mantikli.h': 'Mantıklı seçenekler (verimli sınır)',
      'mantikli.note': 'Ucuzdan pahalıya. Her satır bir öncekinden daha zeki. Son sütun: bir önceki satıra göre her ek puan için ödediğin ek tutar.',
      'mantikli.avoid': 'Bunları seçme: daha ucuzu, en az aynı zekâda var',
      'mantikli.avoidNote': 'Tek istisna hız: düşük effort\'lu Sonnet ve Opus cevaba daha erken başlar. Parantezdeki süreye bak.',
      'tablo.h': 'Tüm değerler',
      'th.model': 'Model', 'th.effort': 'Effort', 'th.intel': 'Zekâ', 'th.cost': 'Görev başı',
      'th.plusPts': '+ puan', 'th.plusUsd': '+ görev başı', 'th.perPt': 'Ek puan başına',
      'th.total': 'Index toplamı', 'th.cpp': 'Sent / puan', 'th.ttfa': 'İlk cevap', 'th.tps': 'Token/sn',
      'notes.h': 'Tanımlar ve kaynak',
      'def.intel.t': 'Zekâ puanı',
      'def.intel.d': 'Artificial Analysis Intelligence Index: akıl yürütme, kod, bilgi ve ajan görevlerinden oluşan birçok zor testin birleşik puanı. Yüksek daha iyi.',
      'def.cost.t': 'Görev başı maliyet',
      'def.cost.d': 'Artificial Analysis\'in Index\'i çalıştırırken ödediği tutarın görev başına ortalaması. Giriş, çıkış ve düşünme tokenlarını kapsar, liste fiyatıyla hesaplanır. "Index toplamı" bütün testin tutarıdır.',
      'def.speed.t': 'İlk cevap',
      'def.speed.d': 'İstek gönderildikten sonra cevabın ilk tokenı gelene kadar geçen ortalama süre. Düşünme süresi buna dahil. Token/sn: cevap başladıktan sonraki yazma hızı.',
      'def.effort.t': 'Effort',
      'def.effort.d': 'API\'de output_config.effort ile seçilir: low, medium, high, xhigh, max. Yüksek effort daha çok düşünme demek: daha çok token, para ve bekleme. Varsayılan: Opus 5.5 ve Haiku 5.5\'te medium, Sonnet 5.5\'te high.',
      'def.front.t': 'Verimli sınır',
      'def.front.d': 'Bir seçenekten daha ucuz olup en az onun kadar zeki başka seçenek yoksa, o seçenek sınırdadır. Sınırda olmayanı seçmek için tek sebep hız olabilir.',
      'def.src.t': 'Kaynak',
      'def.src.d': (c) => `<a href="https://artificialanalysis.ai">Artificial Analysis</a> ücretsiz Data API, ${c.date}. Yenilemek için: <code>node scripts/fetch-aa.mjs</code>.`,
      foot: 'Veri: <a href="https://artificialanalysis.ai">Artificial Analysis</a>. Bu sayfa Anthropic ya da Artificial Analysis ile bağlantılı değildir. Kod MIT lisanslı.',
      pts: 'puan', perTask: 'görev başı', firstAnswer: 'ilk cevap', frontierYes: 'Verimli sınırda', frontierNo: 'Daha iyi alternatifi var',
      tpsUnit: 'token/sn', centsUnit: '¢', sec: 'sn', min: 'dk',
      insteadOf: (bad, good) => `<b>${bad}</b> yerine ${good}`,
      locale: 'tr-TR',
    },
    en: {
      docTitle: 'Claude 5.5: intelligence, cost and speed by effort level',
      title: 'Claude 5.5: intelligence, cost and speed by effort level',
      lede: (c) => `The smartest option is <b>${c.top.name}</b>: ${c.top.intel} points at ${c.usd(c.top.cost)} per task. ` +
        (c.second ? `<b>${c.second.name}</b> scores ${c.second.intel}, costs ${100 - c.pct}% less and starts answering ${c.faster}× sooner. ` : '') +
        `The cheapest is <b>${c.cheap.name}</b>: ${c.cheap.intel} points at ${c.usd(c.cheap.cost)} per task.`,
      sub: (c) => `Data: Artificial Analysis Intelligence Index v${c.ver}, ${c.date}. 3 models × 5 effort levels.`,
      'rec.h': 'Which one when?',
      'rec.note': 'Figures are per-task averages from the Artificial Analysis tests. Your own costs will differ; the ranking usually holds.',
      'rec.pickLabel': 'Pick',
      'rec.avoid.h': 'Skip these',
      'rec.avoid.p': 'A cheaper option is at least as smart:',
      'rec.haiku-medium.h': 'Lots of simple tasks',
      'rec.haiku-medium.ex': 'Classification, summaries, translation, data extraction.',
      'rec.haiku-medium.why': 'Among the cheapest. Answers start quickly.',
      'rec.opus-medium.h': 'Everyday work',
      'rec.opus-medium.ex': 'Coding, writing, analysis, chat.',
      'rec.opus-medium.why': 'A bit pricier than Sonnet High but clearly smarter. Opus\'s default setting.',
      'rec.opus-high.h': 'Hard work',
      'rec.opus-high.ex': 'Large code changes, multi-step plans.',
      'rec.opus-high.why': 'A little smarter than Medium. The wait is still reasonable.',
      'rec.opus-xhigh.h': 'Hardest work',
      'rec.opus-xhigh.ex': 'Hard debugging, research, critical decisions.',
      'rec.opus-xhigh.why': 'Scores almost as high as Max. Much cheaper and faster than Max.',
      'zeka.h': 'Intelligence score',
      'zeka.note': 'Artificial Analysis Intelligence Index. Higher is better. Hover to see the values.',
      'maliyet.h': 'Cost per task',
      'maliyet.note': 'Average cost of one Index task: input, output and reasoning tokens at list price. Lower is better.',
      'hiz.h': 'Speed: waiting for the answer to start',
      'hiz.note': (c) => `Average time from sending the request until the first word of the answer arrives. The model is thinking during this time, so the wait grows with effort. The vertical axis is logarithmic. Once the answer starts, writing speed barely changes with effort: ${c.tps}.`,
      'harita.h': 'Intelligence vs cost map',
      'harita.note': 'Top left is best: cheap and smart. The dashed line is the efficient frontier: nothing is cheaper than a filled dot and at least as smart. Hollow dots have a better alternative. The horizontal axis is logarithmic.',
      'harita.x': 'Cost per task (log scale)',
      'harita.y': 'Intelligence score',
      'oran.h': 'Cost per point',
      'oran.note': 'Cost per task ÷ intelligence score, in cents. Shorter is more efficient. But the most efficient is not always the best: hard work needs a high score.',
      'mantikli.h': 'Sensible options (efficient frontier)',
      'mantikli.note': 'From cheapest to most expensive. Each row is smarter than the one before. Last column: what each extra point costs compared with the previous row.',
      'mantikli.avoid': 'Skip these: a cheaper option is at least as smart',
      'mantikli.avoidNote': 'The one exception is speed: low-effort Sonnet and Opus start answering sooner. Check the times in brackets.',
      'tablo.h': 'All values',
      'th.model': 'Model', 'th.effort': 'Effort', 'th.intel': 'Intelligence', 'th.cost': 'Per task',
      'th.plusPts': '+ points', 'th.plusUsd': '+ per task', 'th.perPt': 'Per extra point',
      'th.total': 'Index total', 'th.cpp': 'Cents / point', 'th.ttfa': 'First answer', 'th.tps': 'Tokens/s',
      'notes.h': 'Definitions and source',
      'def.intel.t': 'Intelligence score',
      'def.intel.d': 'Artificial Analysis Intelligence Index: a combined score from many hard tests covering reasoning, code, knowledge and agentic tasks. Higher is better.',
      'def.cost.t': 'Cost per task',
      'def.cost.d': 'What Artificial Analysis paid to run the Index, averaged per task. Includes input, output and reasoning tokens at list price. "Index total" is the cost of the whole test.',
      'def.speed.t': 'First answer',
      'def.speed.d': 'Average time from sending the request until the first answer token arrives, thinking time included. Tokens/s: writing speed once the answer has started.',
      'def.effort.t': 'Effort',
      'def.effort.d': 'Set in the API with output_config.effort: low, medium, high, xhigh, max. Higher effort means more thinking: more tokens, money and waiting. Default: medium on Opus 5.5 and Haiku 5.5, high on Sonnet 5.5.',
      'def.front.t': 'Efficient frontier',
      'def.front.d': 'An option is on the frontier if no other option is cheaper and at least as smart. The only reason to pick an option off the frontier is speed.',
      'def.src.t': 'Source',
      'def.src.d': (c) => `<a href="https://artificialanalysis.ai">Artificial Analysis</a> free Data API, ${c.date}. To refresh: <code>node scripts/fetch-aa.mjs</code>.`,
      foot: 'Data: <a href="https://artificialanalysis.ai">Artificial Analysis</a>. This page is not affiliated with Anthropic or Artificial Analysis. Code is MIT licensed.',
      pts: 'points', perTask: 'per task', firstAnswer: 'first answer', frontierYes: 'On the efficient frontier', frontierNo: 'Has a better alternative',
      tpsUnit: 'tokens/s', centsUnit: '¢', sec: 's', min: 'min',
      insteadOf: (bad, good) => `<b>${bad}</b>: ${good} instead`,
      locale: 'en-GB',
    },
  };

  let lang = 'tr';
  let F = null; // biçimlendiriciler / formatters

  function makeFormatters() {
    const loc = lang === 'tr'
      ? d3.formatLocale({ decimal: ',', thousands: '.', grouping: [3], currency: ['$', ''] })
      : d3.formatLocale({ decimal: '.', thousands: ',', grouping: [3], currency: ['$', ''] });
    const t = T[lang];
    const fix = (n) => loc.format(`,.${n}f`);
    const usd = (v) => v == null ? '–' : '$' + (v < 0.1 ? fix(3)(v) : fix(2)(v));
    const usdTick = (v) => '$' + (v < 0.1 ? fix(2)(v) : v < 1 ? fix(1)(v) : fix(0)(v));
    const usdBig = (v) => v == null ? '–' : '$' + fix(0)(v);
    const cents = (v) => v == null ? '–' : (v < 1 ? fix(2)(v) : v < 10 ? fix(1)(v) : fix(0)(v)) + ' ' + t.centsUnit;
    const sec = (v) => {
      if (v == null) return '–';
      if (v < 10) return fix(1)(v) + ' ' + t.sec;
      if (v < 60) return fix(0)(v) + ' ' + t.sec;
      const mm = Math.floor(v / 60), ss = Math.round(v - mm * 60);
      return ss ? `${mm} ${t.min} ${ss} ${t.sec}` : `${mm} ${t.min}`;
    };
    const secTick = (v) => v < 60 ? `${v} ${t.sec}` : `${v / 60} ${t.min}`;
    const int = (v) => v == null ? '–' : fix(0)(v);
    const num1 = fix(1);
    return { usd, usdTick, usdBig, cents, sec, secTick, int, num1 };
  }

  // ---------- veri / data ----------
  const P = DATA.rows.map((r) => ({
    key: r.key, model: r.model, effort: r.effort, rank: r.effort_rank,
    name: `${r.model} ${r.effort}`,
    intel: r.intelligence, cost: r.cost_per_task_usd, total: r.cost_total_usd,
    ttfa: r.first_answer_token_s, tps: r.output_tokens_per_s,
    cpp: r.cost_per_task_usd != null && r.intelligence ? (r.cost_per_task_usd * 100) / r.intelligence : null,
  }));
  const byKey = Object.fromEntries(P.map((d) => [d.key, d]));

  const FRONTIER = (() => {
    const s = P.filter((d) => d.cost != null && d.intel != null).sort((a, b) => a.cost - b.cost || b.intel - a.intel);
    const out = [];
    let best = -Infinity;
    for (const d of s) if (d.intel > best) { out.push(d); best = d.intel; }
    return out.map((d, i) => {
      const p = out[i - 1];
      return { d, plusPts: p ? d.intel - p.intel : null, plusUsd: p ? d.cost - p.cost : null, perPt: p ? (d.cost - p.cost) / (d.intel - p.intel) : null };
    });
  })();
  const ON_FRONTIER = new Set(FRONTIER.map((f) => f.d.key));

  // Daha ucuz ve en az aynı zekâdaki en ucuz alternatif / cheapest alternative that is at least as smart
  const DOMINATED = P.filter((d) => d.cost != null && d.intel != null && !ON_FRONTIER.has(d.key))
    .map((d) => {
      const alt = P.filter((o) => o !== d && o.cost != null && o.intel != null && o.cost < d.cost && o.intel >= d.intel)
        .sort((a, b) => a.cost - b.cost)[0];
      return alt ? { d, alt } : null;
    })
    .filter(Boolean)
    .sort((a, b) => b.d.cost - a.d.cost);

  // ---------- yardımcılar / helpers ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const sw = (model) => `<span class="cz-sw" style="background:${COLOR[model]}"></span>`;

  function frame(el, height, m) {
    el.innerHTML = '';
    const W = Math.max(300, el.clientWidth);
    const svg = d3.select(el).append('svg').attr('width', W).attr('height', height).attr('viewBox', `0 0 ${W} ${height}`).attr('role', 'img');
    const g = svg.append('g').attr('transform', `translate(${m.l},${m.t})`);
    const tip = document.createElement('div');
    tip.className = 'cz-tip';
    tip.hidden = true;
    el.appendChild(tip);
    return { svg, g, W, w: W - m.l - m.r, h: height - m.t - m.b, tip };
  }

  function showTip(fr, el, ev, title, rows) {
    const tip = fr.tip;
    tip.innerHTML = `<div class="cz-tip-h">${esc(title)}</div>` + rows.map((r) =>
      `<div class="cz-tip-row">${r.model ? sw(r.model) : ''}<span>${esc(r.label)}</span><b>${esc(r.value)}</b></div>`).join('');
    tip.hidden = false;
    const [px, py] = d3.pointer(ev, el);
    const cw = el.clientWidth, tw = tip.offsetWidth, th = tip.offsetHeight;
    let x = px + 14;
    if (x + tw > cw) x = px - tw - 14;
    if (x < 0) x = 0;
    let y = py - th - 10;
    if (y < 0) y = py + 16;
    tip.style.left = x + 'px';
    tip.style.top = y + 'px';
  }
  const hideTip = (fr) => { fr.tip.hidden = true; };

  function yGrid(g, y, w, ticks, fmt) {
    for (const v of ticks) {
      g.append('line').attr('class', 'cz-gridline').attr('x1', 0).attr('x2', w).attr('y1', y(v)).attr('y2', y(v));
      g.append('text').attr('class', 'cz-tick').attr('x', -8).attr('y', y(v)).attr('dy', '0.32em').attr('text-anchor', 'end').text(fmt(v));
    }
  }

  function barPath(x, y, w, h, r) {
    if (h <= 0) return '';
    r = Math.min(r, w / 2, h);
    return `M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z`;
  }
  function barPathH(x, y, w, h, r) {
    if (w <= 0) return '';
    r = Math.min(r, h / 2, w);
    return `M${x},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h - r}Q${x + w},${y + h} ${x + w - r},${y + h}H${x}Z`;
  }

  // ---------- grafikler / charts ----------
  function drawLines(el, o) {
    const m = { l: 56, r: 92, t: 12, b: 30 };
    const fr = frame(el, 320, m);
    fr.svg.attr('aria-label', o.aria);
    const x = d3.scalePoint(EFFORTS, [0, fr.w]).padding(0.3);
    const y = (o.log ? d3.scaleLog() : d3.scaleLinear()).domain(o.domain).range([fr.h, 0]);
    yGrid(fr.g, y, fr.w, o.ticks, o.fmtTick);
    if (!o.log) fr.g.append('line').attr('class', 'cz-baseline').attr('x1', 0).attr('x2', fr.w).attr('y1', fr.h).attr('y2', fr.h);
    for (const e of EFFORTS) fr.g.append('text').attr('class', 'cz-tick').attr('x', x(e)).attr('y', fr.h + 20).attr('text-anchor', 'middle').text(e);

    const series = ORDER.map((model) => ({ model, pts: P.filter((d) => d.model === model && o.value(d) != null).sort((a, b) => a.rank - b.rank) }));
    const line = d3.line().x((d) => x(d.effort)).y((d) => y(o.value(d)));
    for (const s of series) {
      fr.g.append('path').attr('d', line(s.pts)).style('fill', 'none').style('stroke', COLOR[s.model]).style('stroke-width', 2);
      for (const d of s.pts) fr.g.append('circle').attr('class', 'cz-dot').attr('cx', x(d.effort)).attr('cy', y(o.value(d))).attr('r', 4).style('fill', COLOR[s.model]);
    }
    const ends = series.filter((s) => s.pts.length).map((s) => {
      const last = s.pts[s.pts.length - 1];
      return { model: s.model, x: x(last.effort), y: y(o.value(last)) };
    }).sort((a, b) => a.y - b.y);
    for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 15) ends[i].y = ends[i - 1].y + 15;
    for (const e of ends) fr.g.append('text').attr('class', 'cz-end').attr('x', e.x + 10).attr('y', e.y).attr('dy', '0.32em').text(e.model);

    const cross = fr.g.append('line').attr('class', 'cz-cross').attr('y1', 0).attr('y2', fr.h).style('display', 'none');
    const move = (ev) => {
      const [mx] = d3.pointer(ev, fr.g.node());
      const e = EFFORTS.reduce((a, b) => (Math.abs(x(b) - mx) < Math.abs(x(a) - mx) ? b : a));
      cross.attr('x1', x(e)).attr('x2', x(e)).style('display', null);
      const rows = P.filter((d) => d.effort === e && o.value(d) != null).sort((a, b) => o.value(b) - o.value(a))
        .map((d) => ({ model: d.model, label: d.model, value: o.fmtVal(d) }));
      showTip(fr, el, ev, 'Effort: ' + e, rows);
    };
    fr.g.append('rect').attr('width', fr.w).attr('height', fr.h).style('fill', 'transparent')
      .on('pointermove', move).on('pointerdown', move)
      .on('pointerleave', () => { cross.style('display', 'none'); hideTip(fr); });
  }

  function drawGroupedBars(el, o) {
    const m = { l: 56, r: 8, t: 20, b: 30 };
    const fr = frame(el, 320, m);
    fr.svg.attr('aria-label', o.aria);
    const x0 = d3.scaleBand(EFFORTS, [0, fr.w]).paddingInner(0.28).paddingOuter(0.1);
    const x1 = d3.scaleBand(ORDER, [0, x0.bandwidth()]).paddingInner(0.1);
    const y = d3.scaleLinear([0, d3.max(P, o.value) * 1.08], [fr.h, 0]).nice();
    yGrid(fr.g, y, fr.w, y.ticks(5).filter((v) => v > 0), o.fmtTick);
    for (const e of EFFORTS) fr.g.append('text').attr('class', 'cz-tick').attr('x', x0(e) + x0.bandwidth() / 2).attr('y', fr.h + 20).attr('text-anchor', 'middle').text(e);
    const showVals = x1.bandwidth() >= 36;
    for (const d of P) {
      const v = o.value(d);
      if (v == null) continue;
      const bx = x0(d.effort) + x1(d.model), bw = x1.bandwidth(), by = y(v);
      fr.g.append('path').attr('class', 'cz-bar').attr('d', barPath(bx, by, bw, fr.h - by, 4)).style('fill', COLOR[d.model]);
      if (showVals) fr.g.append('text').attr('class', 'cz-val').attr('x', bx + bw / 2).attr('y', by - 5).attr('text-anchor', 'middle').style('font-size', '11px').text(o.fmtVal(v));
    }
    fr.g.append('line').attr('class', 'cz-baseline').attr('x1', 0).attr('x2', fr.w).attr('y1', fr.h).attr('y2', fr.h);
    for (const e of EFFORTS) {
      const move = (ev) => {
        const rows = ORDER.map((mo) => byKey[P.find((d) => d.model === mo && d.effort === e)?.key]).filter(Boolean)
          .map((d) => ({ model: d.model, label: d.model, value: o.fmtVal(o.value(d)) }));
        showTip(fr, el, ev, 'Effort: ' + e, rows);
      };
      fr.g.append('rect').attr('x', x0(e) - (x0.step() - x0.bandwidth()) / 2).attr('width', x0.step()).attr('y', 0).attr('height', fr.h)
        .style('fill', 'transparent').on('pointermove', move).on('pointerdown', move).on('pointerleave', () => hideTip(fr));
    }
  }

  function drawMap(el) {
    const t = T[lang];
    const m = { l: 56, r: 28, t: 22, b: 44 };
    const fr = frame(el, 400, m);
    fr.svg.attr('aria-label', t['harita.h']);
    const pts = P.filter((d) => d.cost != null && d.intel != null);
    const x = d3.scaleLog([d3.min(pts, (d) => d.cost) * 0.75, d3.max(pts, (d) => d.cost) * 1.35], [0, fr.w]);
    const yMin = Math.floor((d3.min(pts, (d) => d.intel) - 4) / 10) * 10;
    const yMax = Math.ceil((d3.max(pts, (d) => d.intel) + 4) / 10) * 10;
    const y = d3.scaleLinear([yMin, yMax], [fr.h, 0]);
    yGrid(fr.g, y, fr.w, y.ticks(5), F.int);
    const [lo, hi] = x.domain();
    // Dar ekranda çakışan etiketleri at / drop ticks that would collide on narrow screens
    const xt = [];
    for (const v of [0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20]) {
      if (v < lo || v > hi) continue;
      if (!xt.length || x(v) - x(xt[xt.length - 1]) >= 44) xt.push(v);
    }
    for (const v of xt) {
      fr.g.append('line').attr('class', 'cz-gridline').attr('x1', x(v)).attr('x2', x(v)).attr('y1', 0).attr('y2', fr.h);
      fr.g.append('text').attr('class', 'cz-tick').attr('x', x(v)).attr('y', fr.h + 18).attr('text-anchor', 'middle').text(F.usdTick(v));
    }
    fr.g.append('line').attr('class', 'cz-baseline').attr('x1', 0).attr('x2', fr.w).attr('y1', fr.h).attr('y2', fr.h);
    fr.g.append('text').attr('class', 'cz-tick').attr('x', fr.w).attr('y', fr.h + 38).attr('text-anchor', 'end').text(t['harita.x']);
    fr.g.append('text').attr('class', 'cz-tick').attr('x', -m.l + 4).attr('y', -10).text(t['harita.y']);

    const fpts = FRONTIER.map((f) => f.d);
    fr.g.append('path').attr('class', 'cz-frontier')
      .attr('d', d3.line().curve(d3.curveStepAfter).x((d) => x(d.cost)).y((d) => y(d.intel))(fpts));

    for (const d of pts) {
      const on = ON_FRONTIER.has(d.key);
      fr.g.append('circle').attr('class', 'cz-pt').attr('cx', x(d.cost)).attr('cy', y(d.intel)).attr('r', on ? 6 : 5)
        .style('fill', on ? COLOR[d.model] : 'var(--panel)').style('stroke', on ? 'var(--panel)' : COLOR[d.model]);
      // Sınırdaki noktada çizgi sağa ve aşağı gider, etiket üste / frontier line leaves right and below, so label above
      const pos = on ? 'above' : d.model === 'Sonnet 5.5' ? 'below' : 'right';
      fr.g.append('text').attr('class', 'cz-ptlbl')
        .attr('x', pos === 'right' ? x(d.cost) + 9 : x(d.cost))
        .attr('y', pos === 'above' ? y(d.intel) - 11 : pos === 'below' ? y(d.intel) + 18 : y(d.intel))
        .attr('dy', pos === 'right' ? '0.32em' : 0).attr('text-anchor', pos === 'right' ? 'start' : 'middle').text(SHORT[d.effort]);
    }

    const ring = fr.g.append('circle').attr('r', 10).style('fill', 'none').style('stroke', 'var(--ref)').style('stroke-width', 1.5).style('display', 'none').style('pointer-events', 'none');
    const move = (ev) => {
      const [mx, my] = d3.pointer(ev, fr.g.node());
      let best = null, bd = 30 * 30;
      for (const d of pts) {
        const dx = x(d.cost) - mx, dy = y(d.intel) - my, dd = dx * dx + dy * dy;
        if (dd < bd) { bd = dd; best = d; }
      }
      if (!best) { ring.style('display', 'none'); hideTip(fr); return; }
      ring.attr('cx', x(best.cost)).attr('cy', y(best.intel)).style('display', null);
      showTip(fr, el, ev, best.name, [
        { model: best.model, label: t['th.intel'], value: F.int(best.intel) },
        { label: t['th.cost'], value: F.usd(best.cost) },
        { label: t['th.ttfa'], value: F.sec(best.ttfa) },
        { label: ON_FRONTIER.has(best.key) ? t.frontierYes : t.frontierNo, value: '' },
      ]);
    };
    fr.g.append('rect').attr('width', fr.w).attr('height', fr.h).style('fill', 'transparent')
      .on('pointermove', move).on('pointerdown', move)
      .on('pointerleave', () => { ring.style('display', 'none'); hideTip(fr); });
  }

  function drawRatio(el) {
    const t = T[lang];
    const rows = P.filter((d) => d.cpp != null).sort((a, b) => a.cpp - b.cpp);
    const rowH = 26;
    const m = { l: 132, r: 64, t: 4, b: 26 };
    const fr = frame(el, rows.length * rowH + m.t + m.b, m);
    fr.svg.attr('aria-label', t['oran.h']);
    const x = d3.scaleLinear([0, d3.max(rows, (d) => d.cpp)], [0, fr.w]).nice();
    const y = d3.scaleBand(rows.map((d) => d.key), [0, fr.h]).paddingInner(0.28);
    for (const v of x.ticks(5)) {
      fr.g.append('line').attr('class', 'cz-gridline').attr('x1', x(v)).attr('x2', x(v)).attr('y1', 0).attr('y2', fr.h);
      fr.g.append('text').attr('class', 'cz-tick').attr('x', x(v)).attr('y', fr.h + 18).attr('text-anchor', 'middle').text(F.int(v) + ' ¢');
    }
    fr.g.append('line').attr('class', 'cz-baseline').attr('x1', 0).attr('x2', 0).attr('y1', 0).attr('y2', fr.h);
    for (const d of rows) {
      const by = y(d.key), bh = y.bandwidth();
      fr.g.append('path').attr('class', 'cz-bar').attr('d', barPathH(0, by, Math.max(1, x(d.cpp)), bh, 4)).style('fill', COLOR[d.model]);
      fr.g.append('text').attr('class', 'cz-tick').attr('x', -8).attr('y', by + bh / 2).attr('dy', '0.32em').attr('text-anchor', 'end').text(`${d.model} · ${d.effort}`);
      fr.g.append('text').attr('class', 'cz-val').attr('x', x(d.cpp) + 6).attr('y', by + bh / 2).attr('dy', '0.32em').text(F.cents(d.cpp));
      const move = (ev) => showTip(fr, el, ev, d.name, [
        { model: d.model, label: t['th.cpp'], value: F.cents(d.cpp) },
        { label: t['th.intel'], value: F.int(d.intel) },
        { label: t['th.cost'], value: F.usd(d.cost) },
      ]);
      fr.g.append('rect').attr('x', -m.l).attr('y', by - (y.step() - bh) / 2).attr('width', fr.w + m.l + m.r).attr('height', y.step())
        .style('fill', 'transparent').on('pointermove', move).on('pointerdown', move).on('pointerleave', () => hideTip(fr));
    }
  }

  // ---------- metin bölümleri / text sections ----------
  function ctx() {
    const fetched = new Date(DATA.fetched_at);
    return {
      date: new Intl.DateTimeFormat(T[lang].locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(fetched),
      ver: DATA.intelligence_index_version ?? '?',
    };
  }

  function applyI18n() {
    const t = T[lang], c = ctx();
    document.documentElement.lang = lang;
    document.title = t.docTitle;
    for (const el of document.querySelectorAll('[data-i18n]')) {
      const v = t[el.dataset.i18n];
      el.textContent = typeof v === 'function' ? v(c) : v ?? '';
    }
    for (const el of document.querySelectorAll('[data-i18n-html]')) {
      const v = t[el.dataset.i18nHtml];
      el.innerHTML = typeof v === 'function' ? v(c) : v ?? '';
    }
    for (const b of document.querySelectorAll('.cz-lang button')) b.setAttribute('aria-pressed', String(b.dataset.lang === lang));

    // özet / lede
    const top = FRONTIER[FRONTIER.length - 1].d;
    const second = FRONTIER.length > 1 ? FRONTIER[FRONTIER.length - 2].d : null;
    const cheap = FRONTIER[0].d;
    document.getElementById('lede').innerHTML = t.lede({
      top, second, cheap, usd: F.usd,
      pct: second ? Math.round((second.cost / top.cost) * 100) : 0,
      faster: second && second.ttfa ? Math.round(top.ttfa / second.ttfa) : 0,
    });
    document.getElementById('sub').textContent = t.sub(c);

    // hız notu / speed note
    const tps = ORDER.map((mo) => {
      const v = d3.mean(P.filter((d) => d.model === mo), (d) => d.tps);
      return `${mo.replace(' 5.5', '')} ~${Math.round(v / 10) * 10}`;
    }).join(', ') + ' ' + t.tpsUnit;
    document.getElementById('hiz-note').textContent = t['hiz.note']({ tps });

    // lejantlar / legends
    const modelItems = ORDER.map((mo) => `<li>${sw(mo)}${esc(mo)}</li>`).join('');
    for (const ul of document.querySelectorAll('[data-legend="models"]')) ul.innerHTML = modelItems;
    for (const ul of document.querySelectorAll('[data-legend="map"]')) {
      ul.innerHTML = modelItems +
        `<li><span class="cz-k cz-k-fill"></span>${esc(t.frontierYes)}</li>` +
        `<li><span class="cz-k cz-k-hollow"></span>${esc(t.frontierNo)}</li>` +
        `<li><span class="cz-k cz-k-line"></span>${esc(t['def.front.t'])}</li>`;
    }

    // öneri kartları / recommendation cards
    const stats = (d) => `${F.int(d.intel)} ${t.pts} · ${F.usd(d.cost)} ${t.perTask} · ${t.firstAnswer} ~${F.sec(d.ttfa)}`;
    const cards = RECS.filter((k) => byKey[k]).map((k) => {
      const d = byKey[k];
      return `<article class="cz-rec">
        <h3>${esc(t[`rec.${k}.h`])}</h3>
        <p class="cz-rec-ex">${esc(t[`rec.${k}.ex`])}</p>
        <p class="cz-rec-pick">${sw(d.model)}${esc(d.name)}</p>
        <p class="cz-rec-stats">${esc(stats(d))}</p>
        <p class="cz-rec-why">${esc(t[`rec.${k}.why`])}</p>
      </article>`;
    });
    if (DOMINATED.length) {
      cards.push(`<article class="cz-rec cz-rec-avoid">
        <h3>${esc(t['rec.avoid.h'])}</h3>
        <p class="cz-rec-ex">${esc(t['rec.avoid.p'])}</p>
        <ul>${DOMINATED.map((x) => `<li>${t.insteadOf(esc(x.d.name), esc(x.alt.name))}</li>`).join('')}</ul>
      </article>`);
    }
    document.getElementById('recs').innerHTML = cards.join('');

    // verimli sınır tablosu / frontier table
    document.getElementById('frontier-body').innerHTML = FRONTIER.map((f) => `<tr>
      <td>${sw(f.d.model)} ${esc(f.d.model)}</td><td>${esc(f.d.effort)}</td>
      <td class="num">${F.int(f.d.intel)}</td><td class="num">${F.usd(f.d.cost)}</td>
      <td class="num">${f.plusPts == null ? '–' : '+' + F.int(f.plusPts)}</td>
      <td class="num">${f.plusUsd == null ? '–' : '+' + F.usd(f.plusUsd)}</td>
      <td class="num">${f.perPt == null ? '–' : F.usd(f.perPt)}</td></tr>`).join('');

    document.getElementById('better-list').innerHTML = DOMINATED.map((x) =>
      `<li><b>${esc(x.d.name)}</b> (${F.int(x.d.intel)} ${t.pts}, ${F.usd(x.d.cost)}, ${F.sec(x.d.ttfa)}) → ` +
      `<b>${esc(x.alt.name)}</b> (${F.int(x.alt.intel)} ${t.pts}, ${F.usd(x.alt.cost)}, ${F.sec(x.alt.ttfa)})</li>`).join('') +
      `<li class="cz-note" style="list-style:none;margin-left:-1.2em">${esc(t['mantikli.avoidNote'])}</li>`;

    // tüm değerler / all values
    document.getElementById('all-body').innerHTML = P.map((d) => `<tr>
      <td>${sw(d.model)} ${esc(d.model)}</td><td>${esc(d.effort)}</td>
      <td class="num">${F.int(d.intel)}</td><td class="num">${F.usd(d.cost)}</td>
      <td class="num">${F.usdBig(d.total)}</td><td class="num">${F.cents(d.cpp)}</td>
      <td class="num">${F.sec(d.ttfa)}</td><td class="num">${F.int(d.tps)}</td></tr>`).join('');
  }

  function drawCharts() {
    const t = T[lang];
    const iMax = d3.max(P, (d) => d.intel);
    drawLines(document.getElementById('chart-int'), {
      aria: t['zeka.h'], value: (d) => d.intel, domain: [0, Math.ceil((iMax + 5) / 10) * 10],
      ticks: d3.range(10, Math.ceil((iMax + 5) / 10) * 10 + 1, 10), fmtTick: F.int,
      fmtVal: (d) => `${F.int(d.intel)} ${t.pts}`,
    });
    drawGroupedBars(document.getElementById('chart-cost'), {
      aria: t['maliyet.h'], value: (d) => d.cost, fmtTick: F.usdTick, fmtVal: F.usd,
    });
    const sMin = d3.min(P, (d) => d.ttfa), sMax = d3.max(P, (d) => d.ttfa);
    const sDom = [sMin * 0.7, sMax * 1.5];
    drawLines(document.getElementById('chart-speed'), {
      aria: t['hiz.h'], log: true, value: (d) => d.ttfa, domain: sDom,
      ticks: [1, 2, 5, 10, 30, 60, 120, 300, 600].filter((v) => v >= sDom[0] && v <= sDom[1]), fmtTick: F.secTick,
      fmtVal: (d) => `${F.sec(d.ttfa)} · ${F.int(d.tps)} ${t.tpsUnit}`,
    });
    drawMap(document.getElementById('chart-map'));
    drawRatio(document.getElementById('chart-ratio'));
  }

  function setLang(l, save) {
    lang = T[l] ? l : 'tr';
    F = makeFormatters();
    if (save) {
      try { localStorage.setItem('cz-lang', lang); } catch { /* yok say / ignore */ }
      const u = new URL(location.href);
      if (lang === 'tr') u.searchParams.delete('lang'); else u.searchParams.set('lang', lang);
      history.replaceState(null, '', u);
    }
    applyI18n();
    drawCharts();
  }

  let stored = null;
  try { stored = localStorage.getItem('cz-lang'); } catch { /* yok say / ignore */ }
  const fromUrl = new URLSearchParams(location.search).get('lang');
  for (const b of document.querySelectorAll('.cz-lang button')) b.addEventListener('click', () => setLang(b.dataset.lang, true));
  setLang(fromUrl || stored || 'tr', false);

  let timer = null, lastW = window.innerWidth;
  window.addEventListener('resize', () => {
    if (window.innerWidth === lastW) return;
    lastW = window.innerWidth;
    clearTimeout(timer);
    timer = setTimeout(drawCharts, 150);
  });
})();

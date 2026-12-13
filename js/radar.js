const RADAR_DATA = [
  {id:'inv', label:'Investment & Task', short:'Investment', pct:77, crore:'₹15,256 Cr', ease:92, scamId:15,
   note:'Biggest rupee loss per victim (fake stock/VIP IPO groups & Telegram prepaid tasks), yet 100% avoidable.',
   rule:'Only invest via SEBI-registered brokers; never deposit money for "task" payouts.'},
  {id:'dig', label:'Digital Arrest', short:'Digital Arrest', pct:8, crore:'₹1,585 Cr', ease:96, scamId:2,
   note:'2.41L+ cases (2022–25). Relies purely on fear & fake police video calls — zero malware involved.',
   rule:'Indian law has NO "Digital Arrest". Cut the call and dial 1930.'},
  {id:'card', label:'Card & UPI Fraud', short:'Card / UPI', pct:7, crore:'₹1,387 Cr', ease:90, scamId:5,
   note:'Happens via QR collect traps, OTP sharing, or fake customer care numbers.',
   rule:'UPI PIN is ONLY for sending money, never for receiving refunds or tips.'},
  {id:'sex', label:'Sextortion Calls', short:'Sextortion', pct:4, crore:'₹793 Cr', ease:94, scamId:13,
   note:'Recorded stranger video calls used to threaten students and working adults.',
   rule:'Keep friend lists private, ignore unknown video calls, and never pay.'},
  {id:'ecom', label:'Fake Shopping', short:'E-Commerce', pct:3, crore:'₹594 Cr', ease:88, scamId:6,
   note:'Cloned 80%-off brand ads & fake advance-fee escrow links for buyers and freelancers.',
   rule:'Check the exact domain URL and avoid advance fees to unknown sellers.'},
  {id:'app', label:'APK & Malware', short:'APK / Apps', pct:1, crore:'₹198 Cr', ease:95, scamId:1,
   note:'Smaller total share, but spreads fast via WhatsApp Wedding.apk & fake loan/mod apps.',
   rule:'Never install .apk files from WhatsApp/Telegram; keep Play Protect ON.'}
];
let radMode = 'loss', radSel = 0;

function drawRadar(){
  const svg = $('ffRadar');
  if (!svg) return;
  const loc = (typeof RADAR_I18N !== 'undefined' && RADAR_I18N[S.lang]) || null;
  if (loc) {
    const rh = document.querySelector('.radar-head h2'), rp = document.querySelector('.radar-head p');
    if (rh) rh.innerHTML = `${esc(loc.title)} <span class="badge os" style="vertical-align:middle">${esc(loc.badge)}</span>`;
    if (rp) rp.textContent = loc.sub;
    $('radLossBtn').textContent = loc.lossBtn;
    $('radPrevBtn').textContent = loc.prevBtn;
    const ks = document.querySelectorAll('.kpi');
    [loc.k1, loc.k2, loc.k3].forEach((k, idx) => {
      if (!ks[idx]) return;
      ks[idx].querySelector('small').textContent = k[0];
      ks[idx].querySelector('b').textContent = k[1];
      ks[idx].querySelector('span').textContent = k[2];
    });
  } else {
    const rh = document.querySelector('.radar-head h2'), rp = document.querySelector('.radar-head p');
    if (rh) rh.innerHTML = `🕸️ India Scam Awareness Radar <span class="badge os" style="vertical-align:middle">Official Data</span>`;
    if (rp) rp.textContent = 'Tap any corner of the spider chart to see real loss share & how easily that scam can be prevented — awareness, not fear.';
    $('radLossBtn').textContent = '📊 Loss Share (%)';
    $('radPrevBtn').textContent = '🛡️ Ease of Prevention';
    const ks = document.querySelectorAll('.kpi');
    [['2025 Reported Loss','₹22,495 Cr','28.15L complaints (MHA / I4C)'],['Blocked via 1930','₹8,690 Cr','Saved in Golden Hour (CFCFRMS)'],['Digital Txn Safety','99.998%','1 in 78,408 txns hit (RBI Sep \'26)']].forEach((k, idx) => {
      if (!ks[idx]) return;
      ks[idx].querySelector('small').textContent = k[0];
      ks[idx].querySelector('b').textContent = k[1];
      ks[idx].querySelector('span').textContent = k[2];
    });
  }

  const items = RADAR_DATA.map((d, i) => loc ? Object.assign({}, d, loc.cats[i]) : d);
  const cx = 170, cy = 160, R = 104, N = items.length;
  const isSafe = radMode === 'prev';
  const vals = items.map(d => isSafe ? d.ease : Math.max(18, Math.round(Math.sqrt(d.pct / 77) * 100)));
  const pt = (i, rFrac) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i / N);
    return [(cx + R * rFrac * Math.cos(a)).toFixed(1), (cy + R * rFrac * Math.sin(a)).toFixed(1)];
  };
  let out = '';
  [1, .75, .5, .25].forEach((f, idx) => {
    const pts = items.map((_, i) => pt(i, f).join(',')).join(' ');
    out += `<polygon points="${pts}" class="${idx%2?'rf-ring-alt':'rf-grid'}"/>`;
  });
  items.forEach((_, i) => {
    const [x, y] = pt(i, 1);
    out += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" class="rf-axis"/>`;
  });
  const polyPts = vals.map((v, i) => pt(i, v / 100).join(',')).join(' ');
  out += `<polygon points="${polyPts}" class="rf-poly${isSafe?' safe-mode':''}"/>`;

  items.forEach((d, i) => {
    const [dx, dy] = pt(i, vals[i] / 100);
    const [lx, ly] = pt(i, 1.24);
    const anchor = +lx < cx - 12 ? 'end' : (+lx > cx + 12 ? 'start' : 'middle');
    const metricTxt = isSafe ? `${d.ease}%` : `${d.pct}% (${d.crore})`;
    out += `<circle cx="${dx}" cy="${dy}" r="${i===radSel?7:5}" class="rf-dot${isSafe?' safe-mode':''}${i===radSel?' active':''}" data-ri="${i}" tabindex="0" role="button" aria-label="${esc(d.label)}: ${metricTxt}"/>`;
    out += `<text x="${lx}" y="${+ly - 3}" text-anchor="${anchor}" class="rf-lbl" data-ri="${i}">${esc(d.short)}</text>`;
    out += `<text x="${lx}" y="${+ly + 10}" text-anchor="${anchor}" class="rf-sub" data-ri="${i}">${esc(metricTxt)}</text>`;
  });
  svg.innerHTML = out;

  const cur = items[radSel];
  const jumpTxt = loc ? loc.jump : 'See example ↓';
  const ruleLbl = loc ? loc.ruleLbl : '✅ Golden Rule:';
  $('radarDetail').innerHTML = `
    <div class="radar-detail-top">
      <h3>${esc(cur.label)} — <span style="color:${isSafe?'var(--ok)':'var(--accent)'}">${isSafe ? cur.ease+'%' : cur.pct+'% ('+cur.crore+')'}</span></h3>
      <button class="pill-btn" id="jumpScamBtn" style="padding:4px 10px;font-size:.78rem">${esc(jumpTxt)}</button>
    </div>
    <p style="margin:0 0 8px;font-size:.86rem;color:var(--muted)">${esc(cur.note)}</p>
    <div style="font-size:.84rem;font-weight:600;color:var(--ok)">${esc(ruleLbl)} ${esc(cur.rule)}</div>
  `;
  $('jumpScamBtn').onclick = () => {
    S.persona = 'all'; S.os = 'all'; S.q = ''; $('searchInput').value = '';
    S.selId = cur.scamId;
    renderAll();
    document.querySelector('.workspace').scrollIntoView({behavior:'smooth', block:'start'});
  };

  $('radarBars').innerHTML = items.map((d, i) => `
    <div class="rb-row ${i===radSel?'active':''} ${isSafe?'safe-mode':''}" data-ri="${i}">
      <span style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(d.label)}</span>
      <div class="rb-track"><div class="rb-fill" style="width:${isSafe?d.ease:Math.max(4,d.pct)}%"></div></div>
      <span style="text-align:right;font-weight:700">${isSafe?d.ease+'%':d.pct+'%'}</span>
    </div>
  `).join('');
}

$('radLossBtn').onclick = () => {
  radMode = 'loss';
  $('radLossBtn').setAttribute('aria-pressed','true');
  $('radPrevBtn').setAttribute('aria-pressed','false');
  drawRadar();
};
$('radPrevBtn').onclick = () => {
  radMode = 'prev';
  $('radLossBtn').setAttribute('aria-pressed','false');
  $('radPrevBtn').setAttribute('aria-pressed','true');
  drawRadar();
};
document.addEventListener('click', e => {
  const el = e.target.closest && e.target.closest('[data-ri]');
  if (!el) return;
  radSel = +el.dataset.ri;
  drawRadar();
});
drawRadar();
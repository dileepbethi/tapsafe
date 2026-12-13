/* ============ FREE-FIRE STYLE OFFICIAL SPIDER RADAR ============ */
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
  const cx = 170, cy = 160, R = 104, N = RADAR_DATA.length;
  const isSafe = radMode === 'prev';
  const vals = RADAR_DATA.map(d => isSafe ? d.ease : Math.max(18, Math.round(Math.sqrt(d.pct / 77) * 100)));
  const pt = (i, rFrac) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i / N);
    return [(cx + R * rFrac * Math.cos(a)).toFixed(1), (cy + R * rFrac * Math.sin(a)).toFixed(1)];
  };
  let out = '';
  [1, .75, .5, .25].forEach((f, idx) => {
    const pts = RADAR_DATA.map((_, i) => pt(i, f).join(',')).join(' ');
    out += `<polygon points="${pts}" class="${idx%2?'rf-ring-alt':'rf-grid'}"/>`;
  });
  RADAR_DATA.forEach((_, i) => {
    const [x, y] = pt(i, 1);
    out += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" class="rf-axis"/>`;
  });
  const polyPts = vals.map((v, i) => pt(i, v / 100).join(',')).join(' ');
  out += `<polygon points="${polyPts}" class="rf-poly${isSafe?' safe-mode':''}"/>`;

  RADAR_DATA.forEach((d, i) => {
    const [dx, dy] = pt(i, vals[i] / 100);
    const [lx, ly] = pt(i, 1.24);
    const anchor = +lx < cx - 12 ? 'end' : (+lx > cx + 12 ? 'start' : 'middle');
    const metricTxt = isSafe ? `${d.ease}% preventable` : `${d.pct}% (${d.crore})`;
    out += `<circle cx="${dx}" cy="${dy}" r="${i===radSel?7:5}" class="rf-dot${isSafe?' safe-mode':''}${i===radSel?' active':''}" data-ri="${i}" tabindex="0" role="button" aria-label="${esc(d.label)}: ${metricTxt}"/>`;
    out += `<text x="${lx}" y="${+ly - 3}" text-anchor="${anchor}" class="rf-lbl" data-ri="${i}">${esc(d.short)}</text>`;
    out += `<text x="${lx}" y="${+ly + 10}" text-anchor="${anchor}" class="rf-sub" data-ri="${i}">${esc(metricTxt)}</text>`;
  });
  svg.innerHTML = out;

  const cur = RADAR_DATA[radSel];
  $('radarDetail').innerHTML = `
    <div class="radar-detail-top">
      <h3>${esc(cur.label)} — <span style="color:${isSafe?'var(--ok)':'var(--accent)'}">${isSafe ? cur.ease+'% Preventable' : cur.pct+'% of Losses ('+cur.crore+')'}</span></h3>
      <button class="pill-btn" id="jumpScamBtn" style="padding:4px 10px;font-size:.78rem">See example ↓</button>
    </div>
    <p style="margin:0 0 8px;font-size:.86rem;color:var(--muted)">${esc(cur.note)}</p>
    <div style="font-size:.84rem;font-weight:600;color:var(--ok)">✅ Golden Rule: ${esc(cur.rule)}</div>
  `;
  $('jumpScamBtn').onclick = () => {
    S.persona = 'all'; S.os = 'all'; S.q = ''; $('searchInput').value = '';
    S.selId = cur.scamId;
    renderAll();
    document.querySelector('.workspace').scrollIntoView({behavior:'smooth', block:'start'});
  };

  $('radarBars').innerHTML = RADAR_DATA.map((d, i) => `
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

});
$('osSeg').addEventListener('click', e => {
  const b = e.target.closest('[data-os]'); if (!b) return;
  S.os = b.dataset.os;
  $('osSeg').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.os === S.os));
  renderStream();
});
$('streamList').addEventListener('click', e => {
  const b = e.target.closest('[data-id]'); if (!b) return;
  S.selId = +b.dataset.id; renderStream();
});
$('searchInput').addEventListener('input', e => { S.q = e.target.value; renderStream(); });
$('modeSimple').onclick = () => { S.mode = 'simple'; renderAll(); };
$('modeTech').onclick = () => { S.mode = 'tech'; renderAll(); };
$('langSel').onchange = e => { S.lang = e.target.value; renderAll(); };
$('themeBtn').onclick = () => {
  S.theme = S.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = S.theme;
};
$('sosOpenBtn').onclick = openSOS;
$('mobSos').onclick = openSOS;
$('quizOpenBtn').onclick = () => { qi = 0; qScore = 0; openQuiz(); };
$('mobQuiz').onclick = () => { qi = 0; qScore = 0; openQuiz(); };
$('modal').addEventListener('click', e => { if (e.target === $('modal')) $('modal').close(); });
$('modal').addEventListener('close', () => { try{speechSynthesis.cancel();}catch(e){} });

renderAll();
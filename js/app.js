const S = {
  lang: 'en', mode: 'simple', persona: 'all', os: 'all', q: '', selId: 1,
  theme: 'light'
};
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const sf = (s, k) => (typeof SCAM_I18N !== 'undefined' && SCAM_I18N[S.lang] && SCAM_I18N[S.lang][s.id] && SCAM_I18N[S.lang][s.id][k]) || s[k];
function renderStory(){
  const arr = (typeof STORY_I18N !== 'undefined' && STORY_I18N[S.lang]) || (typeof STORY_I18N !== 'undefined' && STORY_I18N.en);
  if (!arr) return;
  document.querySelectorAll('#story .panel').forEach((p, i) => {
    const d = arr[i]; if (!d) return;
    const k = p.querySelector('.kick'), h = p.querySelector('h1,h2'), ps = p.querySelectorAll('p:not(.kick):not(.hint)'), b = p.querySelector('.cta-row a'), ht = p.querySelector('.hint');
    if (k) k.textContent = d.k;
    if (h) h.textContent = d.h;
    if (ps[0]) ps[0].textContent = d.p;
    if (ps[1]) ps[1].textContent = '';
    if (b && d.b) b.textContent = d.b;
    if (ht && d.hint) ht.textContent = d.hint;
  });
}
const t = k => (UI[S.lang] && UI[S.lang][k]) || UI.en[k];

function showToast(msg){
  const el = $('toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(()=>{ el.hidden = true; }, 2200);
}

function getFiltered(){
  const q = S.q.trim().toLowerCase();
  return SCAMS.filter(s => {
    if (S.persona !== 'all' && s.persona !== S.persona) return false;
    if (S.os !== 'all' && !s.os.includes(S.os)) return false;
    if (q) {
      const hay = (s.title + ' ' + (s.title_te||'') + ' ' + s.entry + ' ' + s.mockText + ' ' + s.persona).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderPersonas(){
  $('personaTabs').innerHTML = PERSONAS.map(p => {
    const count = p.id === 'all' ? SCAMS.length : SCAMS.filter(s => s.persona === p.id).length;
    const label = p[S.lang] || p.en;
    return `<button class="p-tab" data-persona="${p.id}" aria-pressed="${S.persona===p.id}">${p.icon} ${esc(label)} <span class="cnt">${count}</span></button>`;
  }).join('');
}

function renderStream(){
  const list = getFiltered();
  $('streamCount').textContent = list.length;
  if (!list.length) {
    $('streamList').innerHTML = `<div style="padding:28px 18px;text-align:center;color:var(--muted);font-size:.9rem">${esc(t('empty'))}</div>`;
    $('stagePanel').innerHTML = `<div style="padding:40px 20px;text-align:center;color:var(--muted)">${esc(t('empty'))}</div>`;
    return;
  }
  if (!list.some(x => x.id === S.selId)) S.selId = list[0].id;
  $('streamList').innerHTML = list.map(s => {
    const pObj = PERSONAS.find(p => p.id === s.persona);
    const title = sf(s, 'title');
    return `<button class="s-item ${s.id===S.selId?'active':''}" data-id="${s.id}">
      <div class="s-ico">${s.icon}</div>
      <div class="s-meta">
        <div class="s-title">${esc(title)}</div>
        <div class="s-sub">
          <span>${pObj.icon} ${esc(pObj[S.lang]||pObj.en)}</span>
          <span>•</span>
          <span class="sev ${s.sev}">${s.sev==='high'?'● High Risk':'● Medium'}</span>
        </div>
      </div>
    </button>`;
  }).join('');
  renderStage(list.find(x => x.id === S.selId));
}

function renderStage(s){
  if (!s) return;
  const pObj = PERSONAS.find(p => p.id === s.persona);
  const title = sf(s, 'title');
  const osLabel = s.os.map(o => o==='android' ? '🤖 Android' : '🍎 iOS').join(' · ');
  const waText = encodeURIComponent(`⚠️ Scam Alert: ${s.title}\n❌ ${s.dont}\n✅ ${s.do}\n🚨 If scammed, call 1930.`);
  $('stagePanel').innerHTML = `
    <div class="stage-top">
      <div>
        <div class="stage-badges">
          <span class="badge">${pObj.icon} ${esc(pObj[S.lang]||pObj.en)}</span>
          <span class="badge os">${osLabel}</span>
          <span class="badge danger">${s.sev==='high'?'High Impact':'Medium Risk'}</span>
        </div>
        <h2>${s.icon} ${esc(title)}</h2>
      </div>
      <div class="stage-tools">
        <button class="pill-btn" id="speakBtn">${t('speak')}</button>
        <a class="pill-btn" href="https://wa.me/?text=${waText}" target="_blank" rel="noopener">${t('share')}</a>
      </div>
    </div>

    <div class="stage-grid">
      <div class="phone-mock" aria-label="Fake scam message preview">
        <div class="phone-notch"></div>
        <div class="phone-app"><span>${esc(s.mockApp)}</span><span>12:41 PM</span></div>
        <div style="font-size:.66rem;font-weight:800;letter-spacing:.05em;color:#94a3b8;margin-top:10px">${esc(t('mockLabel'))}</div>
        <div class="msg-bubble">
          <div class="msg-sender">⚠️ ${esc(s.mockSender)}</div>
          <div>${esc(s.mockText).replace(/\n/g,'<br>')}</div>
          <div class="msg-cta">${esc(s.mockCta)}</div>
        </div>
        <div class="phone-warn"><span>💡</span><span>${esc(sf(s,'warn'))}</span></div>
      </div>

      <div class="journey">
        <div class="j-step"><small>${esc(t('entry'))}</small>${esc(sf(s,'entry'))}</div>
        <div class="j-step"><small>${esc(t('loss'))}</small>${esc(sf(s,'loss'))}</div>
        <div class="j-pair">
          <div class="j-step dont"><small>${esc(t('dont'))}</small>${esc(sf(s,'dont'))}</div>
          <div class="j-step do"><small>${esc(t('do'))}</small>${esc(sf(s,'do'))}</div>
        </div>
        ${S.mode==='tech' ? `
          <div class="tech-box">
            <small>${esc(t('how'))}</small>${esc(sf(s,'tech'))}
            <small style="margin-top:10px">${esc(t('chk'))}</small>${esc(sf(s,'chk'))}
          </div>
        ` : ''}
      </div>
    </div>
  `;
  $('speakBtn').onclick = () => {
    try {
      const u = new SpeechSynthesisUtterance(`${title}. ${sf(s,'entry')} ${sf(s,'dont')} ${sf(s,'do')}`);
      u.lang = S.lang === 'te' ? 'te-IN' : S.lang === 'hi' ? 'hi-IN' : 'en-IN';
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
      showToast('🔊 Reading aloud...');
    } catch(e) { showToast('Voice not supported on this browser'); }
  };
}

function renderAll(){
  $('heroTitle').textContent = t('heroTitle');
  $('heroSub').textContent = t('heroSub');
  $('modeSimple').textContent = t('simple');
  $('modeTech').textContent = t('tech');
  $('modeSimple').setAttribute('aria-pressed', S.mode === 'simple');
  $('modeTech').setAttribute('aria-pressed', S.mode === 'tech');
  $('searchInput').placeholder = t('search');
  $('streamLabel').textContent = t('stream');
  $('quizBtnTxt').textContent = t('quizBtn');
  $('sosBtnTxt').textContent = t('sosBtn');
  renderPersonas();
  renderStream();
  renderStory();
  if (typeof drawRadar === 'function') drawRadar();
  renderStory();
  if (typeof drawRadar === 'function') drawRadar();
}

function openSOS(){
  let checked = [];
  try { checked = JSON.parse(localStorage.getItem('tapsafe_sos') || '[]'); } catch(e){}
  const list = t('panic');
  $('modalBody').innerHTML = `
    <div class="dlg-h"><h3>${esc(t('sosTitle'))}</h3><button class="pill-btn" id="closeDlg">✕</button></div>
    <div class="dlg-b">
      <p style="margin:0;color:var(--muted);font-size:.9rem">${esc(t('sosNote'))}</p>
      <div class="meter"><i id="sosBar" style="width:${checked.length/list.length*100}%"></i></div>
      <ul class="chk-list" id="sosList">
        ${list.map((txt,i) => `<li><label><input type="checkbox" data-idx="${i}" ${checked.includes(i)?'checked':''}><span>${esc(txt)}</span></label></li>`).join('')}
      </ul>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <a class="pill-btn sos-btn" href="tel:1930">${esc(t('call1930'))}</a>
        <a class="pill-btn" href="https://cybercrime.gov.in" target="_blank" rel="noopener">${esc(t('reportOnline'))}</a>
        <button class="pill-btn" id="resetSos" style="margin-left:auto">${esc(t('reset'))}</button>
      </div>
    </div>
  `;
  $('modal').showModal();
  $('closeDlg').onclick = () => $('modal').close();
  $('resetSos').onclick = () => { try{localStorage.removeItem('tapsafe_sos');}catch(e){} openSOS(); };
  $('sosList').onchange = () => {
    const ids = [...$('sosList').querySelectorAll('input:checked')].map(el => +el.dataset.idx);
    try { localStorage.setItem('tapsafe_sos', JSON.stringify(ids)); } catch(e){}
    $('sosBar').style.width = (ids.length / list.length * 100) + '%';
  };
}

let qi = 0, qScore = 0;
function openQuiz(){
  if (qi >= QUIZ.length) {
    $('modalBody').innerHTML = `
      <div class="dlg-h"><h3>🎯 Score: ${qScore} / ${QUIZ.length}</h3><button class="pill-btn" id="closeDlg">✕</button></div>
      <div class="dlg-b">
        <p style="margin:0">${qScore === QUIZ.length ? 'Awesome! Share this with your parents & colleagues.' : 'Good try! Review the flagged scenarios in the Threat Stream.'}</p>
        <button class="pill-btn" id="retryQuiz">Play Again</button>
      </div>`;
    $('modal').showModal();
    $('closeDlg').onclick = () => $('modal').close();
    $('retryQuiz').onclick = () => { qi = 0; qScore = 0; openQuiz(); };
    return;
  }
  const cur = QUIZ[qi]; const qLoc = (typeof QUIZ_I18N !== 'undefined' && QUIZ_I18N[S.lang] && QUIZ_I18N[S.lang][qi]) || cur; const qLoc = (typeof QUIZ_I18N !== 'undefined' && QUIZ_I18N[S.lang] && QUIZ_I18N[S.lang][qi]) || cur;
  $('modalBody').innerHTML = `
    <div class="dlg-h"><h3>🎯 Question ${qi+1} of ${QUIZ.length}</h3><button class="pill-btn" id="closeDlg">✕</button></div>
    <div class="dlg-b">
      <div class="meter"><i style="width:${qi/QUIZ.length*100}%"></i></div>
      <p style="font-size:1.05rem;font-weight:600;margin:4px 0">${esc(qLoc.q)}</p>
      <div style="display:flex;gap:10px" id="qBtns">
        <button class="pill-btn sos-btn" data-ans="1">🚫 Scam</button>
        <button class="pill-btn" style="background:var(--ok);color:#fff;border-color:var(--ok)" data-ans="0">✅ Safe</button>
      </div>
      <div id="qFeedback"></div>
    </div>`;
  $('modal').showModal();
  $('closeDlg').onclick = () => $('modal').close();
  $('qBtns').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    const right = (b.dataset.ans === '1') === cur.scam;
    if (right) qScore++;
    $('qBtns').querySelectorAll('button').forEach(x => x.disabled = true);
    $('qFeedback').innerHTML = `
      <p style="font-weight:700;color:${right?'var(--ok)':'var(--danger)'}">${right?'✔ Correct!':'✘ Careful — that was a '+(cur.scam?'Scam':'Safe action')}</p>
      <p style="margin:0 0 12px;color:var(--muted);font-size:.9rem">${esc(qLoc.why)}</p>
      <button class="pill-btn" id="nextQ">${qi===QUIZ.length-1?'See Score':'Next →'}</button>`;
    $('nextQ').onclick = () => { qi++; openQuiz(); };
  };
}

// Event Listeners
$('personaTabs').addEventListener('click', e => {
  const b = e.target.closest('[data-persona]'); if (!b) return;
  S.persona = b.dataset.persona; renderAll();
});
$('osSeg').addEventListener('click', e => {
  const b = e.target.closest('[data-os]'); if (!b) return;
  S.os = b.dataset.os;
  $('osSeg').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.os === S.os));
  renderStream();
  renderStory();
  if (typeof drawRadar === 'function') drawRadar();
  renderStory();
  if (typeof drawRadar === 'function') drawRadar();
});
$('streamList').addEventListener('click', e => {
  const b = e.target.closest('[data-id]'); if (!b) return;
  S.selId = +b.dataset.id; renderStream();
  renderStory();
  if (typeof drawRadar === 'function') drawRadar();
  renderStory();
  if (typeof drawRadar === 'function') drawRadar();
});
$('searchInput').addEventListener('input', e => { S.q = e.target.value; renderStream();
  renderStory();
  if (typeof drawRadar === 'function') drawRadar();
  renderStory();
  if (typeof drawRadar === 'function') drawRadar(); });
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
if('serviceWorker' in navigator){navigator.serviceWorker.register('./sw.js').catch(()=>{});}

(() => {
  const ABOUT_I18N = {
    en: {
      btn: 'About',
      top: 'Top',
      pill: 'Official Data · Dec 2026',
      title: 'About TapSafe & Data Sources',
      lead: 'TapSafe is a free, open-source phone safety guide for India (Android & iOS) built for Parents, Students, Salaried Employees, Gig Workers, and Freelancers.',
      realTitle: 'Verified Official Data',
      realList: [
        'MHA / I4C NCRP (2025): ₹22,495 Cr reported loss across 28.15 lakh complaints; category loss shares (77% Investment & Task, 8% Digital Arrest, 7% Card/UPI, 4% Sextortion, 3% E-Commerce, 1% APK).',
        'CFCFRMS / 1930 Helpline (Jan 2026): ₹8,690 Cr cumulatively blocked/recovered in the Golden Hour.',
        'RBI Payment Indicators (Sep 2026): 99.998% digital transaction safety (1 in 78,408 transactions hit).'
      ],
      noteTitle: 'Transparency Note',
      noteBody: 'The "Ease of Prevention" radar view is an educational awareness score (not a government metric). Phone message previews are realistic sample mockups for learning—never real victim data.',
      alertsTitle: 'Latest India Cyber Alerts',
      alertsSub: 'Auto-updated every 12h via GitHub Actions',
      repo: 'Open Source on GitHub (MIT License)'
    },
    te: {
      btn: 'గురించి',
      top: 'పైకి',
      pill: 'అధికారిక డేటా · Dec 2026',
      title: 'TapSafe & డేటా వివరాలు',
      lead: 'TapSafe అనేది తల్లిదండ్రులు, విద్యార్థులు, ఉద్యోగులు, గిగ్ వర్కర్లు, ఫ్రీలాన్సర్ల కోసం ఉచిత, ఓపెన్-సోర్స్ ఫోన్ సేఫ్టీ గైడ్.',
      realTitle: 'నిజమైన అధికారిక గణాంకాలు',
      realList: [
        'MHA / I4C NCRP (2025): ₹22,495 కోట్ల నష్టం (28.15 లక్షల ఫిర్యాదులు); విభాగాల వారీగా 77% ఇన్వెస్ట్‌మెంట్, 8% డిజిటల్ అరెస్ట్, 7% కార్డ్/UPI, 4% సెక్స్‌టార్షన్, 3% ఇ-కామర్స్, 1% APK.',
        'CFCFRMS / 1930 హెల్ప్‌లైన్ (Jan 2026): గోల్డెన్ అవర్‌లో ₹8,690 కోట్లు బ్లాక్/రికవర్ అయ్యాయి.',
        'RBI పేమెంట్ డేటా (Sep 2026): 99.998% డిజిటల్ లావాదేవీలు సురక్షితం.'
      ],
      noteTitle: 'పారదర్శకత గమనిక',
      noteBody: '"Ease of Prevention" వ్యూ అనేది అవగాహన కోసం ఇచ్చిన ఎడ్యుకేషనల్ స్కోర్ మాత్రమే. ఫోన్ స్క్రీన్‌పై కనిపించే మెసేజ్‌లు నేర్చుకోవడానికి ఉదాహరణలు.',
      alertsTitle: 'తాజా ఇండియా సైబర్ అలర్ట్స్',
      alertsSub: 'GitHub Actions ద్వారా ప్రతి 12 గంటలకు ఆటో-అప్‌డేట్',
      repo: 'GitHub ఓపెన్-సోర్స్ (MIT License)'
    },
    hi: {
      btn: 'जानकारी',
      top: 'ऊपर',
      pill: 'आधिकारिक डेटा · Dec 2026',
      title: 'TapSafe और डेटा स्रोत',
      lead: 'TapSafe माता-पिता, छात्रों, कर्मचारियों, गिग वर्कर्स और फ्रीलांसरों के लिए एक मुफ्त, ओपन-सोर्स फोन सुरक्षा गाइड है।',
      realTitle: 'सत्यापित आधिकारिक डेटा',
      realList: [
        'MHA / I4C NCRP (2025): 28.15 लाख शिकायतों में ₹22,495 करोड़ का नुकसान; 77% निवेश, 8% डिजिटल अरेस्ट, 7% कार्ड/UPI, 4% सेक्सटॉर्शन, 3% ई-कॉमर्स, 1% APK।',
        'CFCFRMS / 1930 हेल्पलाइन (Jan 2026): गोल्डन आवर में ₹8,690 करोड़ ब्लॉक/रिकवर।',
        'RBI पेमेंट इंडिकेटर्स (Sep 2026): 99.998% डिजिटल लेनदेन सुरक्षित।'
      ],
      noteTitle: 'पारदर्शिता नोट',
      noteBody: '"Ease of Prevention" एक शैक्षिक जागरूकता स्कोर है (सरकारी आंकड़ा नहीं)। फोन स्क्रीन पर दिखने वाले संदेश केवल सीखने के लिए उदाहरण हैं।',
      alertsTitle: 'ताज़ा इंडिया साइबर अलर्ट्स',
      alertsSub: 'GitHub Actions द्वारा हर 12 घंटे में ऑटो-अपडेट',
      repo: 'GitHub ओपन-सोर्स (MIT License)'
    }
  };

  const getLang = () => (typeof S !== 'undefined' && S.lang) || document.getElementById('langSel')?.value || 'en';

  // 1. Add About button in topbar & update live-pill honestly
  const topActions = document.querySelector('.top-actions');
  let aboutBtn = document.getElementById('aboutOpenBtn');
  if (topActions && !aboutBtn) {
    aboutBtn = document.createElement('button');
    aboutBtn.id = 'aboutOpenBtn';
    aboutBtn.type = 'button';
    aboutBtn.className = 'pill-btn';
    const themeBtn = document.getElementById('themeBtn');
    topActions.insertBefore(aboutBtn, themeBtn || null);
  }

  // 2. Create About dialog
  let aboutDlg = document.getElementById('aboutModal');
  if (!aboutDlg) {
    aboutDlg = document.createElement('dialog');
    aboutDlg.id = 'aboutModal';
    aboutDlg.className = 'about-dialog';
    document.body.appendChild(aboutDlg);
    aboutDlg.addEventListener('click', (e) => {
      if (e.target === aboutDlg) aboutDlg.close();
    });
  }

  // 3. Create Back-to-Top button
  let topBtn = document.getElementById('backTopBtn');
  if (!topBtn) {
    topBtn = document.createElement('button');
    topBtn.id = 'backTopBtn';
    topBtn.type = 'button';
    topBtn.className = 'back-top';
    topBtn.hidden = true;
    document.body.appendChild(topBtn);
    topBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    window.addEventListener('scroll', () => {
      topBtn.hidden = window.scrollY < 420;
    }, { passive: true });
  }

  let feedData = null;

  function renderExtras() {
    const L = ABOUT_I18N[getLang()] || ABOUT_I18N.en;
    if (aboutBtn) aboutBtn.innerHTML = `ℹ️ <span>${L.btn}</span>`;
    if (topBtn) topBtn.innerHTML = `↑ <span>${L.top}</span>`;

    const pill = document.querySelector('.live-pill');
    if (pill) {
      const stamp = feedData?.updated_at ? `Official Data · ${feedData.updated_at.split(',')[0]}` : L.pill;
      pill.innerHTML = `<span class="dot" aria-hidden="true"></span> ${stamp}`;
    }

    aboutDlg.innerHTML = `
      <div class="about-box">
        <div class="about-head">
          <h3>🛡️ ${L.title}</h3>
          <button type="button" class="pill-btn" id="aboutCloseBtn" aria-label="Close">✕</button>
        </div>
        <p class="about-lead">${L.lead}</p>
        <div class="about-sec">
          <h4>${L.realTitle}</h4>
          <ul>${L.realList.map(x => `<li>${x}</li>`).join('')}</ul>
        </div>
        <div class="about-sec about-note">
          <h4>${L.noteTitle}</h4>
          <p>${L.noteBody}</p>
        </div>
        <div class="about-foot">
          <a href="https://github.com/dileepbethi/tapsafe" target="_blank" rel="noopener" class="pill-btn">${L.repo} ↗</a>
          <a href="https://cybercrime.gov.in" target="_blank" rel="noopener" class="pill-btn">cybercrime.gov.in ↗</a>
        </div>
      </div>`;
    document.getElementById('aboutCloseBtn')?.addEventListener('click', () => aboutDlg.close());
    renderAlerts();
  }

  function renderAlerts() {
    if (!feedData || !Array.isArray(feedData.items) || !feedData.items.length) return;
    const L = ABOUT_I18N[getLang()] || ABOUT_I18N.en;
    let sec = document.getElementById('liveAlertsCard');
    if (!sec) {
      sec = document.createElement('section');
      sec.id = 'liveAlertsCard';
      sec.className = 'alerts-card';
      const anchor = document.querySelector('.radar-card') || document.querySelector('.shell');
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(sec, anchor.nextSibling);
    }
    sec.innerHTML = `
      <div class="alerts-head">
        <div>
          <h3>📡 ${L.alertsTitle}</h3>
          <p>${L.alertsSub} · <span>${feedData.updated_at}</span></p>
        </div>
      </div>
      <div class="alerts-grid">
        ${feedData.items.map(it => `
          <a class="alert-item" href="${it.link}" target="_blank" rel="noopener">
            <span class="alert-meta">${it.source} · ${it.date}</span>
            <span class="alert-title">${it.title}</span>
          </a>`).join('')}
      </div>`;
  }

  if (aboutBtn) aboutBtn.addEventListener('click', () => { renderExtras(); aboutDlg.showModal(); });
  document.getElementById('langSel')?.addEventListener('change', () => setTimeout(renderExtras, 30));

  renderExtras();
  fetch('./data/feed.json?t=' + Date.now())
    .then(r => r.ok ? r.json() : null)
    .then(d => { if (d) { feedData = d; renderExtras(); } })
    .catch(() => {});
})();

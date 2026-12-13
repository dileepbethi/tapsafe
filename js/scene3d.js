(function(){
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
const cv = $('gl'), story = $('story');
if ($('scamCount')) $('scamCount').textContent = SCAMS.length;
const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('in', e.isIntersecting)), {threshold:.3});
document.querySelectorAll('.panel').forEach(p => io.observe(p));
$('streamList').setAttribute('data-lenis-prevent','');
$('modal').setAttribute('data-lenis-prevent','');

let lenis = null;
try { if (window.Lenis && !reduce) lenis = new Lenis({lerp:.09}); } catch(e){}
document.querySelectorAll('a[href="#explore"]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  const el = $('explore');
  lenis ? lenis.scrollTo(el, {offset:-56}) : el.scrollIntoView({behavior: reduce ? 'auto' : 'smooth'});
}));

function init(){
  const T = THREE;
  const ren = new T.WebGLRenderer({canvas:cv, antialias:true});
  ren.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new T.Scene();
  scene.background = new T.Color(0x070b14);
  scene.fog = new T.Fog(0x070b14, 9, 24);
  const cam = new T.PerspectiveCamera(45, 1, .1, 60);
  scene.add(new T.AmbientLight(0x8899bb, .8));
  const key = new T.PointLight(0x4f8cff, 2.4, 30); key.position.set(3,3,5); scene.add(key);
  const rim = new T.PointLight(0xff3b4a, 0, 20); rim.position.set(-4,-1,3); scene.add(rim);
  const cBlue = new T.Color(0x4f8cff), cGreen = new T.Color(0x22c55e);

  const rig = new T.Group(); scene.add(rig);
  const phone = new T.Group(); rig.add(phone);
  phone.add(new T.Mesh(new T.BoxGeometry(1.7,3.4,.18), new T.MeshStandardMaterial({color:0x1b2233, metalness:.8, roughness:.35})));
  const sc = document.createElement('canvas'); sc.width = 340; sc.height = 680;
  const tex = new T.CanvasTexture(sc);
  const screen = new T.Mesh(new T.PlaneGeometry(1.56,3.2), new T.MeshBasicMaterial({map:tex}));
  screen.position.z = .095; phone.add(screen);

  function paint(s){
    const g = sc.getContext('2d');
    g.fillStyle = ['#0f172a','#3b0d14','#052e22'][s]; g.fillRect(0,0,340,680);
    const tx = (x,y,f,c) => { g.font = f; g.fillStyle = c; g.fillText(x,20,y); };
    tx('WhatsApp · 12:41',40,'600 20px sans-serif','#94a3b8');
    if (s === 0) {
      g.fillStyle = '#1e293b'; g.fillRect(16,80,308,190);
      tx('Ravi (friend)',116,'700 22px sans-serif','#fca5a5');
      tx('Wedding-Invite.apk',160,'600 24px sans-serif','#fff');
      tx('Tap to open the card',200,'20px sans-serif','#cbd5e1');
      tx('▶ OPEN',248,'700 22px sans-serif','#ef4444');
    } else if (s === 1) {
      tx('⚠',200,'700 110px sans-serif','#ef4444');
      tx('OTP stolen',290,'700 34px sans-serif','#fff');
      tx('₹48,000 debited',340,'600 26px sans-serif','#fca5a5');
      tx('Contacts leaked',385,'600 22px sans-serif','#fca5a5');
    } else {
      tx('✓',220,'700 130px sans-serif','#22c55e');
      tx('Blocked',300,'700 38px sans-serif','#fff');
      tx('Call 1930',350,'600 26px sans-serif','#86efac');
      tx('cybercrime.gov.in',390,'20px sans-serif','#bbf7d0');
    }
    tex.needsUpdate = true;
  }
  let st = -1;

  const labels = ['APK','OTP','UPI','Call','Wi-Fi','Link','QR','Job'];
  const nodes = labels.map((l,i) => {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = 'rgba(239,68,68,.92)'; g.beginPath(); g.arc(64,64,56,0,7); g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = 4; g.stroke();
    g.fillStyle = '#fff'; g.font = '700 34px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(l,64,66);
    const m = new T.SpriteMaterial({map:new T.CanvasTexture(c), transparent:true});
    const s = new T.Sprite(m); s.scale.set(.8,.8,1); rig.add(s);
    return {s, m, a:i/labels.length*6.283, h:(Math.random()-.5)*3, v:.25+Math.random()*.2};
  });

  const N = 240, pp = new Float32Array(N*3), dirs = [], seed = [];
  for (let i=0;i<N;i++){ dirs.push(new T.Vector3(Math.random()-.5, Math.random()-.5, Math.random()-.2).normalize()); seed.push(Math.random()); }
  const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.BufferAttribute(pp,3));
  const pm = new T.PointsMaterial({color:0xff5a64, size:.07, transparent:true, opacity:0, depthWrite:false, blending:T.AdditiveBlending});
  rig.add(new T.Points(pg, pm));

  const shield = new T.Mesh(new T.SphereGeometry(2.7,32,20), new T.MeshBasicMaterial({color:0x22c55e, wireframe:true, transparent:true, opacity:0}));
  rig.add(shield);

  const SN = 700, sp = new Float32Array(SN*3);
  for (let i=0;i<SN;i++){ const r = 12+Math.random()*14, a = Math.random()*6.283, b = Math.acos(2*Math.random()-1);
    sp[i*3] = r*Math.sin(b)*Math.cos(a); sp[i*3+1] = r*Math.cos(b); sp[i*3+2] = r*Math.sin(b)*Math.sin(a); }
  const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(sp,3));
  const stars = new T.Points(sg, new T.PointsMaterial({color:0x9db4ff, size:.05, transparent:true, opacity:.7}));
  scene.add(stars);

  function resize(){ ren.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth/innerHeight; cam.updateProjectionMatrix(); }
  resize(); addEventListener('resize', resize);
  let mx = 0, my = 0, smx = 0, smy = 0, cur = 0;
  addEventListener('pointermove', e => { mx = e.clientX/innerWidth - .5; my = e.clientY/innerHeight - .5; });
  const ss = (u,a,b) => { const x = Math.min(1, Math.max(0,(u-a)/(b-a))); return x*x*(3-2*x); };

  return function draw(now){
    const r = story.getBoundingClientRect();
    if (r.bottom < -50) { cv.style.visibility = 'hidden'; return; }
    cv.style.visibility = 'visible';
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
    cur += (p - cur) * (reduce ? 1 : .07);
    smx += (mx - smx) * .05; smy += (my - smy) * .05;
    const u = cur * 4, mob = innerWidth < 800;
    const near = ss(u,.5,1.5) * (1 - ss(u,2.7,3.4));
    const red = ss(u,1.7,2.3) * (1 - ss(u,2.8,3.2));
    const green = ss(u,2.8,3.4);
    const rad = 4.8 - 3.1*near + 3.2*green;
    rig.position.x = mob ? 0 : 1.7 * Math.cos(u * Math.PI);
    rig.position.y = mob ? .9 : 0;
    phone.rotation.y = (reduce ? 0 : now*.0003) + u*.9 + smx*.5;
    phone.rotation.x = smy*.3;
    cam.position.set(0,.3, (mob ? 9 : 7.2) - 1.2*near);
    cam.lookAt(0,0,0);
    nodes.forEach(n => {
      const a = n.a + (reduce ? 0 : now*.0004)*n.v*3 + u*.5;
      n.s.position.set(Math.cos(a)*rad, n.h*(1-.5*near), Math.sin(a)*rad*.7);
      n.m.opacity = 1 - green*.75;
    });
    pm.opacity = red*.9;
    if (red > .01) {
      for (let i=0;i<N;i++){
        const d = (((now*.0006*(.5+seed[i]) + seed[i]*3) % 1)) * 3.2 + .9;
        pp[i*3] = dirs[i].x*d; pp[i*3+1] = dirs[i].y*d; pp[i*3+2] = dirs[i].z*d;
      }
      pg.attributes.position.needsUpdate = true;
    }
    rim.intensity = red*3;
    key.color.copy(cBlue).lerp(cGreen, green);
    shield.material.opacity = green*.35*(.75 + .25*Math.sin(now*.003));
    shield.scale.setScalar(.5 + .5*green);
    shield.rotation.y = now*.0003;
    stars.rotation.y = now*.00002;
    const s = red > .5 ? 1 : (green > .5 ? 2 : 0);
    if (s !== st) { st = s; paint(s); }
    ren.render(scene, cam);
  };
}

let draw = null;
try { if (window.THREE) draw = init(); } catch(e){ draw = null; }
if (!draw) { cv.style.display = 'none'; story.classList.add('nogl'); }
function frame(now){
  if (lenis) lenis.raf(now);
  if (draw && !document.hidden) draw(now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
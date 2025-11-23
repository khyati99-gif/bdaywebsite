/* level2.js
   Level 2: ask 7 capitals -> fade-in monument inside polaroid behind transparent couple photo ->
   final Rapunzel & Eugene + unfurling scroll with the birthday letter.
   Uses Unsplash images (no local downloads required).
   Expects assets/photo.png (transparent) already present.
*/

const questions = [
  { country: "France", accepted: ["paris"], img: "https://images.unsplash.com/photo-1473186578172-c141e6798cf4?w=1600&q=80&auto=format&fit=crop&ixlib=rb-4.0.3" },
  { country: "Norway", accepted: ["oslo"], img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1600&q=80&auto=format&fit=crop&ixlib=rb-4.0.3" },
  { country: "UAE", accepted: ["abu dhabi","abudhabi","abu-dhabi"], img: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=1600&q=80&auto=format&fit=crop&ixlib=rb-4.0.3" },
  { country: "United States", accepted: ["washington","washington dc","washington, d.c.","dc","washington d.c."], img: "https://images.unsplash.com/photo-1508253578933-8f10b9f32c8f?w=1600&q=80&auto=format&fit=crop&ixlib=rb-4.0.3" },
  { country: "Japan", accepted: ["tokyo"], img: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1600&q=80&auto=format&fit=crop&ixlib=rb-4.0.3" },
  { country: "Egypt", accepted: ["cairo"], img: "https://images.unsplash.com/photo-1549893070-7a7e3f31c3df?w=1600&q=80&auto=format&fit=crop&ixlib=rb-4.0.3" },
  { country: "Greece", accepted: ["athens"], img: "https://images.unsplash.com/photo-1502920917128-1aa500764b6f?w=1600&q=80&auto=format&fit=crop&ixlib=rb-4.0.3" }
];

// state
let idx = 0;
let unlocked = 0;

// DOM
const countryNameEl = document.getElementById('countryName');
const inputEl = document.getElementById('capitalInput');
const submitBtn = document.getElementById('submitBtn');
const skipBtn = document.getElementById('skipBtn');
const feedbackEl = document.getElementById('feedback');
const monBgEl = document.getElementById('mon-bg');
const progressStatus = document.getElementById('progressStatus');
const finishBtn = document.getElementById('finishBtn');
const confettiCanvas = document.getElementById('confetti-canvas');
const usPhoto = document.getElementById('us-photo');
const questionPanel = document.getElementById('questionPanel');

let confettiCtx, confettiPieces = [];

/* ---------- initialization ---------- */
function init(){
  showQuestion();
  submitBtn.addEventListener('click', handleSubmit);
  skipBtn.addEventListener('click', handleSkip);
  inputEl.addEventListener('keydown', (e) => { if(e.key === 'Enter') handleSubmit(); });
  finishBtn.addEventListener('click', onAllUnlocked);
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
}
window.addEventListener('load', init);

/* ---------- question flow ---------- */
function showQuestion(){
  const q = questions[idx];
  // show only the country name (no bracket text)
  countryNameEl.innerText = q.country;
  inputEl.value = '';
  feedbackEl.innerText = '';
  inputEl.focus();
  progressStatus.innerText = `${unlocked} / ${questions.length} monuments unlocked`;
}

function matchesAnswer(raw, allowed){
  if(!raw) return false;
  const g = raw.trim().toLowerCase();
  for(const a of allowed){
    const aL = a.toLowerCase();
    if(g === aL) return true;
    if(g.includes(aL)) return true;
    if(aL.includes(g) && g.length > 1) return true;
  }
  return false;
}

function handleSubmit(){
  const raw = inputEl.value.trim().toLowerCase();
  if(!raw){ feedbackEl.innerText = "Type something or press Skip."; return; }
  const allowed = questions[idx].accepted.map(a => a.toLowerCase());
  if(matchesAnswer(raw, allowed)){
    revealMonument(questions[idx].img);
    feedbackEl.innerText = "Correct! Revealing the memory...";
    unlocked++;
    setTimeout(()=> {
      idx++;
      if(idx >= questions.length){
        progressStatus.innerText = `${unlocked} / ${questions.length} monuments unlocked`;
        finishBtn.classList.remove('hidden');
        launchConfetti();
        feedbackEl.innerText = "All monuments unlocked! Click Proceed to Final Surprise.";
      } else {
        progressStatus.innerText = `${unlocked} / ${questions.length} monuments unlocked`;
        showQuestion();
      }
    }, 900);
  } else {
    feedbackEl.innerText = "Not quite — try a different spelling (case doesn't matter).";
    inputEl.focus();
  }
}

function handleSkip(){
  feedbackEl.innerText = "Skipped — revealing the monument for you.";
  revealMonument(questions[idx].img);
  unlocked++;
  setTimeout(()=> {
    idx++;
    if(idx >= questions.length){
      progressStatus.innerText = `${unlocked} / ${questions.length} monuments unlocked`;
      finishBtn.classList.remove('hidden');
      launchConfetti();
      feedbackEl.innerText = "All monuments unlocked! Click Proceed to Final Surprise.";
    } else {
      progressStatus.innerText = `${unlocked} / ${questions.length} monuments unlocked`;
      showQuestion();
    }
  }, 700);
}

/* ---------- monument reveal behind transparent photo (polaroid) ---------- */
function revealMonument(url){
  // preload image to avoid flash
  const pre = new Image();
  pre.onload = () => {
    monBgEl.style.backgroundImage = `url('${url}')`;
    monBgEl.style.opacity = 0;
    monBgEl.style.transform = 'scale(1.03)';
    requestAnimationFrame(()=> {
      monBgEl.style.transition = 'opacity 900ms ease-in-out, transform 900ms ease-in-out';
      monBgEl.style.opacity = 1;
      monBgEl.style.transform = 'scale(1)';
      // gently dim the photo to make monument visible through transparent areas
      usPhoto.style.transition = 'filter 900ms ease-in-out';
      usPhoto.style.filter = 'brightness(0.85)';
      spawnTinySparkles();
    });
  };
  pre.src = url + '&t=' + Date.now();
}

/* small sparkles */
function spawnTinySparkles(){
  for(let i=0;i<8;i++){
    const s = document.createElement('div');
    s.style.position = 'absolute';
    s.style.left = (18 + Math.random()*64) + '%';
    s.style.top = (20 + Math.random()*60) + '%';
    s.style.width = s.style.height = (6 + Math.random()*8) + 'px';
    s.style.background = 'radial-gradient(circle,#fff7d6,#ffd07a00)';
    s.style.borderRadius = '50%';
    s.style.pointerEvents = 'none';
    s.style.opacity = 1;
    s.style.zIndex = 80;
    s.style.transform = 'translateY(0)';
    document.body.appendChild(s);
    const dur = 700 + Math.random()*900;
    s.animate([
      { transform: 'translateY(0) scale(1)', opacity:1 },
      { transform: `translateY(-50px) scale(1.6)`, opacity:0 }
    ], { duration: dur, easing: 'ease-out' });
    setTimeout(()=> s.remove(), dur + 40);
  }
}

/* ---------- simple confetti ---------- */
function resizeCanvas(){
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
  confettiCtx = confettiCanvas.getContext('2d');
}
function launchConfetti(){
  confettiPieces = [];
  const w = confettiCanvas.width, h = confettiCanvas.height;
  for(let i=0;i<140;i++){
    confettiPieces.push({
      x: Math.random()*w,
      y: -Math.random()*h,
      vx: (Math.random()-0.5)*6,
      vy: 2 + Math.random()*5,
      size: 6 + Math.random()*8,
      color: `hsl(${Math.random()*60+20},90%,60%)`,
      rot: Math.random()*360
    });
  }
  const id = setInterval(()=> {
    confettiCtx.clearRect(0,0,confettiCanvas.width, confettiCanvas.height);
    for(const p of confettiPieces){
      p.x += p.vx; p.y += p.vy; p.vy += 0.08;
      confettiCtx.save();
      confettiCtx.fillStyle = p.color;
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rot * Math.PI/180);
      confettiCtx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
      confettiCtx.restore();
    }
  }, 22);
  setTimeout(()=> { clearInterval(id); confettiCtx.clearRect(0,0,confettiCanvas.width, confettiCanvas.height); }, 3800);
}

/* ---------- final reveal: characters + unfurling scroll ---------- */
function onAllUnlocked(){
  // fade out question panel and polaroid caption / photo to prepare for final scene
  questionPanel.style.transition = 'opacity 600ms ease, transform 600ms ease';
  questionPanel.style.opacity = 0;
  questionPanel.style.transform = 'translateY(8px)';
  // also gently fade the polaroid background down to highlight final scene
  const polaroidInner = document.querySelector('.polaroid-inner');
  if(polaroidInner) polaroidInner.style.transition = 'opacity 700ms ease', polaroidInner.style.opacity = 0.95;

  // celebratory confetti
  launchConfetti();

  setTimeout(()=> {
    createLetterScene();
  }, 700);
}

/* ---------- create and animate final letter scene ---------- */
function createLetterScene(){
  // overlay
  const scene = document.createElement('div');
  scene.id = 'letter-scene';

  const wrap = document.createElement('div');
  wrap.id = 'letter-wrap';

  // left character (Rapunzel-like stylized silhouette)
  const left = document.createElement('div');
  left.className = 'char-illustration';
  left.id = 'char-left';
  left.innerHTML = `
    <svg width="160" height="360" viewBox="0 0 160 360" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g fill="none" stroke="#fff" stroke-opacity="0.98" stroke-width="1.6">
        <circle cx="80" cy="60" r="28" fill="#fff" fill-opacity="0.06"/>
        <path d="M50 110 C70 150 110 150 130 110" stroke-linecap="round"/>
        <rect x="40" y="150" width="80" height="160" rx="20" fill="#fff" fill-opacity="0.04"/>
      </g>
    </svg>
  `;

  // right character (Eugene-like)
  const right = document.createElement('div');
  right.className = 'char-illustration';
  right.id = 'char-right';
  right.innerHTML = `
    <svg width="160" height="360" viewBox="0 0 160 360" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g fill="none" stroke="#fff" stroke-opacity="0.98" stroke-width="1.6">
        <circle cx="80" cy="60" r="26" fill="#fff" fill-opacity="0.06"/>
        <path d="M42 120 C66 150 102 150 118 120" stroke-linecap="round"/>
        <rect x="36" y="150" width="88" height="160" rx="20" fill="#fff" fill-opacity="0.04"/>
      </g>
    </svg>
  `;

  // letter scroll
  const scroll = document.createElement('div');
  scroll.id = 'letter-scroll';
  scroll.innerHTML = `
    <div id="letter-inner" role="document" aria-label="Love letter">
      <h2 style="margin-bottom:10px; font-size:26px;">Happy birthday my love!</h2>
      <p>
        We are only a couple miles apart right now, but i do hope you feel the warmth I am telepathically sending your way. You’ve completely woven in to my life and I hope you also make some loud weird noises while you’re at it. In reality, you are the warm glow inside me. The world feels more magical, genuinely, you often show me stars and make me smile, just by the thought of you. I feel very safe, heard, understood, connected, and snuggled. I miss you everyday.
      </p>
      <p>
        Thank you for making the ordinary feel extraordinary and the boring always more entertaining. Can’t wait to go on a trip with you, but also, can’t wait to cuddle with you again! You are home, bu. I hope you have the best day today. Hugs and kisses eruption and torpedoes on you!!!!! Love attack!!!! Kiss attack!!!
      </p>
      <p style="margin-top:12px; font-weight:700;">— Yours forever</p>
    </div>
    <div class="close-hint">Click anywhere to close</div>
  `;

  wrap.appendChild(left);
  wrap.appendChild(right);
  wrap.appendChild(scroll);
  scene.appendChild(wrap);
  document.body.appendChild(scene);

  // animate characters and scroll unfurl
  requestAnimationFrame(()=> {
    left.style.opacity = 1; left.style.transform = 'translateY(0)';
    right.style.opacity = 1; right.style.transform = 'translateY(0)';

    const a = scroll.animate([
      { transform: 'scaleX(0.02) scaleY(0.98)', opacity:1 },
      { transform: 'scaleX(1.04) scaleY(1)', offset:0.8 },
      { transform: 'scaleX(1) scaleY(1)', opacity:1 }
    ], { duration: 900, easing: 'cubic-bezier(.2,.9,.2,1)', fill:'forwards' });

    setTimeout(()=> {
      const inner = document.getElementById('letter-inner');
      inner.style.opacity = 1;
      inner.style.transform = 'translateY(0)';
    }, 360);
  });

  // clicking anywhere closes the final scene and restores page if needed
  function closeScene(){
    scene.remove();
    // restore original UI if desired (we fade in the question panel)
    questionPanel.style.opacity = 1;
    questionPanel.style.transform = 'translateY(0)';
    const polaroidInner = document.querySelector('.polaroid-inner');
    if(polaroidInner) polaroidInner.style.opacity = 1;
  }
  scene.addEventListener('click', (e)=> { closeScene(); });
  document.addEventListener('keydown', function esc(e){ if(e.key === 'Escape'){ closeScene(); document.removeEventListener('keydown', esc); }});
}
/* ===== script.js — simple logic for nav, generator, vault, memories, confetti ===== */

/* ========== CONFIG ========== */
const SECRET_CODE = 'jiger123'; // <-- change to your inside-joke code

/* ========== NAVIGATION ========== */
document.querySelectorAll('.nav-btn, .ghost').forEach(btn=>{
  btn.addEventListener('click', ()=> showSection(btn.dataset.target));
});
function showSection(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({top:0,behavior:'smooth'});
}

/* Start on home */
showSection('home');

/* ========== GENERATOR ========== */
const genBtn = document.getElementById('genBtn');
const nameInput = document.getElementById('nameInput');
const genResult = document.getElementById('genResult');

const templates = {
  epic: [`⚡ NAME — My brother, my shield.`, `👑 NAME = Always on my side.`, `NAME, built from chaos and loyalty.`],
  funny: [`NAME, you still owe me 100 samosas.`, `NAME — KUKI 😂`, `If life was TikTok, I'd duet with NAME.`],
  deep: [`NAME, in silence I found a brother.`, `NAME — the calm inside my storm.`, `When I fall, Sarmad catches me.`]
};

genBtn.addEventListener('click', ()=>{
  const name = nameInput.value.trim();
  const vibe = document.getElementById('vibe').value;
  if(!name){ flashResult('Type a name first 😅', '#ffdd57'); return; }
  const pool = templates[vibe] || templates.epic;
  const pick = pool[Math.floor(Math.random()*pool.length)].replace(/NAME/g, name);
  typeWriter(pick, genResult, ()=> confettiMini());
});

function flashResult(text,color){
  genResult.textContent = text;
  genResult.style.color = color || '#fff';
  setTimeout(()=>{ genResult.style.color = ''; }, 1400);
}

/* simple typewriter */
function typeWriter(text, el, cb){
  el.textContent = '';
  let i=0;
  const t = setInterval(()=> {
    i++;
    el.textContent = text.slice(0,i);
    if(i>=text.length){ clearInterval(t); if(cb) cb(); }
  }, 28);
}

/* ========== VAULT ========== */
const unlockBtn = document.getElementById('unlockBtn');
const vaultInput = document.getElementById('vaultInput');
const vaultMsg = document.getElementById('vaultMsg');
const vaultContent = document.getElementById('vaultContent');

unlockBtn.addEventListener('click', ()=>{
  const code = (vaultInput.value||'').trim();
  if(!code){ vaultMsg.textContent = 'Type the code first 🤨'; vaultMsg.style.color = '#ffcc00'; return; }
  if(code.toLowerCase() === SECRET_CODE.toLowerCase()){
    vaultMsg.textContent = 'Unlocked! 🎉';
    vaultMsg.style.color = '#00fff0';
    vaultContent.style.display = 'block';
    confettiBig();
  } else {
    vaultMsg.textContent = 'Wrong code — try again 😉';
    vaultMsg.style.color = '#ff55aa';
    shake(vaultMsg);
  }
});

/* ========== MEMORIES (timeline) ========== */
const addMem = document.getElementById('addMem');
const memInput = document.getElementById('memInput');
const memList = document.getElementById('memList');

addMem && addMem.addEventListener('click', ()=>{
  const txt = (memInput.value||'').trim();
  if(!txt) return;
  const div = document.createElement('div');
  div.className = 'mem-item';
  div.textContent = txt;
  memList.prepend(div);
  memInput.value = '';
});

/* ========== NICE EFFECTS: confetti, shake ========== */
function confettiMini(){
  const colors = ['#00fff0','#ff00d0','#7a00ff','#fff000','#00ff8a'];
  for(let i=0;i<20;i++){
    const e = document.createElement('div');
    e.style.position='fixed';
    e.style.left = (40 + Math.random()*20) + '%';
    e.style.top = '8%';
    e.style.width = '6px';
    e.style.height = '10px';
    e.style.background = colors[Math.floor(Math.random()*colors.length)];
    e.style.borderRadius = '2px';
    e.style.zIndex = 9999;
    document.body.appendChild(e);
    const dx = (Math.random()-0.5)*300;
    const dy = 200 + Math.random()*300;
    e.animate([
      { transform: 'translate(0,0) rotate(0deg)', opacity:1 },
      { transform: `translate(${dx}px, ${dy}px) rotate(${Math.random()*720}deg)`, opacity:0 }
    ], { duration: 900 + Math.random()*600, easing:'cubic-bezier(.2,.6,.2,1)' });
    setTimeout(()=> e.remove(), 2000);
  }
}
function confettiBig(){
  for(let i=0;i<60;i++) confettiMini();
}
function shake(el){
  el.animate([{ transform:'translateX(-8px)' },{ transform:'translateX(8px)' },{ transform:'translateX(-6px)' },{ transform:'translateX(6px)' },{ transform:'translateX(0)' }],{ duration:420 });
}

/* keyboard shortcut: press G for generator focus */
window.addEventListener('keydown', (ev)=>{
  if(ev.key.toLowerCase()==='g'){ nameInput.focus(); }
});

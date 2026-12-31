// =========================================================
// PERSONALIZE THIS WEBSITE
// =========================================================
const CONFIG = {\n  // Bangladesh time (UTC+6): unlock at midnight on 1 January 2026.\n  unlockAt: "2026-01-01T00:00:00+06:00",
  name: "Your special person", // Change the name shown on the final page.
  letter: `As another year begins, I hope life gives you more reasons to smile, more courage to chase your dreams, and more beautiful moments than you can count.

May the difficult days make you stronger, the little things make you happy, and the people around you remind you how special you are.

Whatever this year brings, I hope it brings you closer to everything your heart wishes for. Keep shining. The world is better with your light in it. ♡`
};


// Keep every surprise page locked until the configured deadline.
function startCountdownGate() {
  const target = new Date(CONFIG.unlockAt).getTime();
  const gate = document.getElementById("countdown-screen");
  const ids = ["days", "hours", "minutes", "seconds"];
  let timer;
  function update() {
    const remaining = target - Date.now();
    if (remaining <= 0) {
      clearInterval(timer);
      gate.classList.remove("active");
      showScreen("welcome");
      return;
    }
    const values = [
      Math.floor(remaining / 86400000),
      Math.floor((remaining % 86400000) / 3600000),
      Math.floor((remaining % 3600000) / 60000),
      Math.floor((remaining % 60000) / 1000)
    ];
    ids.forEach((id, i) => {
      document.getElementById(id).textContent = String(values[i]).padStart(2, "0");
    });
  }
  update();
  timer = setInterval(update, 1000);
}
\n// Page navigation
const screens = [...document.querySelectorAll(".screen")];
function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}
document.getElementById("dear-name").textContent = CONFIG.name;
document.getElementById("final-name").textContent = CONFIG.name;
document.getElementById("letter-body").textContent = CONFIG.letter;

document.getElementById("begin").addEventListener("click", () => showScreen("envelope-screen"));
const envelope = document.getElementById("open-envelope");
envelope.addEventListener("click", () => {
  envelope.classList.add("open");
  document.getElementById("envelope-hint").textContent = "A LITTLE LOVE, SEALED FOR YOU";
  document.getElementById("continue-letter").classList.remove("hidden");
});
document.getElementById("continue-letter").addEventListener("click", () => showScreen("letter-screen"));
document.getElementById("to-galaxy").addEventListener("click", () => {
  showScreen("galaxy-screen");
  startGalaxy();
});
document.getElementById("reveal").addEventListener("click", () => {
  const button = document.getElementById("reveal");
  button.disabled = true;
  button.textContent = "A little magic... ✨";
  document.getElementById("galaxy-screen").classList.add("galaxy-revealing");
  setTimeout(() => {
    const photo = document.getElementById("portrait");
    photo.onload = () => {
      photo.classList.add("loaded");
      document.getElementById("portrait-fallback").classList.add("hide");
    };
    // If the browser has already loaded the image from cache:
    if (photo.complete && photo.naturalWidth > 0) {
      photo.classList.add("loaded");
      document.getElementById("portrait-fallback").classList.add("hide");
    }
    showScreen("final-screen");
  }, 1100);
});
document.getElementById("restart").addEventListener("click", () => {
  envelope.classList.remove("open");
  document.getElementById("continue-letter").classList.add("hidden");
  document.getElementById("envelope-hint").textContent = "TAP TO OPEN";
  const button = document.getElementById("reveal");
  button.disabled = false;
  button.innerHTML = 'Tap to reveal <span>♡</span>';
  showScreen("welcome");
});

// Starfield canvas
(() => {
  const canvas = document.getElementById("stars"), ctx = canvas.getContext("2d");
  let stars = [], w = 0, h = 0, dpr = 1;
  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight;
    canvas.width = w*dpr; canvas.height = h*dpr; canvas.style.width = w+"px"; canvas.style.height = h+"px";
    ctx.setTransform(dpr,0,0,dpr,0,0);
    stars = Array.from({length: Math.floor(w*h/6500)}, () => ({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.25+.25,a:Math.random()*.65+.2,s:Math.random()*.012+.003}));
  }
  function draw() {
    ctx.clearRect(0,0,w,h);
    stars.forEach(s => {s.a += s.s; const alpha=.25+Math.abs(Math.sin(s.a))*.65;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fillStyle=`rgba(255,239,255,${alpha})`;ctx.fill();});
    requestAnimationFrame(draw);
  }
  addEventListener("resize",resize); resize(); draw();
})();

// Soft rotating spiral galaxy
let galaxyStarted = false;
function startGalaxy() {
  if (galaxyStarted) return; galaxyStarted = true;
  const canvas = document.getElementById("galaxy"), ctx = canvas.getContext("2d");
  const size = 420, dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = size*dpr; canvas.height = size*dpr; ctx.scale(dpr,dpr);
  const particles = [];
  for(let i=0;i<2600;i++){
    const arm = Math.floor(Math.random()*3), radius = Math.pow(Math.random(),.62)*185;
    const angle = arm*(Math.PI*2/3) + radius*.035 + (Math.random()-.5)*.55;
    particles.push({r:radius,a:angle,sz:Math.random()*1.25+.25,alpha:Math.random()*.65+.2,phase:Math.random()*6.28});
  }
  let t=0;
  function render(){
    t+=.003;ctx.clearRect(0,0,size,size);
    const glow=ctx.createRadialGradient(210,210,0,210,210,190);
    glow.addColorStop(0,"rgba(255,207,255,.22)");glow.addColorStop(.3,"rgba(201,91,218,.10)");glow.addColorStop(1,"rgba(5,3,10,0)");
    ctx.fillStyle=glow;ctx.fillRect(0,0,size,size);
    particles.forEach(p=>{
      const a=p.a+t*(.15+p.r/900), squash=.48;
      const x=210+Math.cos(a)*p.r, y=210+Math.sin(a)*p.r*squash;
      const twinkle=.55+.45*Math.sin(t*4+p.phase);
      ctx.beginPath();ctx.arc(x,y,p.sz,0,Math.PI*2);
      ctx.fillStyle=`rgba(${p.r<55?255:220},${p.r<55?220:145},${p.r<55?255:235},${p.alpha*twinkle})`;ctx.fill();
    });
    requestAnimationFrame(render);
  }
  render();
}
\nstartCountdownGate();\n

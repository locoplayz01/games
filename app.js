function showView(viewId) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(`view-${viewId}`).classList.add('active');
    document.querySelectorAll('.nav-links span').forEach(a => a.classList.remove('active'));
    if(document.getElementById(`nav-${viewId}`)) document.getElementById(`nav-${viewId}`).classList.add('active');
    if (viewId !== 'player') document.getElementById('game-frame').src = ""; 
}

const gamesDB = { '3d': [], '2d': [] };
const imgs = [
    "https://images.unsplash.com/photo-1533713692156-f70938dc0d54?w=400", 
    "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400", 
    "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400",
    "https://images.unsplash.com/photo-1611996575749-79a3a250f948?w=400",
    "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=400"
];

const gameNames3D = ["Aim Trainer", "Simple Minecraft", "Shot a Ball", "Catch the Fish", "Make a House"];
const paths3D = ["aim", "minecraft", "shot", "fish", "house"];

const gameNames2D = ["Snake", "Breakout", "Flappy", "Pong", "Space Shooter"];
const paths2D = ["snake", "breakout", "flappy", "pong", "shooter"];

for(let i=0; i<5; i++) {
    gamesDB['3d'].push({ title: gameNames3D[i], tag: "3D Game", img: imgs[i], path: `3d_games/${paths3D[i]}.html` });
    gamesDB['2d'].push({ title: gameNames2D[i], tag: "2D Game", img: imgs[i], path: `2d_games/${paths2D[i]}.html` });
}

function loadCategory(cat) {
    const grid = document.getElementById('game-grid');
    const title = document.getElementById('category-title');
    title.innerText = cat === '3d' ? "3D Worlds" : "2D Classics";
    grid.innerHTML = "";
    
    gamesDB[cat].forEach(game => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.innerHTML = `
            <img src="${game.img}" loading="lazy">
            <div class="game-overlay">
                <div class="game-title">${game.title}</div>
                <div class="game-tag">${game.tag}</div>
            </div>
        `;
        card.onclick = () => launchGame(game.path);
        grid.appendChild(card);
    });
    showView('category');
}

function launchGame(path) {
    document.getElementById('game-frame').src = path;
    showView('player');
}

function setTheme(theme, btn) {
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

// Nebula Canvas
const canvas = document.getElementById('nebula-canvas');
const ctx = canvas.getContext('2d');
let w, h, particles = [];
function resize() { w = canvas.width = innerWidth; h = canvas.height = innerHeight; }
window.addEventListener('resize', resize); resize();
class Particle {
    constructor() { this.x=Math.random()*w; this.y=Math.random()*h; this.vx=(Math.random()-0.5)*0.5; this.vy=(Math.random()-0.5)*0.5; this.size=Math.random()*80+20; this.alpha=Math.random()*0.2+0.05; }
    update() { this.x+=this.vx; this.y+=this.vy; if(this.x<-this.size)this.x=w+this.size; if(this.x>w+this.size)this.x=-this.size; if(this.y<-this.size)this.y=h+this.size; if(this.y>h+this.size)this.y=-this.size; }
    draw() { const rgb = getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb').trim(); const grad=ctx.createRadialGradient(this.x,this.y,0,this.x,this.y,this.size); grad.addColorStop(0,`rgba(${rgb}, ${this.alpha})`); grad.addColorStop(1,'transparent'); ctx.fillStyle=grad; ctx.beginPath(); ctx.arc(this.x,this.y,this.size,0,Math.PI*2); ctx.fill(); }
}
for(let i=0; i<30; i++) particles.push(new Particle());
function animate() { ctx.clearRect(0,0,w,h); particles.forEach(p=>{p.update();p.draw();}); requestAnimationFrame(animate); }
animate();

// Audio Player
const audio = document.getElementById('bg-audio');
const player = document.getElementById('music-player');
const playBtns = [document.getElementById('play-btn'), document.getElementById('play-btn-exp')];
const minimizeBtn = document.getElementById('minimize-btn');
let isPlaying = false, playerTimeout;

const playIcon = `<svg class="icon" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`;
const pauseIcon = `<svg class="icon" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>`;

function togglePlay() {
    if (isPlaying) { audio.pause(); playBtns.forEach(b => b.innerHTML = playIcon); } 
    else { audio.play().catch(e => console.log("Audio blocked")); playBtns.forEach(b => b.innerHTML = pauseIcon); }
    isPlaying = !isPlaying;
}
playBtns.forEach(btn => btn.addEventListener('click', (e) => { e.stopPropagation(); togglePlay(); }));

player.addEventListener('mouseenter', () => { clearTimeout(playerTimeout); player.classList.add('expanded'); });
player.addEventListener('mouseleave', () => { playerTimeout = setTimeout(() => player.classList.remove('expanded'), 20000); });
player.addEventListener('click', () => { if(!player.classList.contains('expanded')) { player.classList.add('expanded'); playerTimeout = setTimeout(() => player.classList.remove('expanded'), 20000); } });
minimizeBtn.addEventListener('click', (e) => { e.stopPropagation(); player.classList.remove('expanded'); clearTimeout(playerTimeout); });

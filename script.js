const calendar = document.querySelector('#calendar');
const modal = document.querySelector('#modal');
const video = document.querySelector('#video');
const notice = document.querySelector('#notice');
const pad = n => String(n).padStart(2, '0');
// Date de Paris, indépendamment du fuseau horaire du visiteur.
function dateParis() { return new Intl.DateTimeFormat('fr-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).filter(p => p.type !== 'literal').reduce((a, p) => (a[p.type] = p.value, a), {}); }
function todayKey() { const d = dateParis(); return `${d.year}-${d.month}-${d.day}`; }
function render() { 
    const now = todayKey(); calendar.replaceChildren(); 
    JOURS.forEach((jour, i) => {
        const n = i + 1, key = `${ANNEE}-12-${pad(n)}`, b = document.createElement('button');
         b.className = 'door' + (key === now ? ' today' : key < now ? ' past' : ''); 
         b.disabled = key > now; b.setAttribute('aria-label', `${n} décembre${b.disabled ? ' — fermé' : ''}`);
          const label = document.createElement('span'); label.textContent = n + (b.disabled ? '\n🔒' : ''); 
          b.append(label); if (!b.disabled) {
             const img = new Image(); img.onload = () => {
             b.style.backgroundImage = `url("images/${pad(n)}.png")`; };
              img.src = `images/${pad(n)}.png`; b.addEventListener('click', () => openDay(n)); } 
              calendar.append(b); }); }
function openDay(n) {
     if (`${ANNEE}-12-${pad(n)}` > todayKey()) return; 
     const jour = JOURS[n - 1]; document.querySelector('#day-title').textContent = `${n} décembre`; 
     document.querySelector('#topic').textContent = jour.titre; 
     document.querySelector('#description').textContent = jour.description; 
     const list = document.querySelector('#sources'); list.replaceChildren(); 
     for (const source of jour.sources) { 
        const li = document.createElement('li'), a = document.createElement('a'); a.textContent = source.titre; a.href = source.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; li.append(a); list.append(li); 
    } 
    notice.textContent = ''; video.hidden = false; 
    video.src = `videos/calendrierj${pad(n)}.mp4`; modal.showModal(); video.play().catch(() => { }); 
}

video.addEventListener('error', () => { if (modal.open) { video.hidden = true; notice.textContent = 'La vidéo n’est pas encore disponible.'; } });
document.querySelector('#close').addEventListener('click', () => modal.close()); modal.addEventListener('click', e => { if (e.target === modal) { const r = modal.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close(); } });
 modal.addEventListener('close', () => { video.pause(); video.removeAttribute('src'); video.load(); }); render(); let last = todayKey(); setInterval(() => { if (todayKey() !== last) { last = todayKey(); render(); } }, 30000);

// Neige décorative, sans interception des clics.
const snow = document.createElement('div');
snow.className = 'snow'; snow.setAttribute('aria-hidden', 'true');
for (let i = 0; i < 36; i++) { const f = document.createElement('i'); f.style.setProperty('--x', `${Math.random() * 100}%`); f.style.setProperty('--size', `${2 + Math.random() * 5}px`); const duration = 9 + Math.random() * 14; f.style.setProperty('--duration', `${duration}s`); f.style.setProperty('--delay', `${-Math.random() * duration}s`); f.style.setProperty('--drift', `${(Math.random() - .5) * 100}px`); snow.append(f); } document.body.append(snow);
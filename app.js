// Comparateur avant / après
const compare = document.getElementById('compare');
const range = document.getElementById('compareRange');
const setCut = v => compare.style.setProperty('--cut', v + '%');
range.addEventListener('input', () => setCut(range.value));
// on peut aussi glisser directement sur l'image
const frame = compare.querySelector('.compare-frame');
let dragging = false;
const fromPointer = e => {
  const r = frame.getBoundingClientRect();
  const v = Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100));
  range.value = v; setCut(v);
};
frame.addEventListener('pointerdown', e => { dragging = true; frame.setPointerCapture(e.pointerId); fromPointer(e); });
frame.addEventListener('pointermove', e => { if (dragging) fromPointer(e); });
frame.addEventListener('pointerup', () => { dragging = false; });
setCut(50);

// Boutons « Copier » sur les messages
document.querySelectorAll('.prompt .copy').forEach(btn => {
  btn.addEventListener('click', async () => {
    const text = btn.parentElement.querySelector('p').innerText.trim();
    try { await navigator.clipboard.writeText(text); } catch (e) {
      const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
    }
    btn.textContent = 'Copié'; btn.classList.add('done');
    setTimeout(() => { btn.textContent = 'Copier'; btn.classList.remove('done'); }, 1600);
  });
});

// Étape en cours dans le sommaire
const links = [...document.querySelectorAll('.step-index a')];
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    links.forEach(a => a.classList.toggle('here', a.getAttribute('href') === '#' + en.target.id));
  });
}, { rootMargin: '-35% 0px -60% 0px' });
document.querySelectorAll('.step').forEach(s => io.observe(s));

// Cliquer une capture pour l'agrandir
document.querySelectorAll('.shot img').forEach(img => {
  img.addEventListener('click', () => {
    const z = document.createElement('div');
    z.className = 'zoom';
    z.innerHTML = `<img src="${img.src}" alt="${img.alt}">`;
    z.addEventListener('click', () => z.remove());
    document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { z.remove(); document.removeEventListener('keydown', esc); } });
    document.body.appendChild(z);
  });
});

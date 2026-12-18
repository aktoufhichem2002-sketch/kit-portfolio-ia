// Boutons « Copier » des prompts
document.querySelectorAll('.prompt .copy').forEach(btn => {
  btn.addEventListener('click', async () => {
    const text = btn.closest('.prompt').querySelector('pre').innerText.trim();
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
    }
    btn.textContent = 'Copié';
    btn.classList.add('done');
    setTimeout(() => { btn.textContent = 'Copier'; btn.classList.remove('done'); }, 1600);
  });
});

// Étape en cours dans le sommaire
const links = [...document.querySelectorAll('.toc a')];
if (links.length && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      links.forEach(a => a.classList.toggle('here', a.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-30% 0px -65% 0px' });
  document.querySelectorAll('article.step').forEach(s => io.observe(s));
}

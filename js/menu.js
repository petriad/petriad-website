{
  const btn = document.querySelector('.menu');
  const links = document.getElementById('links');
  if (btn && links) {
    const set = open => { links.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); };
    btn.addEventListener('click', () => set(!links.classList.contains('open')));
    links.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
    matchMedia('(min-width:981px)').addEventListener('change', () => set(false));
  }
}

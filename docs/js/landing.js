// Show the top bar once the first screen is mostly scrolled past
const bar = document.querySelector('.topbar');
const landing = document.querySelector('.landing');
const toggleBar = () => bar.classList.toggle('show', window.scrollY > landing.offsetHeight * 0.7);
window.addEventListener('scroll', toggleBar, { passive: true });
toggleBar();

// Fade sections in as they enter the screen
const reveal = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('visible'); reveal.unobserve(e.target); }
}));
document.querySelectorAll('main section').forEach(s => { s.classList.add('reveal'); reveal.observe(s); });

// Copy button for the BibTeX block
const bib = document.querySelector('#bibtex');
if (bib) {
  const button = document.createElement('button');
  button.className = 'copy';
  button.textContent = 'Copy';
  button.onclick = () => navigator.clipboard.writeText(bib.querySelector('code').textContent)
    .then(() => button.textContent = 'Copied ✓')
    .catch(() => button.textContent = 'Select and copy');
  bib.append(button);
}

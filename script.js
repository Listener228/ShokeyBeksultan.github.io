/** Client-side navigation for the academic portfolio. */
'use strict';

const pages = [...document.querySelectorAll('.page')];
const navLinks = [...document.querySelectorAll('nav a')];
const mainPages = new Set(['home', 'cv', 'experience', 'skills', 'portfolio']);

function route() {
  const requested = location.hash.slice(1) || 'home';
  const page = pages.find(item => item.id === requested)
    || document.getElementById('home');

  // Show the selected section and mark its navigation link as active.
  for (const item of pages) item.hidden = item !== page;
  for (const link of navLinks) {
    const isActive = link.hash === '#' + page.id
      || (link.hash === '#portfolio' && !mainPages.has(page.id));
    if (isActive) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }

  document.title = page.querySelector('h1').textContent + ' | Shokey Bexultan';
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();

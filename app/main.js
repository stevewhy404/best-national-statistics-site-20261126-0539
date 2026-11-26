// Entry point: builds the navigation, renders the current hash route,
// and keeps charts redrawn when a control changes or the window resizes.
import { renderRoute, bindControls, navHtml } from './views.js';

const nav = document.getElementById('site-nav');
const toggle = document.getElementById('nav-toggle');

nav.innerHTML = navHtml('/');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.focus();
  }
});

let redrawCurrentCharts = renderRoute();

function rerender() {
  redrawCurrentCharts = renderRoute();
}

bindControls(rerender);

window.addEventListener('hashchange', rerender);

let resizeTimer = null;
window.addEventListener('resize', () => {
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(() => {
    if (typeof redrawCurrentCharts === 'function') redrawCurrentCharts();
  }, 150);
});

import { renderHome } from './pages/home.js';
import { renderSales } from './pages/sales.js';
import { renderUdhaar } from './pages/udhaar.js';
import { renderExpenses } from './pages/expenses.js';
import { renderInventory } from './pages/inventory.js';

const routes = {
  '#home': renderHome,
  '#sales': renderSales,
  '#udhaar': renderUdhaar,
  '#expenses': renderExpenses,
  '#inventory': renderInventory
};

export function initRouter() {
  window.addEventListener('hashchange', handleRoute);
  handleRoute();
}

function handleRoute() {
  const hash = window.location.hash || '#home';
  const renderFn = routes[hash] || renderHome;
  
  // Update bottom nav active state
  document.querySelectorAll('.bnav-item').forEach(item => {
    item.classList.toggle('active', item.getAttribute('href') === hash);
  });

  const homeView = document.getElementById('v-home');
  const pageView = document.getElementById('v-page');

  if (hash === '#home') {
    homeView.classList.add('active');
    pageView.classList.remove('active');
    renderHome(homeView);
  } else {
    homeView.classList.remove('active');
    pageView.classList.add('active');
    renderFn(pageView);
  }
}

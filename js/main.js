import { cargarProductos } from './productos.js';

// Landing → mostrar solo 6
if (document.getElementById('productos-landing')) {
  cargarProductos('productos-landing', 6);
}

// Catálogo → mostrar todos
if (document.getElementById('productos-catalogo')) {
  cargarProductos('productos-catalogo');
}


import { initGSAP } from './config/gsapConfig.js';

import { heroAnimation } from './animations/hero.js';
import { fadeAnimations } from './animations/fade.js';
import { productAnimations } from './animations/products.js';

import { initNavbar } from './components/navbar.js';
import { initBackToTop } from './components/backToTop.js';
import { initCounters } from './components/counter.js';

document.addEventListener('DOMContentLoaded', () => {
  initGSAP();

  heroAnimation();
  fadeAnimations();
  productAnimations();

  initNavbar();
  initBackToTop();
  initCounters();
});
export async function cargarProductos(containerId, limite = null) {
  const res = await fetch('data/productos.json');
  const productos = await res.json();

  const container = document.getElementById(containerId);
  container.innerHTML = '';

  let productosAMostrar = productos;

  if (limite) {
    productosAMostrar = productos.slice(0, limite);
  }

  productosAMostrar.forEach(p => {
    let badgeHTML = '';

    if (p.badge === 'top') {
      badgeHTML = `<span class="product-badge badge-hot">🔥 TOP</span>`;
    }
    if (p.badge === 'new') {
      badgeHTML = `<span class="product-badge badge-new">✨ NUEVO</span>`;
    }
    if (p.badge === 'offer') {
      badgeHTML = `<span class="product-badge badge-offer">% OFERTA</span>`;
    }

    let precioOldHTML = p.precio_old
      ? `<span class="product-price-old">$${p.precio_old}</span>`
      : '';

    const card = `
      <div class="col-sm-6 col-lg-4 col-xl-3 fade-up">
        <div class="product-card">
          ${badgeHTML}
          <div class="product-img-wrap">
            <img src="${p.imagen}" alt="${p.nombre}" loading="lazy">
          </div>
          <div class="product-body">
            <div class="product-category">${p.categoria}</div>
            <div class="product-name">${p.nombre}</div>
            <div class="product-desc">${p.descripcion}</div>
            <div class="d-flex align-items-center flex-wrap">
              <span class="product-price">$${p.precio}</span>
              ${precioOldHTML}
            </div>
            <button class="btn-add">Consultar precio</button>
          </div>
        </div>
      </div>
    `;

    container.innerHTML += card;
  });
}
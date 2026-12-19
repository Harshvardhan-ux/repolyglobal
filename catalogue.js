/* RePoly Global catalogue loader. The CSV is the source of truth on hosted sites. */
(function () {
  const fallback = Array.isArray(window.REPOLY_CATALOGUE_FALLBACK) ? window.REPOLY_CATALOGUE_FALLBACK : [];
  const categoryLabels = {
    plastics: 'PLASTICS & POLYMERS',
    films: 'FILMS & ROLLS',
    paper: 'PAPER & FIBRE',
    ppe: 'SPECIALTY / OTHER'
  };
  const fallbackByCategory = {
    plastics: 'assets/hdpe-regrind.jpg',
    films: 'assets/ldpe-film-bales.jpg',
    paper: 'assets/occ-12-cardboard-bales.jpg',
    ppe: 'assets/material-pellets.jpg'
  };

  function parseCsv(text) {
    const rows = [];
    let row = [], field = '', quoted = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i], next = text[i + 1];
      if (ch === '"') {
        if (quoted && next === '"') { field += '"'; i++; }
        else quoted = !quoted;
      } else if (ch === ',' && !quoted) {
        row.push(field); field = '';
      } else if ((ch === '\n' || ch === '\r') && !quoted) {
        if (ch === '\r' && next === '\n') i++;
        row.push(field); field = '';
        if (row.some(v => v.trim() !== '')) rows.push(row);
        row = [];
      } else field += ch;
    }
    row.push(field);
    if (row.some(v => v.trim() !== '')) rows.push(row);
    if (!rows.length) return [];
    const headers = rows.shift().map(h => h.replace(/^\uFEFF/, '').trim());
    return rows.map(values => Object.fromEntries(headers.map((h, i) => [h, values[i] || ''])))
      .filter(p => p.product_name && p.slug);
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  }

  async function getProducts() {
    try {
      const response = await fetch('product_material_descriptions.csv', { cache: 'no-cache' });
      if (!response.ok) throw new Error('CSV request failed: ' + response.status);
      const parsed = parseCsv(await response.text());
      if (parsed.length === 55 && parsed.every(p => p.image_direct_url)) return parsed;
    } catch (error) {
      // file:// previews commonly block fetch; the companion JS file is generated from the same CSV.
      console.info('Using the bundled catalogue fallback. On a hosted site the CSV will load directly.', error);
    }
    return fallback;
  }

  function setupImageFallback(scope) {
    scope.querySelectorAll('img[data-fallback]').forEach(img => {
      img.addEventListener('error', function () {
        if (this.dataset.fallback && this.src !== new URL(this.dataset.fallback, location.href).href) {
          this.src = this.dataset.fallback;
          this.closest('.product-card, .product-detail-image')?.classList.add('image-fallback-active');
        }
      }, { once: true });
    });
  }

  function render(products) {
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    const search = document.getElementById('productSearch');
    const count = document.getElementById('catalogCount');
    const empty = document.getElementById('noResults');
    let activeCategory = 'all';

    function draw() {
      const term = (search?.value || new URLSearchParams(location.search).get('search') || '').trim().toLowerCase();
      const matches = products.filter(p => (activeCategory === 'all' || p.category === activeCategory) &&
        `${p.product_name} ${p.material_description || ''}`.toLowerCase().includes(term));
      grid.innerHTML = matches.map((p, i) => {
        const image = p.image_direct_url || fallbackByCategory[p.category] || fallbackByCategory.plastics;
        const imageFallback = fallbackByCategory[p.category] || fallbackByCategory.plastics;
        const label = categoryLabels[p.category] || 'MATERIALS';
        return `<article class="product-card">
          <a class="product-photo" href="${escapeHtml(p.slug)}.html" aria-label="View ${escapeHtml(p.product_name)} details">
            <img src="${escapeHtml(image)}" data-fallback="${escapeHtml(imageFallback)}" alt="${escapeHtml(p.image_alt || ('Representative image for ' + p.product_name))}" loading="lazy" decoding="async">
            <span class="product-tag">${escapeHtml(label)}</span>
            <span class="photo-note">Representative visual</span>
          </a>
          <div class="product-info">
            <div class="product-meta">${String(p.catalogue_number || i + 1).padStart(2, '0')} / ${escapeHtml(p.category || 'material').toUpperCase()}</div>
            <h3><a href="${escapeHtml(p.slug)}.html">${escapeHtml(p.product_name)}</a></h3>
            <p>${escapeHtml((p.material_description || 'View this material type and send a product-specific enquiry.').slice(0, 132))}${(p.material_description || '').length > 132 ? '…' : ''}</p>
            <a href="${escapeHtml(p.slug)}.html" class="product-link">View material details <span>↗</span></a>
          </div>
        </article>`;
      }).join('');
      if (count) count.textContent = `${matches.length} of ${products.length} materials`;
      if (empty) empty.hidden = matches.length !== 0;
      setupImageFallback(grid);
    }

    document.querySelectorAll('.filter-button').forEach(button => {
      button.addEventListener('click', () => {
        document.querySelectorAll('.filter-button').forEach(item => {
          item.classList.remove('active'); item.setAttribute('aria-pressed', 'false');
        });
        button.classList.add('active'); button.setAttribute('aria-pressed', 'true');
        activeCategory = button.dataset.filter || 'all'; draw();
      });
    });
    search?.addEventListener('input', draw);
    const category = new URLSearchParams(location.search).get('category');
    if (category && ['plastics', 'films', 'paper', 'ppe'].includes(category)) {
      activeCategory = category;
      const filter = document.querySelector(`[data-filter="${category}"]`);
      if (filter) {
        document.querySelectorAll('.filter-button').forEach(item => {
          item.classList.toggle('active', item === filter);
          item.setAttribute('aria-pressed', String(item === filter));
        });
      }
    }
    draw();
  }

  getProducts().then(render).catch(error => {
    console.error('Could not render RePoly Global product catalogue.', error);
    render(fallback);
  });
})();

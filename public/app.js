(function () {
  const DATA = window.ERAH_DATA;
  const app = document.getElementById('app');
  let cart = JSON.parse(localStorage.getItem('erah_site_cart') || '[]');
  const saveCart = () => localStorage.setItem('erah_site_cart', JSON.stringify(cart));
  const money = n => 'Rs. ' + Number(n).toLocaleString('en-PK');

  const ICONS = {
    flame: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2c.5 3.5 4.5 5.5 4.5 10.2a4.5 4.5 0 1 1-9 0c0-2.4 1.4-4.2 2.4-5.4.1 1.5.9 2.6 2.1 2.7C11.4 7 11.4 4.5 12 2z"/></svg>`,
    leaf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
    wick: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 20v-8"/><path d="M8 20h8"/><path d="M10 12c0-2 2-3 2-5 0 2 2 3 2 5"/><path d="M12 7V4"/></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3z"/></svg>`,
    heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M19.5 12.6L12 20l-7.5-7.4a5 5 0 0 1 7.1-7.1l.4.4.4-.4a5 5 0 0 1 7.1 7.1z"/></svg>`,
    gift: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 1 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 1 1 0 5"/></svg>`
  };

  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function renderHome() {
    const w = DATA.brand.workshop;
    return `
      <section class="hero-banner">
        <div class="hero-bg-wrap">
          <picture>
            <source srcset="images/hero-banner.webp" type="image/webp" />
            <img src="images/hero-banner.jpg" alt="Erah Candle handcrafted collection banner" class="hero-img" />
          </picture>
          <div class="hero-fade"></div>
        </div>
        <div class="container hero-inner">
          <div class="hero-text hero-text-card">
            <span class="hero-eyebrow">ERAH CANDLE</span>
            <h1>Where Warmth<br/>and Light Meet</h1>
            <p>Handpoured candles, thoughtfully crafted to bring calm, comfort and a touch of beauty to your space.</p>
            <a href="#/product/tulip-candle-bouquet" class="cta-btn">SHOP NOW &nbsp;&rarr;</a>
          </div>
        </div>
      </section>

      <section class="features-bar">
        <div class="container features-grid">
          <div class="feat">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>
            <span>Premium Fragrances</span>
          </div>
          <div class="feat">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M19.5 12.6L12 20l-7.5-7.4a5 5 0 0 1 7.1-7.1l.4.4.4-.4a5 5 0 0 1 7.1 7.1z"/></svg>
            <span>Handmade with Care</span>
          </div>
          <div class="feat">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 1 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 1 1 0 5"/></svg>
            <span>Perfect for Gifting</span>
          </div>
          <div class="feat">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="4" width="18" height="17" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="M9 15l2 2 4-4"/></svg>
            <span>Candle Workshops</span>
          </div>
        </div>
      </section>

      <section class="cat-section">
        <div class="container">
          <div class="ruled-heading"><h2>Shop by Category</h2></div>
          <div class="cat-grid-5">
            <a href="#/shop" class="cat-item">
              <div class="cat-thumb"><img src="images/ig_21.jpg" alt="Vessel Candles" /></div>
              <h3>Vessel Candles</h3>
            </a>
            <a href="#/shop" class="cat-item">
              <div class="cat-thumb"><img src="images/ig_35.jpg" alt="Decor Candles" /></div>
              <h3>Decor Candles</h3>
            </a>
            <a href="#/terracotta" class="cat-item">
              <div class="cat-thumb"><img src="images/ig_28.jpg" alt="Terracotta Candles" /></div>
              <h3>Terracotta Candles</h3>
            </a>
            <a href="#/product/tulip-candle-bouquet" class="cat-item">
              <div class="cat-thumb"><img src="images/tulip-1.jpg" alt="Candle Bouquets" /></div>
              <h3>Candle Bouquets</h3>
            </a>
            <a href="#/shop" class="cat-item">
              <div class="cat-thumb"><img src="images/ig_29.jpg" alt="Gift Sets" /></div>
              <h3>Gift Sets</h3>
            </a>
          </div>
        </div>
      </section>

      <section class="story-band">
        <div class="container story-grid">
          <div class="story-photo"><img src="images/ig_28.jpg" alt="Hand-painted Terracotta Series Candles" /></div>
          <div class="story-copy">
            <span class="hero-eyebrow">ARTISAN SERIES</span>
            <h2>Terracotta Candles</h2>
            <p>Hand-painted clay vessels created for lovers of art and warmth. Each terracotta cup features one-of-a-kind botanical brushwork and lives on as a keepsake planter long after the candle burns down.</p>
            <a href="#/terracotta" class="text-link">EXPLORE TERRACOTTA &nbsp;&rarr;</a>
          </div>
        </div>
      </section>

      <section class="story-band" style="background:#FCF8F3;">
        <div class="container story-grid" style="grid-template-columns:1.05fr 0.95fr;">
          <div class="story-copy">
            <h2>Our Story</h2>
            <p>Erah is a candle brand that celebrates the simple joys of life — the comfort of a warm space, the beauty of handmade things, and the calm that a soft light brings.</p>
            <a href="#/story" class="text-link">LEARN MORE &nbsp;&rarr;</a>
          </div>
          <div class="story-photo"><img src="images/ig_51.jpg" alt="Lit floating daisy candle" /></div>
        </div>
      </section>

      <section class="reviews-band">
        <div class="container">
          <div class="ruled-heading"><h2>Customer Reviews</h2></div>
          <div class="reviews-grid">
            ${DATA.reviews.map(r => `
              <article class="rev-card">
                <div class="rev-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                <p>&ldquo;${r.text}&rdquo;</p>
                <strong>${r.name}</strong>
                <span>${r.tag}</span>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="story-band" style="border-top:1px solid #E9DDD0;">
        <div class="container story-grid" style="grid-template-columns:1.05fr 0.95fr;">
          <div class="story-copy">
            <span class="hero-eyebrow">KARACHI WORKSHOP</span>
            <h2>${w.title}</h2>
            <p>${w.date} &middot; ${w.time}<br/>${w.venue}<br/>Rs. ${w.singlePrice.toLocaleString('en-PK')} Solo &middot; Rs. ${w.duoPrice.toLocaleString('en-PK')} Duo (includes drink + brownie)</p>
            <a href="https://wa.me/${DATA.brand.whatsapp}?text=Hi%20Erah%20Candle!%20I%20want%20to%20book%20a%20seat%20for%20the%207%20Feb%202027%20Tulip%20Workshop." target="_blank" rel="noopener" class="cta-btn">BOOK ON WHATSAPP &rarr;</a>
          </div>
          <div class="story-photo"><img src="${w.image}" alt="${w.title} Workshop" /></div>
        </div>
      </section>

      <section class="socials-band">
        <div class="container">
          <div class="ruled-heading" style="margin-bottom:14px;"><h2>Follow Our Journey</h2></div>
          <p class="socials-sub">Behind-the-scenes pours, seasonal drops &amp; workshop moments across our channels.</p>
          <div class="social-pills">
            <a href="${DATA.brand.instagram}" target="_blank" rel="noopener" class="social-pill">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
              <span>Instagram</span>
            </a>
            <a href="${DATA.brand.facebook}" target="_blank" rel="noopener" class="social-pill">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              <span>Facebook</span>
            </a>
            <a href="${DATA.brand.tiktok}" target="_blank" rel="noopener" class="social-pill">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
              <span>TikTok</span>
            </a>
          </div>
        </div>
      </section>

      <section class="newsletter-band">
        <div class="container">
          <h2>Stay in the Loop</h2>
          <p>Be the first to know about new launches, workshops and special offers.</p>
          <form class="nl-form" id="nlForm">
            <input type="email" required placeholder="Enter your email" aria-label="Email address" />
            <button type="submit">SUBSCRIBE</button>
          </form>
        </div>
      </section>
    `;
  }

  function renderShop() {
    const p = DATA.products[0];
    return `
      <section class="page-head">
        <div class="container">
          <span class="hero-eyebrow">Erah Candle Collection</span>
          <h1>Shop Candles</h1>
          <p>Currently featuring our signature handcrafted <strong>Tulip Candle Bouquet</strong>. More collections are being curated and added soon.</p>
        </div>
      </section>
      <section class="shop-wrap">
        <div class="container">
          <article class="single-shop-card">
            <img src="${p.image}" alt="${p.title}" />
            <div class="single-shop-body">
              <span class="hero-eyebrow">${p.category} &middot; ${p.badge}</span>
              <h2>${p.title}</h2>
              <div class="single-shop-price">${money(p.price)}</div>
              <p style="color:var(--ink-muted);margin-bottom:22px;">${p.shortDesc}</p>
              <div style="display:flex;gap:10px;flex-wrap:wrap;">
                <a href="#/product/${p.slug}" class="cta-btn">VIEW PRODUCT &rarr;</a>
                <button type="button" class="cta-btn cta-outline" id="shopQuickAdd">ADD TO BAG</button>
              </div>
            </div>
          </article>
        </div>
      </section>
    `;
  }

  function renderProduct() {
    const p = DATA.products[0];
    return `
      <section class="pdp-section">
        <div class="container pdp-grid">
          <div class="pdp-gallery">
            <div class="pdp-main"><img src="${p.gallery[0]}" alt="${p.title}" id="pdpMainImg" /></div>
            <div class="pdp-thumbs">
              ${p.gallery.map((g, i) => `
                <button type="button" class="pdp-thumb ${i === 0 ? 'active' : ''}" data-thumb="${g}">
                  <img src="${g}" alt="${p.title} photo ${i + 1}" />
                </button>
              `).join('')}
            </div>
          </div>

          <div class="pdp-info">
            <span class="hero-eyebrow">${p.category} &middot; ${p.scent}</span>
            <h1>${p.title}</h1>
            <p class="pdp-sub">&ldquo;${p.subtitle}&rdquo;</p>
            <div class="pdp-price">${money(p.price)}</div>
            <p class="pdp-desc">${p.shortDesc}</p>

            <strong style="font-size:0.84rem;display:block;margin-bottom:8px;">It features:</strong>
            <ul class="pdp-list">
              ${p.features.map(f => `<li>${f}</li>`).join('')}
            </ul>
            <p class="pdp-desc">${p.closingDesc}</p>

            <label class="note-label" for="giftNoteInput">Personalised Gift Message (Optional)</label>
            <textarea id="giftNoteInput" class="note-box" placeholder="Write your gift message here..."></textarea>

            <div class="pdp-cta-row">
              <div class="qty-box">
                <button type="button" id="qtyMinus">&minus;</button>
                <span id="qtyVal">1</span>
                <button type="button" id="qtyPlus">+</button>
              </div>
              <button type="button" class="cta-btn" id="pdpAddBtn">ADD TO BAG &middot; ${money(p.price)}</button>
            </div>
            <button type="button" class="cta-btn cta-wa" id="pdpWaBtn" style="width:100%;">ORDER ON WHATSAPP &rarr;</button>

            <div class="pdp-blush-grid">
              ${p.specs.map(s => `
                <div class="blush-item">
                  ${ICONS[s.icon] || ICONS.sparkles}
                  <div><strong>${s.label}</strong><span>${s.sub}</span></div>
                </div>
              `).join('')}
            </div>

            <div class="details-box">
              <h3>Product Details</h3>
              <div class="detail-row"><span>Price</span><strong>${p.details.price}</strong></div>
              <div class="detail-row"><span>Wax</span><strong>${p.details.wax}</strong></div>
              <div class="detail-row"><span>Burn time</span><strong>${p.details.burnTime}</strong></div>
              <div class="detail-row"><span>Colour</span><strong>${p.details.colour}</strong></div>
              <div class="detail-row"><span>Size</span><strong>${p.details.size}</strong></div>
              <div class="detail-row"><span>Delivery</span><strong>${p.details.delivery}</strong></div>
              <div class="detail-row"><span>Gift message</span><strong>${p.details.giftMessage}</strong></div>
            </div>

            <div class="details-box">
              <h3>Fragrance Notes &mdash; ${p.scent}</h3>
              <div class="detail-row"><span>Top</span><strong>${p.scentNotes.top}</strong></div>
              <div class="detail-row"><span>Heart</span><strong>${p.scentNotes.heart}</strong></div>
              <div class="detail-row"><span>Base</span><strong>${p.scentNotes.base}</strong></div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderTerracotta() {
    return `
      <section class="page-head">
        <div class="container">
          <span class="hero-eyebrow">Artisan Series</span>
          <h1>Terracotta Candles</h1>
          <p>Hand-painted clay vessels created for lovers of art and warmth. Coming back to the shop catalogue soon.</p>
        </div>
      </section>
      <section class="story-band" style="background:var(--bg);">
        <div class="container story-grid">
          <div class="story-photo"><img src="images/ig_28.jpg" alt="Terracotta Candles" /></div>
          <div class="story-copy">
            <h2>One-of-a-Kind Clay Vessels</h2>
            <p>Each terracotta cup is individually hand-painted with botanical motifs and poured with warm scented wax. Once finished, it lives on as a keepsake planter or desk holder.</p>
            <a href="https://wa.me/${DATA.brand.whatsapp}?text=Hi%20Erah%20Candle!%20I%20would%20love%20to%20inquire%20about%20Terracotta%20Candles." target="_blank" rel="noopener" class="cta-btn cta-wa">INQUIRE ON WHATSAPP &rarr;</a>
          </div>
        </div>
      </section>
    `;
  }

  function renderStory() {
    return `
      <section class="page-head">
        <div class="container">
          <span class="hero-eyebrow">About Erah Candle</span>
          <h1>Our Story</h1>
          <p>Built from a home table in Karachi, poured with warmth and care.</p>
        </div>
      </section>
      <section class="story-band" style="background:var(--bg);">
        <div class="container story-grid">
          <div class="story-photo" style="aspect-ratio:4/3;"><img src="images/ig_51.jpg" alt="Erah Candle craft" /></div>
          <div class="story-copy">
            <h2>Where Warmth and Light Meet</h2>
            <p>Erah is a candle brand that celebrates the simple joys of life — the comfort of a warm space, the beauty of handmade things, and the calm that a soft light brings.</p>
            <p>Founded by Sarah Jaffery in Karachi in 2024, every candle is still poured, finished, and wrapped by hand in small batches. Once you send your updated About page document, we will place your exact copy right here.</p>
            <a href="#/product/tulip-candle-bouquet" class="cta-btn">EXPLORE TULIP BOUQUET &rarr;</a>
          </div>
        </div>
      </section>
    `;
  }

  function renderWorkshops() {
    const w = DATA.brand.workshop;
    return `
      <section class="page-head">
        <div class="container">
          <span class="hero-eyebrow">Karachi Experiences</span>
          <h1>Candle Workshops</h1>
          <p>Gather, arrange, sip coffee, and take home your handmade Tulip Candle Bouquet.</p>
        </div>
      </section>
      <section class="story-band" style="background:var(--bg);">
        <div class="container story-grid">
          <div class="story-photo" style="aspect-ratio:4/5;"><img src="${w.image}" alt="${w.title} Workshop" /></div>
          <div class="story-copy">
            <span class="hero-eyebrow">Upcoming Session</span>
            <h2>${w.title}</h2>
            <p><strong>${w.date}</strong> &middot; ${w.time}<br/>${w.venue}<br/>Rs. ${w.singlePrice.toLocaleString('en-PK')} Solo &middot; Rs. ${w.duoPrice.toLocaleString('en-PK')} Duo</p>
            <p><strong>Includes:</strong> ${w.perks}.<br/>${w.note}</p>
            <a href="https://wa.me/${DATA.brand.whatsapp}?text=Hi%20Erah%20Candle!%20I%20want%20to%20book%20a%20seat%20for%20the%207%20Feb%202027%20Tulip%20Workshop." target="_blank" rel="noopener" class="cta-btn cta-wa">BOOK ON WHATSAPP &rarr;</a>
          </div>
        </div>
      </section>
    `;
  }

  function renderPolicies() {
    return `
      <section class="page-head">
        <div class="container">
          <span class="hero-eyebrow">Shipping &amp; Care</span>
          <h1>Delivery &amp; Policies</h1>
          <p>Everything you need to know about ordering, delivery, and caring for your Erah Candle.</p>
        </div>
      </section>
      <div class="container policy-stack">
        <div class="policy-card">
          <h3>Delivery</h3>
          <p>Our Tulip Candle Bouquet is available for <strong>delivery only</strong>. Orders are carefully cushioned and packed by hand before dispatch across Karachi and Pakistan.</p>
        </div>
        <div class="policy-card">
          <h3>Payments</h3>
          <p>Cash on Delivery (COD) and direct Bank Transfer / JazzCash / EasyPaisa options are supported. For immediate assistance, message us on WhatsApp at <strong>+92 307 2858569</strong>.</p>
        </div>
        <div class="policy-card">
          <h3>Candle Care</h3>
          <p>Keep candles away from direct sunlight and heat. When lighting individual tulip candles, place them upright on a flat heat-resistant plate or dish.</p>
        </div>
      </div>
    `;
  }

  function updateCartUI() {
    const count = cart.reduce((s, x) => s + x.qty, 0);
    document.getElementById('bagCount').textContent = count;
    const list = document.getElementById('cartList');
    const bottom = document.getElementById('cartBottom');
    if (!cart.length) {
      list.innerHTML = '<p style="text-align:center;color:#7B6251;padding:48px 16px;">Your bag is empty.</p>';
      bottom.innerHTML = `<a href="#/product/tulip-candle-bouquet" class="cta-btn" style="width:100%;" onclick="document.getElementById('closeCart').click()">VIEW TULIP BOUQUET &rarr;</a>`;
      return;
    }
    const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
    list.innerHTML = cart.map((c, i) => `
      <div class="cart-row">
        <img src="${c.img}" alt="${c.title}" />
        <div>
          <strong>${c.title}</strong>
          <div style="font-size:0.82rem;color:#7B6251;">${c.qty} &times; ${money(c.price)}</div>
          ${c.note ? `<div style="font-size:0.76rem;color:#8E5B35;font-style:italic;">Note: "${c.note}"</div>` : ''}
          <button type="button" class="rm-btn" data-rm="${i}">Remove</button>
        </div>
      </div>
    `).join('');
    const wa = encodeURIComponent(
      'Assalam o Alaikum Erah Candle! I would like to order:\n' +
      cart.map(c => `- ${c.qty}x ${c.title}${c.note ? ` [Gift note: ${c.note}]` : ''} — ${money(c.price * c.qty)}`).join('\n') +
      `\nTotal: ${money(total)}`
    );
    bottom.innerHTML = `
      <div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:12px;"><span>Total</span><span>${money(total)}</span></div>
      <a href="https://wa.me/${DATA.brand.whatsapp}?text=${wa}" target="_blank" rel="noopener" class="cta-btn cta-wa" style="width:100%;">ORDER ON WHATSAPP &rarr;</a>
    `;
    list.querySelectorAll('[data-rm]').forEach(b => b.addEventListener('click', () => {
      cart.splice(Number(b.dataset.rm), 1); saveCart(); updateCartUI();
    }));
  }

  function openCart() {
    document.getElementById('cartPanel').classList.add('open');
    document.getElementById('cartOverlay').classList.add('open');
  }
  function closeCart() {
    document.getElementById('cartPanel').classList.remove('open');
    document.getElementById('cartOverlay').classList.remove('open');
  }

  function addBouquet(qty = 1, note = '') {
    const p = DATA.products[0];
    const cleanNote = note.trim();
    const ex = cart.find(x => x.id === p.id && (x.note || '') === cleanNote);
    if (ex) ex.qty += qty;
    else cart.push({ id: p.id, title: p.title, price: p.price, img: p.image, qty, note: cleanNote });
    saveCart(); updateCartUI(); openCart();
    toast(`Added ${p.title} to your bag`);
  }

  function bindEvents() {
    document.getElementById('nlForm')?.addEventListener('submit', e => {
      e.preventDefault(); e.target.reset(); toast('Subscribed! Welcome to Erah Candle.');
    });
    document.getElementById('shopQuickAdd')?.addEventListener('click', () => addBouquet(1, ''));

    // PDP events
    document.querySelectorAll('[data-thumb]').forEach(btn => btn.addEventListener('click', () => {
      document.getElementById('pdpMainImg').src = btn.dataset.thumb;
      document.querySelectorAll('[data-thumb]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }));
    let qty = 1;
    const p = DATA.products[0];
    const qv = document.getElementById('qtyVal');
    const ab = document.getElementById('pdpAddBtn');
    const syncQty = () => {
      if (qv) qv.textContent = qty;
      if (ab) ab.innerHTML = `ADD TO BAG &middot; ${money(p.price * qty)}`;
    };
    document.getElementById('qtyMinus')?.addEventListener('click', () => { if (qty > 1) { qty--; syncQty(); } });
    document.getElementById('qtyPlus')?.addEventListener('click', () => { qty++; syncQty(); });
    ab?.addEventListener('click', () => addBouquet(qty, document.getElementById('giftNoteInput')?.value || ''));
    document.getElementById('pdpWaBtn')?.addEventListener('click', () => {
      const note = (document.getElementById('giftNoteInput')?.value || '').trim();
      const msg = encodeURIComponent(`Assalam o Alaikum Erah Candle! I'd like to order:\n${qty}x ${p.title} (${money(p.price * qty)})${note ? `\nGift message: ${note}` : ''}`);
      window.open(`https://wa.me/${DATA.brand.whatsapp}?text=${msg}`, '_blank');
    });
  }

  function render() {
    const path = (location.hash || '#/').replace(/^#/, '').split('?')[0];
    document.querySelectorAll('[data-nav]').forEach(el => el.classList.remove('active'));
    if (path === '/' || path === '') {
      document.querySelector('[data-nav="home"]')?.classList.add('active');
      app.innerHTML = renderHome();
    } else if (path === '/shop') {
      document.querySelector('[data-nav="shop"]')?.classList.add('active');
      app.innerHTML = renderShop();
    } else if (path.startsWith('/product/')) {
      document.querySelector('[data-nav="shop"]')?.classList.add('active');
      app.innerHTML = renderProduct();
    } else if (path === '/terracotta') {
      document.querySelector('[data-nav="shop"]')?.classList.add('active');
      app.innerHTML = renderTerracotta();
    } else if (path === '/story') {
      document.querySelector('[data-nav="story"]')?.classList.add('active');
      app.innerHTML = renderStory();
    } else if (path === '/workshops') {
      document.querySelector('[data-nav="workshops"]')?.classList.add('active');
      app.innerHTML = renderWorkshops();
    } else if (path === '/policies') {
      app.innerHTML = renderPolicies();
    } else {
      document.querySelector('[data-nav="home"]')?.classList.add('active');
      app.innerHTML = renderHome();
    }
    bindEvents();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // Global Listeners
  document.getElementById('bagBtn').addEventListener('click', openCart);
  document.getElementById('closeCart').addEventListener('click', closeCart);
  document.getElementById('cartOverlay').addEventListener('click', closeCart);

  const closeNav = () => {
    document.getElementById('sideNav').classList.remove('open');
    document.getElementById('navOverlay').classList.remove('open');
  };
  document.getElementById('burgerBtn').addEventListener('click', () => {
    document.getElementById('sideNav').classList.add('open');
    document.getElementById('navOverlay').classList.add('open');
  });
  document.getElementById('closeNav').addEventListener('click', closeNav);
  document.getElementById('navOverlay').addEventListener('click', closeNav);
  document.querySelectorAll('.sn-link, .sn-sub').forEach(a => a.addEventListener('click', closeNav));
  document.querySelectorAll('.sn-acc-btn').forEach(btn => btn.addEventListener('click', () => btn.parentElement.classList.toggle('open')));

  document.getElementById('searchToggle').addEventListener('click', () => { location.hash = '#/shop'; });
  document.getElementById('accountBtn').addEventListener('click', () => toast('Customer accounts launch with WooCommerce!'));

  window.addEventListener('hashchange', render);
  updateCartUI();
  render();
})();

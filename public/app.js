(function () {
  const DATA = window.ERAH_DATA;
  const app = document.getElementById('app');
  let cart = JSON.parse(localStorage.getItem('erah_site_cart') || '[]');
  let payMode = 'online'; // 'online' (10% off) | 'cod'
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
            <a href="#/shop" class="cta-btn">SHOP NOW &nbsp;&rarr;</a>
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
            <span>10% Off Online Pay</span>
          </div>
        </div>
      </section>

      <section class="cat-section">
        <div class="container">
          <div class="ruled-heading"><h2>Shop by Category</h2></div>
          <div class="cat-grid-5">
            <a href="#/shop?cat=vessel" class="cat-item">
              <div class="cat-thumb"><img src="images/coffee-2.jpg" alt="Vessel Candles" /></div>
              <h3>Vessel Candles</h3>
            </a>
            <a href="#/shop?cat=decor" class="cat-item">
              <div class="cat-thumb"><img src="images/walnut-1.jpg" alt="Decor Candles" /></div>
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
            <a href="#/shop?cat=gifts" class="cat-item">
              <div class="cat-thumb"><img src="images/bubble-box-1.jpg" alt="Gift Sets" /></div>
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
            <p>A dream that found its way to light. Started in June 2024 by Sarah Jafar in Karachi, ERAH has grown from one person&rsquo;s dream into a handmade candle world built with love.</p>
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
            <span class="hero-eyebrow">${w.eyebrow}</span>
            <h2>${w.title}</h2>
            <p>${w.subtitle}</p>
            <p style="font-size:0.9rem;color:var(--ink);"><strong>${w.highlights.join(' &middot; ')}</strong><br/>DM or WhatsApp 0307-2858569 for upcoming dates &amp; details.</p>
            <a href="https://wa.me/${DATA.brand.whatsapp}?text=Hi%20Erah%20Candle!%20I%20would%20love%20details%20for%20the%20Tulip%20Candle%20Bouquet%20Workshop." target="_blank" rel="noopener" class="cta-btn">DM / WHATSAPP FOR DETAILS &rarr;</a>
          </div>
          <div class="story-photo" style="aspect-ratio:4/5;"><img src="${w.image}" alt="${w.title}" /></div>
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

  function renderShop(cat = 'all') {
    const list = cat === 'all' ? DATA.products : DATA.products.filter(p => p.category === cat);
    return `
      <section class="page-head">
        <div class="container">
          <span class="hero-eyebrow">Erah Candle Collection</span>
          <h1>Shop Candles</h1>
          <p>Handcrafted with love in Karachi. Enjoy <strong>10% off on online bank payments</strong> &middot; Delivery within 7 to 10 working days.</p>
        </div>
      </section>
      <section class="shop-wrap">
        <div class="container">
          <div class="filter-pills">
            ${DATA.categories.map(c => `
              <button type="button" class="filter-pill ${cat === c.id ? 'active' : ''}" data-cat-filter="${c.id}">${c.label}</button>
            `).join('')}
          </div>
          <div class="shop-grid">
            ${list.map(p => `
              <article class="p-card">
                <div class="p-card-img" data-go="#/product/${p.slug}">
                  <img src="${p.image}" alt="${p.title}" />
                  ${p.badge ? `<span class="p-badge">${p.badge}</span>` : ''}
                </div>
                <div class="p-card-body">
                  <span class="p-card-cat">${p.categoryLabel}</span>
                  <h2 class="p-card-title" data-go="#/product/${p.slug}">${p.title}</h2>
                  <p class="p-card-sub">${p.subtitle}</p>
                  <div class="p-card-foot">
                    <span class="p-card-price">${p.sizes ? `From ${money(p.price)}` : money(p.price)}</span>
                    <a href="#/product/${p.slug}" class="cta-btn" style="padding:8px 14px;font-size:0.7rem;">VIEW &rarr;</a>
                  </div>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderProduct(slug) {
    const p = DATA.products.find(x => x.slug === slug) || DATA.products[0];
    const startPrice = p.sizes ? p.sizes[0].price : p.price;

    return `
      <section class="pdp-section">
        <div class="container pdp-grid">
          <div class="pdp-gallery">
            <div class="pdp-main" id="pdpMainMedia">
              <img src="${p.gallery[0].src}" alt="${p.title}" />
            </div>
            <div class="pdp-thumbs">
              ${p.gallery.map((g, i) => `
                <button type="button" class="pdp-thumb ${i === 0 ? 'active' : ''}" data-media-type="${g.type}" data-media-src="${g.src}">
                  ${g.type === 'video' ? `<span class="pdp-thumb-vid" style="width:100%;height:100%;">&#9654; VIDEO</span>` : `<img src="${g.src}" alt="${p.title} photo ${i + 1}" />`}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="pdp-info">
            <span class="hero-eyebrow">${p.categoryLabel} &middot; ${p.scent}</span>
            <h1>${p.title}</h1>
            <p class="pdp-sub">&ldquo;${p.subtitle}&rdquo;</p>
            <div class="pdp-price" id="pdpPriceDisplay">${money(startPrice)}</div>
            <p style="font-size:0.8rem;color:var(--accent);font-weight:600;margin-bottom:14px;">10% off on online bank payments &middot; Delivery in ${DATA.brand.deliveryWindow}</p>
            <p class="pdp-desc">${p.shortDesc}</p>

            ${p.sizes ? `
              <div class="opt-group">
                <span class="note-label">Select Size</span>
                <div class="opt-pills" id="sizePills">
                  ${p.sizes.map((s, i) => `<button type="button" class="opt-pill ${i === 0 ? 'active' : ''}" data-size-idx="${i}">${s.label} &mdash; ${money(s.price)}</button>`).join('')}
                </div>
              </div>
            ` : ''}

            ${p.scents ? `
              <div class="opt-group">
                <span class="note-label">Select Fragrance</span>
                <div class="opt-pills" id="scentPills">
                  ${p.scents.map((sc, i) => `<button type="button" class="opt-pill ${i === 0 ? 'active' : ''}" data-scent="${sc}">${sc}</button>`).join('')}
                </div>
              </div>
            ` : ''}

            ${p.noteOptions ? `
              <div class="opt-group">
                <span class="note-label">Choose Little Note Label</span>
                <div class="opt-pills" id="noteLabelPills">
                  ${p.noteOptions.map((n, i) => `<button type="button" class="opt-pill ${i === 0 ? 'active' : ''}" data-note-label="${n.label}" data-note-img="${n.img}">${n.label}</button>`).join('')}
                </div>
              </div>
            ` : ''}

            ${p.features ? `
              <strong style="font-size:0.84rem;display:block;margin-bottom:8px;">Includes / Features:</strong>
              <ul class="pdp-list">${p.features.map(f => `<li>${f}</li>`).join('')}</ul>
            ` : ''}

            <p class="pdp-desc">${p.closingDesc}</p>

            <label class="note-label" for="giftNoteInput">Special / Personalised Note (Optional)</label>
            <textarea id="giftNoteInput" class="note-box" placeholder="Write your gift message or special request here..."></textarea>

            <div class="pdp-cta-row">
              <div class="qty-box">
                <button type="button" id="qtyMinus">&minus;</button>
                <span id="qtyVal">1</span>
                <button type="button" id="qtyPlus">+</button>
              </div>
              <button type="button" class="cta-btn" id="pdpAddBtn">ADD TO BAG &middot; ${money(startPrice)}</button>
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

            ${p.makingSteps ? `
              <div class="details-box">
                <h3>Making Process</h3>
                <ol class="steps-list">
                  ${p.makingSteps.map(st => `<li>${st}</li>`).join('')}
                </ol>
              </div>
            ` : ''}

            <div class="details-box">
              <h3>Product Details</h3>
              ${p.details.map(d => `<div class="detail-row"><span>${d.k}</span><strong>${d.v}</strong></div>`).join('')}
            </div>

            ${p.scentNotes ? `
              <div class="details-box">
                <h3>Fragrance Notes &mdash; ${p.scent}</h3>
                <div class="detail-row"><span>Top</span><strong>${p.scentNotes.top}</strong></div>
                <div class="detail-row"><span>Middle / Heart</span><strong>${p.scentNotes.heart}</strong></div>
                <div class="detail-row"><span>Base</span><strong>${p.scentNotes.base}</strong></div>
              </div>
            ` : ''}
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
          <p>Hand-painted clay vessels created for lovers of art and warmth.</p>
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
          <p>Founded in Karachi in June 2024, built by hand and heart.</p>
        </div>
      </section>
      <section class="story-band" style="background:var(--bg);">
        <div class="container story-grid" style="align-items:start;">
          <div class="story-photo" style="aspect-ratio:4/3;"><img src="images/ig_51.jpg" alt="Erah Candle craft" /></div>
          <div class="story-copy">
            <h2>A dream that found its way to light.</h2>
            <p>Hi, I&rsquo;m Sarah Jafar, a self-taught candle artist from Karachi. I&rsquo;ve always had a dream of building something of my own and I wanted the freedom to create, experiment, make mistakes, learn and shape something that truly belonged to me.</p>
            <p>Somewhere along the way, the thought of starting my own business became more than just a dream. I began exploring different ideas, that&rsquo;s when I came across the world of candles, and something about it instantly caught my attention.</p>
            <p>I started planning, learning and imagining what I could create. And in June 2024, that little dream took its first step into reality with the beginning of ERAH.</p>
            <p>What started as one person&rsquo;s dream has slowly grown into a name recognized by thousands of people. Every creation, every order and every person who has supported this journey has become a part of our story.</p>
            <p>ERAH is more than a business to me. It&rsquo;s a little world I&rsquo;ve built with my own hands, filled with ideas, creativity, lessons and countless memories.</p>
            <p>And the most beautiful part? This journey is still unfolding.</p>
            <p>With love,<br /><strong>The hands and heart behind ERAH.</strong></p>
            <a href="#/shop" class="cta-btn">SHOP ALL CANDLES &rarr;</a>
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
          <span class="hero-eyebrow">${w.eyebrow}</span>
          <h1>${w.title}</h1>
          <p>${w.subtitle}</p>
        </div>
      </section>
      <section class="story-band" style="background:var(--bg);">
        <div class="container story-grid">
          <div class="story-photo" style="aspect-ratio:4/5;"><img src="${w.image}" alt="${w.title}" /></div>
          <div class="story-copy">
            <span class="hero-eyebrow">Workshop Details</span>
            <h2>Guided Step by Step</h2>
            <ul class="pdp-list" style="margin:12px 0 18px;">
              ${w.highlights.map(h => `<li>${h}</li>`).join('')}
            </ul>
            <p>${w.note}</p>
            <a href="https://wa.me/${DATA.brand.whatsapp}?text=Hi%20Erah%20Candle!%20I%20would%20love%20details%20for%20the%20Tulip%20Candle%20Bouquet%20Workshop." target="_blank" rel="noopener" class="cta-btn cta-wa">DM / WHATSAPP FOR DETAILS &rarr;</a>
          </div>
        </div>
      </section>
    `;
  }

  function renderPolicies() {
    const b = DATA.brand.bank;
    return `
      <section class="page-head">
        <div class="container">
          <span class="hero-eyebrow">Shipping &amp; Payments</span>
          <h1>Delivery &amp; Policies</h1>
          <p>Delivery across Pakistan within ${DATA.brand.deliveryWindow}, plus 10% off on online bank transfers.</p>
        </div>
      </section>
      <div class="container policy-stack">
        <div class="policy-card">
          <h3>Delivery Timeline</h3>
          <p>Orders are hand-packed with care and delivered within <strong>${DATA.brand.deliveryWindow}</strong> across Pakistan.</p>
        </div>
        <div class="policy-card">
          <h3>10% Off on Online Payments</h3>
          <p style="margin-bottom:10px;">Enjoy an instant <strong>10% discount</strong> when paying via online bank transfer:</p>
          <div class="bank-box" style="margin-bottom:0;">
            <strong>Bank:</strong> ${b.bankName}<br/>
            <strong>Account Name:</strong> ${b.accountName}<br/>
            <strong>Account Number:</strong> ${b.accountNumber}
          </div>
        </div>
        <div class="policy-card">
          <h3>Candle Care</h3>
          <p>Keep candles away from direct sunlight and heat. Always place candles upright on a flat heat-resistant plate or tray before lighting, and never leave burning candles unattended.</p>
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
      bottom.innerHTML = `<a href="#/shop" class="cta-btn" style="width:100%;" onclick="document.getElementById('closeCart').click()">SHOP ALL CANDLES &rarr;</a>`;
      return;
    }
    const subtotal = cart.reduce((s, x) => s + x.price * x.qty, 0);
    const discount = payMode === 'online' ? Math.round(subtotal * (DATA.brand.onlineDiscountPct / 100)) : 0;
    const total = subtotal - discount;
    const b = DATA.brand.bank;

    list.innerHTML = cart.map((c, i) => `
      <div class="cart-row">
        <img src="${c.img}" alt="${c.title}" />
        <div>
          <strong>${c.title}</strong>
          ${c.variant ? `<div style="font-size:0.76rem;color:#7B6251;">${c.variant}</div>` : ''}
          <div style="font-size:0.82rem;color:#7B6251;">${c.qty} &times; ${money(c.price)}</div>
          ${c.note ? `<div style="font-size:0.76rem;color:#8E5B35;font-style:italic;">Note: "${c.note}"</div>` : ''}
          <button type="button" class="rm-btn" data-rm="${i}">Remove</button>
        </div>
      </div>
    `).join('');

    const wa = encodeURIComponent(
      `Assalam o Alaikum Erah Candle! I would like to order (${payMode === 'online' ? 'Online Payment - 10% Off' : 'Cash on Delivery'}):\n` +
      cart.map(c => `- ${c.qty}x ${c.title}${c.variant ? ` (${c.variant})` : ''}${c.note ? ` [Note: ${c.note}]` : ''} — ${money(c.price * c.qty)}`).join('\n') +
      `\nSubtotal: ${money(subtotal)}` +
      (discount ? `\nOnline Payment Discount (10%): -${money(discount)}` : '') +
      `\nTotal Payable: ${money(total)}`
    );

    bottom.innerHTML = `
      <div class="pay-toggle">
        <button type="button" class="pay-btn ${payMode === 'online' ? 'active' : ''}" data-pay="online">Online Pay (10% Off)</button>
        <button type="button" class="pay-btn ${payMode === 'cod' ? 'active' : ''}" data-pay="cod">Cash on Delivery</button>
      </div>
      ${payMode === 'online' ? `
        <div class="bank-box">
          <strong>${b.bankName}</strong><br/>
          Account: <strong>${b.accountName}</strong> &middot; <strong>${b.accountNumber}</strong>
        </div>
      ` : ''}
      <div style="display:flex;justify-content:space-between;font-size:0.86rem;margin-bottom:4px;"><span>Subtotal</span><span>${money(subtotal)}</span></div>
      ${discount ? `<div style="display:flex;justify-content:space-between;font-size:0.86rem;color:#225E3B;font-weight:600;margin-bottom:4px;"><span>10% Online Discount</span><span>-${money(discount)}</span></div>` : ''}
      <div style="display:flex;justify-content:space-between;font-weight:700;font-size:1.02rem;margin-bottom:12px;"><span>Total</span><span>${money(total)}</span></div>
      <a href="https://wa.me/${DATA.brand.whatsapp}?text=${wa}" target="_blank" rel="noopener" class="cta-btn cta-wa" style="width:100%;">ORDER ON WHATSAPP &rarr;</a>
    `;

    list.querySelectorAll('[data-rm]').forEach(btn => btn.addEventListener('click', () => {
      cart.splice(Number(btn.dataset.rm), 1); saveCart(); updateCartUI();
    }));
    bottom.querySelectorAll('[data-pay]').forEach(btn => btn.addEventListener('click', () => {
      payMode = btn.dataset.pay; updateCartUI();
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

  function addItem(item) {
    const ex = cart.find(x => x.id === item.id && (x.variant || '') === (item.variant || '') && (x.note || '') === (item.note || ''));
    if (ex) ex.qty += item.qty;
    else cart.push(item);
    saveCart(); updateCartUI(); openCart();
    toast(`Added ${item.title} to your bag`);
  }

  function bindEvents(currentProduct) {
    document.getElementById('nlForm')?.addEventListener('submit', e => {
      e.preventDefault(); e.target.reset(); toast('Subscribed! Welcome to Erah Candle.');
    });

    document.querySelectorAll('[data-go]').forEach(el => el.addEventListener('click', () => { location.hash = el.dataset.go; }));
    document.querySelectorAll('[data-cat-filter]').forEach(btn => btn.addEventListener('click', () => {
      location.hash = `#/shop?cat=${btn.dataset.catFilter}`;
    }));

    if (!currentProduct) return;
    let qty = 1;
    let selectedPrice = currentProduct.sizes ? currentProduct.sizes[0].price : currentProduct.price;
    let selectedSize = currentProduct.sizes ? currentProduct.sizes[0].label : '';
    let selectedScent = currentProduct.scents ? currentProduct.scents[0] : '';
    let selectedNote = currentProduct.noteOptions ? currentProduct.noteOptions[0].label : '';

    const mainMedia = document.getElementById('pdpMainMedia');
    const syncPriceUI = () => {
      const pd = document.getElementById('pdpPriceDisplay');
      const ab = document.getElementById('pdpAddBtn');
      const qv = document.getElementById('qtyVal');
      if (pd) pd.textContent = money(selectedPrice);
      if (qv) qv.textContent = qty;
      if (ab) ab.innerHTML = `ADD TO BAG &middot; ${money(selectedPrice * qty)}`;
    };

    document.querySelectorAll('.pdp-thumb').forEach(btn => btn.addEventListener('click', () => {
      document.querySelectorAll('.pdp-thumb').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (btn.dataset.mediaType === 'video') {
        mainMedia.innerHTML = `<video src="${btn.dataset.mediaSrc}" controls autoplay muted playsinline></video>`;
      } else {
        mainMedia.innerHTML = `<img src="${btn.dataset.mediaSrc}" alt="${currentProduct.title}" />`;
      }
    }));

    document.querySelectorAll('#sizePills .opt-pill').forEach(btn => btn.addEventListener('click', () => {
      document.querySelectorAll('#sizePills .opt-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const sz = currentProduct.sizes[Number(btn.dataset.sizeIdx)];
      selectedPrice = sz.price;
      selectedSize = sz.label;
      syncPriceUI();
    }));

    document.querySelectorAll('#scentPills .opt-pill').forEach(btn => btn.addEventListener('click', () => {
      document.querySelectorAll('#scentPills .opt-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedScent = btn.dataset.scent;
    }));

    document.querySelectorAll('#noteLabelPills .opt-pill').forEach(btn => btn.addEventListener('click', () => {
      document.querySelectorAll('#noteLabelPills .opt-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedNote = btn.dataset.noteLabel;
      if (btn.dataset.noteImg) mainMedia.innerHTML = `<img src="${btn.dataset.noteImg}" alt="${selectedNote}" />`;
    }));

    document.getElementById('qtyMinus')?.addEventListener('click', () => { if (qty > 1) { qty--; syncPriceUI(); } });
    document.getElementById('qtyPlus')?.addEventListener('click', () => { qty++; syncPriceUI(); });

    const buildVariant = () => [selectedSize, selectedScent, selectedNote].filter(Boolean).join(' · ');

    document.getElementById('pdpAddBtn')?.addEventListener('click', () => {
      addItem({
        id: currentProduct.id,
        title: currentProduct.title,
        price: selectedPrice,
        img: currentProduct.image,
        qty,
        variant: buildVariant(),
        note: (document.getElementById('giftNoteInput')?.value || '').trim()
      });
    });

    document.getElementById('pdpWaBtn')?.addEventListener('click', () => {
      const note = (document.getElementById('giftNoteInput')?.value || '').trim();
      const variant = buildVariant();
      const msg = encodeURIComponent(
        `Assalam o Alaikum Erah Candle! I'd like to order:\n${qty}x ${currentProduct.title}${variant ? ` (${variant})` : ''} — ${money(selectedPrice * qty)}${note ? `\nSpecial Note: ${note}` : ''}`
      );
      window.open(`https://wa.me/${DATA.brand.whatsapp}?text=${msg}`, '_blank');
    });
  }

  function render() {
    const raw = (location.hash || '#/').replace(/^#/, '');
    const [path, qs] = raw.split('?');
    const params = new URLSearchParams(qs || '');
    let currentProduct = null;

    document.querySelectorAll('[data-nav]').forEach(el => el.classList.remove('active'));
    if (path === '/' || path === '') {
      document.querySelector('[data-nav="home"]')?.classList.add('active');
      app.innerHTML = renderHome();
    } else if (path === '/shop') {
      document.querySelector('[data-nav="shop"]')?.classList.add('active');
      app.innerHTML = renderShop(params.get('cat') || 'all');
    } else if (path.startsWith('/product/')) {
      document.querySelector('[data-nav="shop"]')?.classList.add('active');
      const slug = path.replace('/product/', '');
      currentProduct = DATA.products.find(x => x.slug === slug) || DATA.products[0];
      app.innerHTML = renderProduct(slug);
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
    bindEvents(currentProduct);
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

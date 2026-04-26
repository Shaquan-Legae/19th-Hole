/* ═══════════════════════════════════════════════════
   19TH HOLE — MAIN.JS
   Handles: navbar scroll, mobile menu, tabs, gallery
   filters, lightbox, accordion, booking form, copy,
   scroll reveal, footer year
═══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── FOOTER YEAR ── */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ── SET MIN DATE FOR BOOKING ── */
  const dateInput = document.getElementById('fdate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  /* ── NAVBAR SCROLL ── */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── MOBILE HAMBURGER ── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  // Close menu on nav link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ── SMOOTH SCROLL FOR ALL ANCHOR LINKS ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ── SCROLL REVEAL ── */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ── PRICING TABS ── */
  const pricingTabs = document.querySelectorAll('.pricing .tab-btn');
  pricingTabs.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.dataset.tab;
      // Update active button
      pricingTabs.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      // Show correct panel
      document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.remove('active'));
      const panel = document.getElementById('tab-' + tabId);
      if (panel) {
        panel.classList.add('active');
        // Trigger reveal for newly shown cards
        panel.querySelectorAll('.reveal').forEach(el => {
          el.classList.add('visible');
        });
      }
    });
  });

  /* ── MENU TABS ── */
  const menuTabs = document.querySelectorAll('.menu-tabs .tab-btn');
  menuTabs.forEach(btn => {
    btn.addEventListener('click', () => {
      const menuId = btn.dataset.menu;
      menuTabs.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.menu-panel').forEach(p => p.classList.remove('active'));
      const panel = document.getElementById('menu-' + menuId);
      if (panel) {
        panel.classList.add('active');
        panel.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
      }
    });
  });

  /* ── GALLERY FILTER ── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      galleryItems.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  /* ── GALLERY LIGHTBOX ── */
  const lightbox     = document.getElementById('lightbox');
  const lightboxImg  = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lightboxImg.src = '';
  };

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });

  /* ── ACCORDION (DIRECTIONS) ── */
  document.querySelectorAll('.accordion-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.acc;
      const body = document.getElementById(targetId);
      const isOpen = btn.classList.contains('active');

      // Close all
      document.querySelectorAll('.accordion-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.accordion-body').forEach(b => b.classList.remove('open'));

      // Open clicked (toggle)
      if (!isOpen) {
        btn.classList.add('active');
        body.classList.add('open');
      }
    });
  });

  /* ── COPY TO CLIPBOARD ── */
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        const original = btn.textContent;
        btn.textContent = '✅ Copied!';
        setTimeout(() => { btn.textContent = original; }, 2000);
      } catch {
        // Fallback
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        const original = btn.textContent;
        btn.textContent = '✅ Copied!';
        setTimeout(() => { btn.textContent = original; }, 2000);
      }
    });
  });

  /* ── BOOKING FORM ── */
  const bookingForm    = document.getElementById('bookingForm');
  const bookingSuccess = document.getElementById('bookingSuccess');
  const bookAgain      = document.getElementById('bookAgain');

  if (bookingForm) {
    bookingForm.addEventListener('submit', e => {
      e.preventDefault();
      const name    = document.getElementById('fname').value.trim();
      const phone   = document.getElementById('fphone').value.trim();
      const date    = document.getElementById('fdate').value;
      const pkg     = document.getElementById('fpackage').value;

      if (!name || !phone || !date || !pkg) {
        showToast('Please fill in all required fields.', 'error');
        return;
      }

      bookingForm.style.display = 'none';
      bookingSuccess.style.display = 'block';
      showToast('Booking request received! We\'ll confirm within 2 hours.', 'success');
    });
  }

  if (bookAgain) {
    bookAgain.addEventListener('click', () => {
      bookingForm.reset();
      bookingForm.style.display = 'flex';
      bookingSuccess.style.display = 'none';
    });
  }

  /* ── TOAST NOTIFICATION ── */
  function showToast(message, type = 'success') {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast toast--' + type;
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed;
      bottom: 5rem;
      left: 50%;
      transform: translateX(-50%) translateY(20px);
      background: ${type === 'success' ? '#2d6a4f' : '#e85d26'};
      color: white;
      font-family: 'DM Sans', sans-serif;
      font-weight: 600;
      font-size: 0.9rem;
      padding: 0.85rem 1.75rem;
      border-radius: 50px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.2);
      z-index: 9999;
      opacity: 0;
      transition: all 0.35s ease;
      white-space: nowrap;
    `;
    document.body.appendChild(toast);
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(20px)';
      setTimeout(() => toast.remove(), 400);
    }, 3500);
  }

  /* ── STAGGER REVEAL FOR GRIDS ── */
  // Stagger cards in grids that are already visible
  const staggerObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const cards = entry.target.querySelectorAll('.price-card, .menu-card, .testi-card, .feature-card');
        cards.forEach((card, i) => {
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, i * 80);
        });
        staggerObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.pricing-grid, .menu-grid, .testimonials-grid, .features-grid').forEach(grid => {
    grid.querySelectorAll('.price-card, .menu-card, .testi-card, .feature-card').forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(24px)';
      card.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
    });
    staggerObserver.observe(grid);
  });

});

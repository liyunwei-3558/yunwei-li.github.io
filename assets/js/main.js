/* ==========================================================================
   Yunwei Li — Academic Homepage Interactivity
   - EN / 中文 bilingual toggle with localStorage persistence
   - Light / Dark theme toggle
   - Featured Research Carousel (Prev/Next, Jump Pills, Keyboard, Touch Swipe, Sub-Media Tabs)
   - Publication category filtering & "View in Carousel" jump buttons
   - Expandable BibTeX drawers & one-click clipboard copy
   - High-resolution figure & photo Lightbox
   - Scroll-spy navigation & mobile menu
   ========================================================================== */

(function () {
  const html = document.documentElement;

  /* ------------------------------------------------------------------------
     1. Toast Notification Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msgEn, msgZh) {
    if (!toastEl) return;
    const isZh = html.lang === 'zh';
    toastEl.textContent = isZh ? (msgZh || msgEn) : msgEn;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2200);
  }

  /* ------------------------------------------------------------------------
     2. Bilingual Language Toggle (Default: English)
     ------------------------------------------------------------------------ */
  const langBtn = document.getElementById('lang-toggle');

  function applyLanguage(lang) {
    const normalized = lang === 'zh' ? 'zh' : 'en';
    html.lang = normalized;
    document.title =
      normalized === 'zh'
        ? '李云伟 (Yunwei Li) — 清华大学博士生 | 自动驾驶与生成式仿真'
        : 'Yunwei Li — Ph.D. Candidate, Tsinghua University';
    if (langBtn) {
      langBtn.textContent = normalized === 'zh' ? 'EN' : '中文';
      langBtn.setAttribute(
        'aria-label',
        normalized === 'zh' ? 'Switch to English' : '切换为中文'
      );
    }
    try {
      localStorage.setItem('sbl_homepage_lang', normalized);
    } catch (_) {}
  }

  let savedLang = 'en';
  try {
    savedLang = localStorage.getItem('sbl_homepage_lang') || 'en';
  } catch (_) {}
  applyLanguage(savedLang);

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const next = html.lang === 'zh' ? 'en' : 'zh';
      applyLanguage(next);
    });
  }

  /* ------------------------------------------------------------------------
     3. Light / Dark Theme Toggle
     ------------------------------------------------------------------------ */
  const themeBtn = document.getElementById('theme-toggle');
  const iconSun = document.getElementById('icon-sun');
  const iconMoon = document.getElementById('icon-moon');

  function applyTheme(theme) {
    const t = theme === 'dark' ? 'dark' : 'light';
    html.setAttribute('data-theme', t);
    if (iconSun && iconMoon) {
      iconSun.style.display = t === 'dark' ? 'block' : 'none';
      iconMoon.style.display = t === 'dark' ? 'none' : 'block';
    }
    try {
      localStorage.setItem('sbl_homepage_theme', t);
    } catch (_) {}
  }

  let initialTheme = 'light';
  try {
    const stored = localStorage.getItem('sbl_homepage_theme');
    if (stored === 'dark' || stored === 'light') {
      initialTheme = stored;
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      initialTheme = 'dark';
    }
  } catch (_) {}
  applyTheme(initialTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = html.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  /* ------------------------------------------------------------------------
     4. Mobile Navigation Menu & Scroll Spy
     ------------------------------------------------------------------------ */
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  if ('IntersectionObserver' in window && sections.length && navAnchors.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navAnchors.forEach((a) => {
              a.classList.toggle('active', a.getAttribute('href') === '#' + id);
            });
          }
        });
      },
      { rootMargin: '-25% 0px -65% 0px', threshold: 0.01 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  /* ------------------------------------------------------------------------
     5. Featured Research Carousel
     ------------------------------------------------------------------------ */
  const carouselEl = document.getElementById('research-carousel');
  const slides = carouselEl ? Array.from(carouselEl.querySelectorAll('.carousel-slide')) : [];
  const selectorPills = carouselEl ? Array.from(carouselEl.querySelectorAll('.selector-pill')) : [];
  const counterEl = document.getElementById('carousel-counter');
  let activeSlide = 0;

  function pauseVideosIn(container) {
    if (!container) return;
    container.querySelectorAll('video').forEach((vid) => {
      if (!vid.paused) vid.pause();
    });
  }

  function showSlide(index) {
    if (!slides.length) return;
    const total = slides.length;
    const nextIdx = ((index % total) + total) % total;

    if (slides[activeSlide]) {
      pauseVideosIn(slides[activeSlide]);
    }

    activeSlide = nextIdx;
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === activeSlide);
    });
    selectorPills.forEach((pill, i) => {
      const isAct = i === activeSlide;
      pill.classList.toggle('active', isAct);
      pill.setAttribute('aria-selected', String(isAct));
    });
    if (counterEl) {
      counterEl.textContent = `${activeSlide + 1} / ${total}`;
    }
  }

  if (carouselEl && slides.length) {
    carouselEl.querySelectorAll('[data-carousel-prev]').forEach((btn) => {
      btn.addEventListener('click', () => showSlide(activeSlide - 1));
    });
    carouselEl.querySelectorAll('[data-carousel-next]').forEach((btn) => {
      btn.addEventListener('click', () => showSlide(activeSlide + 1));
    });

    selectorPills.forEach((pill, idx) => {
      pill.addEventListener('click', () => showSlide(idx));
    });

    // Sub-view media tabs inside individual slides (e.g., Framework <-> Video / Cases)
    slides.forEach((slide) => {
      const tabs = slide.querySelectorAll('.media-tab');
      const panes = slide.querySelectorAll('.media-pane');
      if (!tabs.length || !panes.length) return;

      tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          const target = tab.getAttribute('data-pane');
          tabs.forEach((t) => t.classList.toggle('active', t === tab));
          panes.forEach((pane) => {
            const match = pane.getAttribute('data-pane') === target;
            pane.classList.toggle('active', match);
            if (!match) pauseVideosIn(pane);
          });
        });
      });
    });

    // Touch swipe support on the visual stage
    let touchStartX = 0;
    carouselEl.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches && e.touches.length === 1) {
          touchStartX = e.touches[0].clientX;
        }
      },
      { passive: true }
    );
    carouselEl.addEventListener(
      'touchend',
      (e) => {
        if (!e.changedTouches || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 52) {
          showSlide(dx < 0 ? activeSlide + 1 : activeSlide - 1);
        }
      },
      { passive: true }
    );

    // Keyboard navigation when lightbox is closed
    document.addEventListener('keydown', (e) => {
      const lb = document.getElementById('lightbox');
      if (lb && lb.classList.contains('open')) return;
      if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      const rect = carouselEl.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (!inView) return;
      if (e.key === 'ArrowLeft') showSlide(activeSlide - 1);
      if (e.key === 'ArrowRight') showSlide(activeSlide + 1);
    });
  }

  // "View in Carousel ↑" buttons in the Publications Index
  document.querySelectorAll('[data-jump-slide]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-jump-slide'), 10);
      if (!Number.isNaN(idx)) {
        showSlide(idx);
        if (carouselEl) {
          carouselEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Publication Category Filters
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const pubRows = document.querySelectorAll('.pub-row[data-tags]');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));

      pubRows.forEach((row) => {
        const tags = (row.getAttribute('data-tags') || '').split(/\s+/);
        const visible = target === 'all' || tags.includes(target);
        row.classList.toggle('hidden', !visible);
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. BibTeX Drawers & Clipboard Copy (Email + BibTeX)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-bib-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-bib-toggle');
      const box = document.getElementById(id);
      if (box) {
        const opened = box.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(opened));
      }
    });
  });

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        document.body.removeChild(ta);
        return true;
      } catch (__) {
        document.body.removeChild(ta);
        return false;
      }
    }
  }

  document.querySelectorAll('.copy-bib-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const pre = btn.parentElement.querySelector('pre');
      if (!pre) return;
      const ok = await copyText(pre.textContent.trim());
      if (ok) {
        showToast('BibTeX copied to clipboard', 'BibTeX 已复制到剪贴板');
      }
    });
  });

  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.getAttribute('data-email');
      const ok = await copyText(email);
      if (ok) {
        showToast('Email copied: ' + email, '已复制邮箱：' + email);
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. High-Resolution Image Lightbox
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxWrap = document.getElementById('lightbox-img-wrap');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function openLightbox(imgEl) {
    if (!lightbox || !lightboxImg) return;
    const src = imgEl.getAttribute('data-full') || imgEl.getAttribute('src');
    const isPhoto = imgEl.getAttribute('data-photo') === 'true';
    const capEn = imgEl.getAttribute('data-caption-en') || imgEl.getAttribute('alt') || '';
    const capZh = imgEl.getAttribute('data-caption-zh') || capEn;

    lightboxImg.src = src;
    lightboxImg.alt = capEn;
    lightboxWrap.classList.toggle('photo-mode', isPhoto);
    lightboxCaption.textContent = html.lang === 'zh' ? capZh : capEn;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.zoomable').forEach((img) => {
    img.addEventListener('click', () => openLightbox(img));
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });
})();

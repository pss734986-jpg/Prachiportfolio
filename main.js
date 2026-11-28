/**
 * Prachi Singh Portfolio — Apple-Grade Core JavaScript
 * Features: Mobile Drawer, Metric Counters, Active Links, Work Filters, Email Toast
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initHeaderScroll();
  initAnimatedCounters();
  initActiveNavLink();
  initEmailCopy();
  initWorkFilters();
});

/**
 * Mobile Drawer Navigation
 */
function initMobileNav() {
  const hamburger = document.querySelector('.hamburger');
  const drawer = document.querySelector('.mobile-drawer');
  const backdrop = document.querySelector('.drawer-backdrop');

  if (!hamburger || !drawer) return;

  function openDrawer() {
    drawer.classList.add('open');
    if (backdrop) backdrop.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    if (backdrop) backdrop.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  hamburger.addEventListener('click', () => {
    if (drawer.classList.contains('open')) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  if (backdrop) {
    backdrop.addEventListener('click', closeDrawer);
  }

  const drawerLinks = drawer.querySelectorAll('a');
  drawerLinks.forEach(link => link.addEventListener('click', closeDrawer));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });
}

/**
 * Header background blur on scroll
 */
function initHeaderScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const handleScroll = () => {
    if (window.scrollY > 20) {
      navbar.style.borderBottomColor = 'rgba(255, 255, 255, 0.16)';
      navbar.style.background = 'rgba(8, 9, 12, 0.92)';
    } else {
      navbar.style.borderBottomColor = 'rgba(255, 255, 255, 0.08)';
      navbar.style.background = 'rgba(8, 9, 12, 0.8)';
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
}

/**
 * Intersection Observer for Animated Numbers
 */
function initAnimatedCounters() {
  const counters = document.querySelectorAll('.metric-value, .stat-number, .cs-result-metric');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateValue(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  counters.forEach(counter => observer.observe(counter));
}

function animateValue(element) {
  const rawText = element.textContent.trim();
  if (rawText.includes('–') || rawText.includes('-')) return;

  const match = rawText.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
  if (!match) return;

  const prefix = match[1];
  const targetNum = parseFloat(match[2]);
  const suffix = match[3];

  const duration = 1400;
  const startTime = performance.now();

  function updateCount(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeProgress = 1 - Math.pow(1 - progress, 3);
    const currentNum = Math.floor(easeProgress * targetNum);

    element.textContent = `${prefix}${currentNum}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(updateCount);
    } else {
      element.textContent = rawText;
    }
  }

  requestAnimationFrame(updateCount);
}

/**
 * Active Page Link Detector
 */
function initActiveNavLink() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link, .mobile-drawer a');

  navLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (!linkPath) return;

    if (
      currentPath.endsWith(linkPath) || 
      (linkPath === 'index.html' && (currentPath.endsWith('/') || currentPath === ''))
    ) {
      link.classList.add('active');
    }
  });
}

/**
 * Category Filter on work.html
 */
function initWorkFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.cs-card-apple');

  if (!filterBtns.length || !projectCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue || category.includes(filterValue)) {
          card.style.display = 'block';
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/**
 * Clipboard Email Copy
 */
function initEmailCopy() {
  const copyButtons = document.querySelectorAll('[data-copy-email]');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = btn.getAttribute('data-copy-email') || 'prachi.m.singh06@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        showToast('Email copied to clipboard: ' + email);
      }).catch(() => {
        window.location.href = `mailto:${email}`;
      });
    });
  });
}

/**
 * Apple Glass Toast Notification
 */
function showToast(message) {
  let toast = document.querySelector('.site-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'site-toast';
    toast.style.cssText = `
      position: fixed;
      bottom: 28px;
      right: 28px;
      background: rgba(18, 22, 32, 0.92);
      border: 1px solid rgba(255, 255, 255, 0.16);
      color: #FFFFFF;
      padding: 12px 24px;
      border-radius: 9999px;
      font-size: 0.875rem;
      font-weight: 600;
      box-shadow: 0 16px 40px rgba(0,0,0,0.6);
      backdrop-filter: blur(16px);
      z-index: 9999;
      opacity: 0;
      transform: translateY(12px);
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    `;
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(12px)';
  }, 2800);
}


/* ==========================================================================
   Interactive Growth Engineering Scripts (Calculator, Video, Lightbox)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initGrowthCalculator();
  initAiVideoShowcase();
  initImageLightbox();
});

/**
 * Interactive Growth & ROAS Calculator
 */
function initGrowthCalculator() {
  const spendSlider = document.getElementById('calc-spend');
  const convSlider = document.getElementById('calc-conv');
  const ltvSlider = document.getElementById('calc-ltv');

  const spendVal = document.getElementById('calc-spend-val');
  const convVal = document.getElementById('calc-conv-val');
  const ltvVal = document.getElementById('calc-ltv-val');

  const outputRev = document.getElementById('calc-output-rev');
  const outputRoi = document.getElementById('calc-output-roi');

  if (!spendSlider || !convSlider || !ltvSlider) return;

  function recalculate() {
    const spend = parseInt(spendSlider.value, 10);
    const convLift = parseInt(convSlider.value, 10);
    const ltv = parseInt(ltvSlider.value, 10);

    if (spendVal) spendVal.textContent = '₹' + spend.toLocaleString('en-IN');
    if (convVal) convVal.textContent = '+' + convLift + '%';
    if (ltvVal) ltvVal.textContent = '₹' + ltv.toLocaleString('en-IN');

    // Approximate conversion calculations
    const estimatedLeads = Math.round(spend / 400); // assume ₹400 CPL
    const incrementalConversions = Math.round(estimatedLeads * (convLift / 100) * 0.25);
    const netRevenueLift = incrementalConversions * ltv;
    const projectedRoas = ((netRevenueLift + spend) / spend).toFixed(1);

    if (outputRev) {
      if (netRevenueLift >= 10000000) {
        outputRev.textContent = '₹' + (netRevenueLift / 10000000).toFixed(2) + ' Cr';
      } else if (netRevenueLift >= 100000) {
        outputRev.textContent = '₹' + (netRevenueLift / 100000).toFixed(2) + ' Lakh';
      } else {
        outputRev.textContent = '₹' + netRevenueLift.toLocaleString('en-IN');
      }
    }

    if (outputRoi) {
      outputRoi.textContent = projectedRoas + 'x ROAS';
    }
  }

  spendSlider.addEventListener('input', recalculate);
  convSlider.addEventListener('input', recalculate);
  ltvSlider.addEventListener('input', recalculate);

  recalculate();
}


/**
 * AI Video Multi-Variant Interactive Showcase
 */
function initAiVideoShowcase() {
  const container = document.querySelector('.ai-video-player-container');
  if (!container) return;

  const tabs = container.querySelectorAll('.ai-video-tab-btn');
  const videoElem = container.querySelector('#ai-video-player');
  const iframeElem = container.querySelector('#ai-video-iframe');
  const titleElem = container.querySelector('.ai-video-title');
  const descElem = container.querySelector('.ai-video-desc');
  const toolElem = container.querySelector('#ai-spec-tool');
  const formatElem = container.querySelector('#ai-spec-format');
  const sizeElem = container.querySelector('#ai-spec-size');
  const runtimeElem = container.querySelector('#ai-spec-runtime');

  const videoData = {
    plant: {
      title: 'Plant Protein Commercial — High-Conversion Ad',
      desc: 'Generative AI commercial testing organic ingredients, smooth shaker pour dynamics, and clean lifestyle aesthetic.',
      videoSrc: 'assets/videos/plant-protein.mp4',
      driveId: '1m8_urNI-pduTVrj-jR111hU9tsxo7A7P',
      format: '16:9 Landscape (1080p)',
      filesize: '57.8 MB',
      tool: 'Runway Gen-2 + Premiere Pro',
      runtime: '0:32'
    },
    coffee: {
      title: 'Coffee Assignment — Sensory Brand Commercial',
      desc: 'Macro steam, espresso extraction physics, and artisanal morning rituals generated to maximize sensory engagement.',
      videoSrc: 'assets/videos/coffee-assignment.mp4',
      driveId: '1pYG1mV9oZJ2QUSZMI-pghewROr_dLye2',
      format: '16:9 Cinematic (1080p)',
      filesize: '60.4 MB',
      tool: 'Midjourney Prompt OS + Runway',
      runtime: '0:38'
    },
    rakhi: {
      title: 'Rakhi Festive Campaign — Emotional Family Narrative',
      desc: 'Festive sibling bond storytelling blending cultural sentiment with limited-edition holiday product gifting.',
      videoSrc: 'assets/videos/rakhi-video.mp4',
      driveId: '1oj0ZRExer4rKLipBxv-y3eZXRlRzeoBc',
      format: '9:16 Vertical Reel',
      filesize: '27.5 MB',
      tool: 'AI Storyboarding + Premiere Pro',
      runtime: '0:26'
    },
    personal: {
      title: 'Personal Brand Story — Founder Thought Leadership',
      desc: 'Executive brand video testing narrative pacing, confident camera tracking, and strategic consumer insights messaging.',
      videoSrc: 'assets/videos/personal-video.mp4',
      driveId: '1eqWZxgZvplIGG_yXQMUO796IMEebekpN',
      format: '16:9 Widescreen (1080p)',
      filesize: '62.7 MB',
      tool: 'GenAI Production Pipeline',
      runtime: '0:45'
    }
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const key = tab.getAttribute('data-ai-video');
      const data = videoData[key];
      if (!data) return;

      if (titleElem) titleElem.textContent = data.title;
      if (descElem) descElem.textContent = data.desc;
      if (toolElem) toolElem.textContent = data.tool;
      if (formatElem) formatElem.textContent = data.format;
      if (sizeElem) sizeElem.textContent = data.filesize;
      if (runtimeElem) runtimeElem.textContent = data.runtime;

      if (videoElem) {
        videoElem.src = data.videoSrc;
        videoElem.load();
        videoElem.play().catch(() => {});
      }
      if (iframeElem) {
        iframeElem.src = `https://drive.google.com/file/d/${data.driveId}/preview`;
      }
    });
  });
}

/**
 * High-Res Image Lightbox Modal
 */
function initImageLightbox() {
  let lightbox = document.getElementById('image-lightbox-modal');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.id = 'image-lightbox-modal';
    lightbox.className = 'image-lightbox';
    lightbox.innerHTML = `
      <div class="image-lightbox-dialog">
        <button class="image-lightbox-close" aria-label="Close image">&times;</button>
        <img class="image-lightbox-content" src="" alt="High-Res Ad Creative">
        <div class="image-lightbox-info">
          <div class="image-lightbox-title"></div>
          <div class="image-lightbox-desc"></div>
        </div>
      </div>
    `;
    document.body.appendChild(lightbox);
  }

  const lightboxImg = lightbox.querySelector('.image-lightbox-content');
  const lightboxTitle = lightbox.querySelector('.image-lightbox-title');
  const lightboxDesc = lightbox.querySelector('.image-lightbox-desc');
  const closeBtn = lightbox.querySelector('.image-lightbox-close');

  function openLightbox(src, title, desc) {
    if (!lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = title || 'High-Res Creative';
    if (lightboxTitle) lightboxTitle.textContent = title || 'Campaign Creative';
    if (lightboxDesc) lightboxDesc.textContent = desc || '';
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lightbox]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const src = el.getAttribute('data-lightbox-src') || el.getAttribute('src');
      const title = el.getAttribute('data-lightbox-title') || el.getAttribute('alt');
      const desc = el.getAttribute('data-lightbox-desc') || '';
      openLightbox(src, title, desc);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox();
  });
}


/* ==========================================================================
   Smooth Scroll Reveal & Interactive Video Hover Animations
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initVideoHoverPlayback();
});

/**
 * Staggered Scroll Reveal
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.pillar-card, .metric-card, .cs-card-apple, .vault-card, .repo-card, .device-macbook, .device-iphone');
  if (!revealElements.length) return;

  revealElements.forEach((el, index) => {
    el.classList.add('reveal-init');
    const delayIndex = (index % 4) + 1;
    el.classList.add(`reveal-delay-${delayIndex}`);
  });

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-visible');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/**
 * Interactive Video Card Hover Playback
 */
function initVideoHoverPlayback() {
  const videoCards = document.querySelectorAll('.vault-media-preview, .iphone-screen');
  videoCards.forEach(card => {
    const video = card.querySelector('video');
    if (!video) return;

    card.addEventListener('mouseenter', () => {
      video.play().catch(() => {});
    });

    card.addEventListener('mouseleave', () => {
      if (!video.hasAttribute('controls') || video.paused) {
        video.pause();
      }
    });
  });
}

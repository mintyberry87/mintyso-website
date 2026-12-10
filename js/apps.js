/**
 * MINTYSO LLC — Site Configuration & Interactive Portfolio Logic
 *
 * HOW TO UPDATE YOUR APPS:
 * Edit the `MINTYSO_CONFIG.apps` array below to swap in your real app names,
 * descriptions, screenshots (drop files in /assets/), promo video URLs (.mp4 or YouTube embed),
 * and App Store / Google Play links.
 */

const MINTYSO_CONFIG = {
  companyName: 'MINTYSO LLC',
  supportEmail: 'admin@mintyso.com',
  privacyEmail: 'admin@mintyso.com',
  apps: [
    {
      id: 'focus-studio',
      name: 'Minty Focus',
      tagline: 'Minimalist deep-work timer and daily habit tracker built for distraction-free routines.',
      category: 'Productivity',
      platforms: ['iOS', 'iPadOS'],
      status: 'Coming to App Store',
      version: '1.0',
      cloudSync: 'Apple iCloud & Google Backup',
      monetization: 'Free (Ad-Supported via AdMob)',
      appStoreUrl: '#support',
      coverImage: 'assets/app-1.jpg',
      screenshots: [
        {
          src: 'assets/app-1.jpg',
          caption: 'Deep-work session timer with daily habit check-ins'
        },
        {
          src: 'assets/app-3.jpg',
          caption: 'Automatic iCloud and Google save sync across your devices'
        }
      ],
      // To enable a demo video, set type to 'mp4' (e.g. 'assets/focus-demo.mp4')
      // or 'youtube' (e.g. 'https://www.youtube.com/embed/YOUR_VIDEO_ID')
      video: {
        type: 'none',
        src: '',
        caption: 'App preview video coming soon — drop an .mp4 file into assets/ or add a YouTube embed URL in js/apps.js.'
      },
      highlights: [
        'Distraction-free focus timers and streak tracking',
        'Automatic cloud save uploads via Apple iCloud & Google',
        'Lightweight, native performance on iPhone and iPad'
      ]
    },
    {
      id: 'tile-shift',
      name: 'TileShift Arcade',
      tagline: 'Tactile geometric puzzle game with daily challenges, offline play, and cross-device cloud saves.',
      category: 'Games & Puzzles',
      platforms: ['iOS', 'Android'],
      status: 'In Active Development',
      version: '1.0',
      cloudSync: 'Apple iCloud & Google Backup',
      monetization: 'Free (Google AdMob)',
      appStoreUrl: '#support',
      coverImage: 'assets/app-2.jpg',
      screenshots: [
        {
          src: 'assets/app-2.jpg',
          caption: 'Clean geometric puzzle board with high-contrast tiles and crisp haptics'
        },
        {
          src: 'assets/app-1.jpg',
          caption: 'Quick session design built for one-handed mobile play'
        }
      ],
      video: {
        type: 'none',
        src: '',
        caption: 'Gameplay trailer slot ready — add your recorded iOS screen capture (.mp4) or YouTube link in js/apps.js.'
      },
      highlights: [
        'Fast geometric puzzle mechanics with handcrafted levels',
        'Cloud progress backups via iCloud & Google so saves never get lost',
        'Play offline anywhere with optional rewarded video bonuses'
      ]
    },
    {
      id: 'cloud-vault',
      name: 'Minty Vault',
      tagline: 'Fast cross-device notes, voice memos, and personal media organizer backed by your own cloud.',
      category: 'Utilities',
      platforms: ['iOS', 'iPadOS', 'Android'],
      status: 'Coming Soon',
      version: '1.0',
      cloudSync: 'Apple iCloud & Google Drive',
      monetization: 'Free (Ad-Supported)',
      appStoreUrl: '#support',
      coverImage: 'assets/app-3.jpg',
      screenshots: [
        {
          src: 'assets/app-3.jpg',
          caption: 'Seamless iPhone and iPad layout synced directly with iCloud'
        },
        {
          src: 'assets/app-1.jpg',
          caption: 'Clean dark and light visual language designed for clarity'
        }
      ],
      video: {
        type: 'none',
        src: '',
        caption: 'Product walkthrough video slot ready — drop your demo video into assets/ and update js/apps.js.'
      },
      highlights: [
        'Instant sync between iPhone, iPad, and Android devices',
        'User-owned backups via Apple iCloud and Google cloud storage',
        'Quick capture for notes, images, documents, and voice memos'
      ]
    }
  ]
};

(function initMintysoSite() {
  /* ------------------------------------------------------------------------
     1. Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  const menuBtn = document.getElementById('mobile-menu-btn');
  const primaryNav = document.getElementById('primary-nav');

  if (menuBtn && primaryNav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Portfolio Grid Rendering & Platform Filtering
     ------------------------------------------------------------------------ */
  const appsGrid = document.getElementById('apps-grid');
  const filterButtons = document.querySelectorAll('[data-platform-filter]');

  function renderApps(platformFilter = 'all') {
    if (!appsGrid) return;

    const filtered =
      platformFilter === 'all'
        ? MINTYSO_CONFIG.apps
        : MINTYSO_CONFIG.apps.filter((app) =>
            app.platforms.some((p) => p.toLowerCase() === platformFilter.toLowerCase())
          );

    appsGrid.innerHTML = filtered
      .map(
        (app) => `
      <article class="app-card" data-app-id="${app.id}">
        <div class="app-card-media">
          <img src="${app.coverImage}" alt="${app.name} mobile app showcase" loading="lazy" />
          <div class="app-media-badges">
            <span class="badge-surface">${app.platforms.join(' · ')}</span>
            <span class="badge-status">${app.status}</span>
          </div>
        </div>
        <div class="app-card-body">
          <span class="app-category">${app.category}</span>
          <h3 class="app-name">${app.name}</h3>
          <p class="app-summary">${app.tagline}</p>
          <ul class="app-highlights">
            ${app.highlights.map((item) => `<li>${item}</li>`).join('')}
          </ul>
          <div class="app-card-footer">
            <span class="app-media-hint">${app.screenshots.length} shots · Video slot</span>
            <button
              type="button"
              class="btn btn-primary btn-sm"
              data-open-app="${app.id}"
            >
              Preview Media
            </button>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    appsGrid.querySelectorAll('[data-open-app]').forEach((btn) => {
      btn.addEventListener('click', () => openAppModal(btn.getAttribute('data-open-app')));
    });
  }

  if (appsGrid) {
    renderApps('all');
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        renderApps(btn.getAttribute('data-platform-filter'));
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Interactive Media Modal (Screenshots + Video Slot)
     ------------------------------------------------------------------------ */
  const modalBackdrop = document.getElementById('app-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalTitle = document.getElementById('modal-app-title');
  const modalCategory = document.getElementById('modal-app-category');
  const modalStage = document.getElementById('modal-stage');
  const modalThumbs = document.getElementById('modal-thumbs');
  const modalDesc = document.getElementById('modal-app-desc');
  const modalHighlights = document.getElementById('modal-app-highlights');
  const modalMeta = document.getElementById('modal-app-meta');
  const mediaTabs = document.querySelectorAll('[data-media-tab]');

  let currentApp = null;
  let currentTab = 'screenshots';
  let currentShotIndex = 0;

  function renderModalMedia() {
    if (!currentApp || !modalStage) return;

    mediaTabs.forEach((tab) => {
      tab.classList.toggle('is-active', tab.getAttribute('data-media-tab') === currentTab);
    });

    if (currentTab === 'screenshots') {
      const shot = currentApp.screenshots[currentShotIndex] || currentApp.screenshots[0];
      modalStage.innerHTML = `<img src="${shot.src}" alt="${shot.caption}" />`;
      if (modalThumbs) {
        modalThumbs.style.display = 'flex';
        modalThumbs.innerHTML = currentApp.screenshots
          .map(
            (item, idx) => `
          <button
            type="button"
            class="thumb-btn ${idx === currentShotIndex ? 'is-active' : ''}"
            data-thumb-idx="${idx}"
            aria-label="View screenshot ${idx + 1}"
          >
            <img src="${item.src}" alt="${item.caption}" />
          </button>
        `
          )
          .join('');

        modalThumbs.querySelectorAll('[data-thumb-idx]').forEach((thumb) => {
          thumb.addEventListener('click', () => {
            currentShotIndex = Number(thumb.getAttribute('data-thumb-idx'));
            renderModalMedia();
          });
        });
      }
    } else {
      if (modalThumbs) modalThumbs.style.display = 'none';
      const video = currentApp.video;
      if (video && video.type === 'mp4' && video.src) {
        modalStage.innerHTML = `
          <video controls playsinline preload="metadata">
            <source src="${video.src}" type="video/mp4" />
            Your browser does not support HTML5 video.
          </video>
        `;
      } else if (video && video.type === 'youtube' && video.src) {
        modalStage.innerHTML = `
          <iframe
            src="${video.src}"
            title="${currentApp.name} preview video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        `;
      } else {
        modalStage.innerHTML = `
          <div class="video-placeholder">
            <span class="tag-mono">PROMO VIDEO READY</span>
            <h3 style="margin: 14px 0 0; font-family: var(--font-display);">${currentApp.name} Preview Reel</h3>
            <p>${video ? video.caption : 'Demo video coming soon.'}</p>
          </div>
        `;
      }
    }
  }

  function openAppModal(appId) {
    const app = MINTYSO_CONFIG.apps.find((a) => a.id === appId);
    if (!app || !modalBackdrop) return;

    currentApp = app;
    currentTab = 'screenshots';
    currentShotIndex = 0;

    if (modalTitle) modalTitle.textContent = app.name;
    if (modalCategory) modalCategory.textContent = `${app.category} · ${app.platforms.join(', ')}`;
    if (modalDesc) modalDesc.textContent = app.tagline;
    if (modalHighlights) {
      modalHighlights.innerHTML = app.highlights.map((h) => `<li>${h}</li>`).join('');
    }
    if (modalMeta) {
      modalMeta.innerHTML = `
        <div><span>Developer</span><strong>${MINTYSO_CONFIG.companyName}</strong></div>
        <div><span>Status</span><strong>${app.status}</strong></div>
        <div><span>Cloud Backup</span><strong>${app.cloudSync}</strong></div>
        <div><span>Advertising</span><strong>${app.monetization}</strong></div>
      `;
    }

    renderModalMedia();
    modalBackdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeAppModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeAppModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeAppModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAppModal();
  });

  mediaTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      currentTab = tab.getAttribute('data-media-tab');
      renderModalMedia();
    });
  });

  // Hero featured preview button
  const heroPreviewBtn = document.getElementById('hero-preview-btn');
  if (heroPreviewBtn) {
    heroPreviewBtn.addEventListener('click', () => openAppModal(MINTYSO_CONFIG.apps[0].id));
  }

  /* ------------------------------------------------------------------------
     4. FAQ Accordion
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(isOpen));
    });
  });

  /* ------------------------------------------------------------------------
     5. Zero-Backend Support Request Form (Opens Pre-filled Email Draft)
     ------------------------------------------------------------------------ */
  const supportForm = document.getElementById('support-form');
  const formStatus = document.getElementById('support-form-status');

  if (supportForm) {
    supportForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('support-name')?.value.trim() || '';
      const email = document.getElementById('support-email')?.value.trim() || '';
      const appName = document.getElementById('support-app')?.value || 'General Inquiry';
      const topic = document.getElementById('support-topic')?.value || 'Support';
      const message = document.getElementById('support-message')?.value.trim() || '';

      const subject = `[MINTYSO Support] ${appName} — ${topic}`;
      const body = [
        `Name: ${name}`,
        `Reply Email: ${email}`,
        `App: ${appName}`,
        `Topic: ${topic}`,
        '',
        'Message:',
        message
      ].join('\n');

      const mailtoUrl = `mailto:${MINTYSO_CONFIG.supportEmail}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;

      if (formStatus) {
        formStatus.innerHTML = `Ready to send! Your email client should open a pre-filled message to <strong>${MINTYSO_CONFIG.supportEmail}</strong>. If it did not open automatically, email us directly at <a href="${mailtoUrl}" style="text-decoration: underline;">${MINTYSO_CONFIG.supportEmail}</a>.`;
        formStatus.classList.add('is-visible');
      }

      window.location.href = mailtoUrl;
    });
  }
})();

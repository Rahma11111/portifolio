(() => {
  'use strict';

  const PROJECTS = {
    'misk-dashboard': {
      period: '08/2026 – 10/2026',
      title: 'Misk Integration Dashboard',
      role: 'Frontend Developer',
      summary:
        'Built a dual-portal (client and admin) IT services platform with CRM, support ticketing, invoicing, payments, and email marketing modules.',
      points: [
        'Implemented RBAC, middleware-based route protection, and authentication flows with OTP verification and password recovery.',
        'Designed a feature-based architecture using reusable components, Zustand for client state, and TanStack React Query for server state.',
        'Delivered bilingual English/Arabic support with dynamic RTL/LTR layouts.',
      ],
      tags: ['Next.js (App Router)', 'React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'TanStack React Query'],
      image: 'assets/misk-dashboard.jpg',
      alt: 'Misk Integration Dashboard UI',
      links: [],
    },
    'misk-website': {
      period: '06/2026 – 08/2026',
      title: 'Misk Corporate Website',
      role: 'Frontend Developer',
      summary:
        'Developed a bilingual corporate website with Next.js App Router, integrating REST APIs to render dynamic project, blog, and career pages.',
      points: [
        'Implemented Arabic/English routing with automatic RTL/LTR adaptation and shared i18n utilities.',
        'Applied technical SEO: localized metadata, dynamic XML sitemaps, and robots.txt configuration.',
        'Built a responsive, animated UI with Tailwind CSS 4, Bootstrap 5, and Framer Motion.',
      ],
      tags: ['Next.js', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Bootstrap 5', 'Framer Motion'],
      image: 'assets/misk-website.jpg',
      alt: 'Misk Corporate Website UI',
      links: [{ label: 'Visit Live Demo', url: 'https://new.misk.com.eg/' }],
    },
    'portfolio-cms': {
      period: '01/2026 – 02/2026',
      title: 'Personal Portfolio Platform (Website + CMS)',
      role: 'Frontend & CMS Engineer',
      summary:
        'Built an end-to-end portfolio and consulting platform: a bilingual (Arabic/English) public website and a secure admin CMS, with locale-based routing, RTL/LTR support, and light/dark theming.',
      points: [
        'Developed an API-driven blog (ISR) and a "Let\'s Talk" booking system with availability, scheduling, and online payment.',
        'Implemented SEO essentials (dynamic sitemap, robots.txt, JSON-LD, OpenGraph, localized metadata) and configured static export for cPanel hosting.',
        'Designed an admin dashboard with live KPI statistics and CRUD management for all site content.',
        'Built a Tiptap rich-text blog editor with draft/publish workflow, scheduling, and image uploads, plus a consultation inbox and newsletter subscriber manager.',
        'Secured the CMS with token-based authentication and route-level access control, with a responsive admin shell (collapsible sidebar, mobile drawer, global search).',
      ],
      tags: ['Next.js', 'React', 'TypeScript', 'TanStack Start', 'TanStack Router', 'Tailwind CSS 4', 'shadcn/ui', 'Radix UI', 'Tiptap', 'react-hook-form', 'Zod'],
      image: 'assets/personal-blog.jpg',
      alt: 'Personal Portfolio and Blog CMS UI',
      links: [{ label: 'Visit Live Demo', url: 'https://ryad.eng-prof.com/' }],
    },
    gearup: {
      period: '10/2025 – 05/2026',
      title: 'GearUp – AI-Powered Car Maintenance Platform',
      role: 'Graduation Project • Frontend Developer',
      summary:
        'Developed a web platform for car owners to manage vehicle maintenance, including appointment booking, mechanic search, spare parts ordering, and automated reminders.',
      points: [
        'Built role-based interactive dashboards and an AI chatbot interface for diagnosing issues via text or images.',
        'Collaborated with a cross-functional team using Git/GitHub and pull-request workflows.',
      ],
      tags: ['React', 'Next.js', '.NET', 'REST APIs', 'Git/GitHub'],
      image: 'assets/gearup.jpg',
      alt: 'GearUp AI Car Maintenance Platform UI',
      links: [{ label: 'Visit Live Demo', url: 'https://gear-up-blond-six.vercel.app/' }],
    },
    pharmalink: {
      period: '01/2025 – 05/2025',
      title: 'PharmaLink – Pharmaceutical Supply Platform',
      role: 'Frontend Developer',
      summary:
        'Developed a web platform that lets pharmacies search, filter, and order medications efficiently.',
      points: [
        'Built responsive dashboards for order management with timely notifications.',
        'Created reusable, maintainable UI components following UX/UI best practices.',
      ],
      tags: ['React', 'JavaScript', '.NET', 'Flutter', 'REST APIs'],
      image: 'assets/pharmalink.jpg',
      alt: 'PharmaLink Pharmaceutical Supply Platform UI',
      links: [{ label: 'View on GitHub', url: 'https://github.com/Rahma11111/pharmaLinkProject2' }],
    },
  };

  // Elements
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const scrollProgress = document.getElementById('scrollProgress');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const toastEl = document.getElementById('toast');
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  const printResumeBtn = document.getElementById('printResumeBtn');
  const currentYearEl = document.getElementById('currentYear');
  const windowTabs = document.querySelectorAll('.window-tab');
  const tabConfig = document.getElementById('tabConfig');
  const tabStack = document.getElementById('tabStack');
  const spotlightCards = document.querySelectorAll('.spotlight-card');
  const typedRoleEl = document.getElementById('typedRole');
  const typedTerminalEl = document.getElementById('typedTerminal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let toastTimer = null;

  // 0a. Live Typing Engine
  function startTypewriter(el, phrases, { typeMs = 62, eraseMs = 34, holdMs = 1750, pauseMs = 360 } = {}) {
    if (!el || !phrases.length) return;
    if (prefersReducedMotion) {
      el.textContent = phrases[0];
      return;
    }

    let phraseIdx = 0;
    let charIdx = phrases[0].length;
    let deleting = true;

    function tick() {
      const current = phrases[phraseIdx];
      if (!deleting) {
        charIdx += 1;
        el.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(tick, holdMs);
          return;
        }
        setTimeout(tick, typeMs);
      } else {
        charIdx -= 1;
        el.textContent = current.slice(0, Math.max(0, charIdx));
        if (charIdx <= 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          setTimeout(tick, pauseMs);
          return;
        }
        setTimeout(tick, eraseMs);
      }
    }

    el.textContent = phrases[0];
    setTimeout(tick, holdMs);
  }

  startTypewriter(typedRoleEl, [
    'React & Next.js Specialist.',
    'TypeScript Frontend Engineer.',
    'Bilingual RTL / LTR Architect.',
    'Scalable UI & CMS Builder.',
  ]);

  startTypewriter(
    typedTerminalEl,
    [
      'pnpm dev --next --typescript',
      'building bilingual RTL/LTR modules...',
      'shipping SEO-ready React 19 UIs',
      'status: open to frontend roles',
    ],
    { typeMs: 48, eraseMs: 26, holdMs: 1900, pauseMs: 320 }
  );

  // 0b. Animated Hero Metric Counters
  if (!prefersReducedMotion) {
    document.querySelectorAll('[data-count]').forEach((el) => {
      const target = parseFloat(el.dataset.count);
      const decimals = Number(el.dataset.decimals || 0);
      const suffix = el.dataset.suffix || '';
      const duration = 900;
      const start = performance.now();

      function step(now) {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = target * eased;
        el.textContent = `${decimals ? val.toFixed(decimals) : Math.round(val)}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
    });
  }

  // 0c. Hero Code Window Tabs
  windowTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      windowTabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle('active', isActive);
        t.setAttribute('aria-selected', String(isActive));
      });
      if (tabConfig && tabStack) {
        tabConfig.hidden = target !== 'config';
        tabStack.hidden = target !== 'stack';
      }
    });
  });

  // 0b. Spotlight Card Mouse Glow
  spotlightCards.forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  // 1. Theme Persistence
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    htmlEl.setAttribute('data-theme', savedTheme);
  }

  themeToggle?.addEventListener('click', () => {
    const nextTheme = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', nextTheme);
    localStorage.setItem('portfolio-theme', nextTheme);
  });

  // 2. Mobile Drawer
  function closeMobileDrawer() {
    if (!mobileDrawer || !mobileMenuBtn) return;
    mobileDrawer.hidden = true;
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  mobileMenuBtn?.addEventListener('click', () => {
    if (!mobileDrawer) return;
    const isHidden = mobileDrawer.hidden;
    mobileDrawer.hidden = !isHidden;
    mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
  });

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', closeMobileDrawer);
  });

  // 3. Scroll Progress & Scroll-Spy
  function handleScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;
    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    let currentSectionId = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (scrollTop >= top) {
        currentSectionId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const target = link.getAttribute('href')?.slice(1);
      link.classList.toggle('active', target === currentSectionId);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 4. IntersectionObserver Scroll Reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el, idx) => {
      el.style.transitionDelay = `${(idx % 3) * 65}ms`;
      observer.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 5. Project Filter
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });

      projectCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });

  // 6. Project Details Modal
  function openProjectModal(projectId) {
    const project = PROJECTS[projectId];
    if (!project || !modal) return;

    document.getElementById('modalPeriod').textContent = project.period;
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalRole').textContent = project.role;
    document.getElementById('modalSummary').textContent = project.summary;

    const mediaEl = document.getElementById('modalMedia');
    if (mediaEl) {
      mediaEl.innerHTML = '';
      if (project.image) {
        const img = document.createElement('img');
        img.src = project.image;
        img.alt = project.alt || project.title;
        mediaEl.appendChild(img);
        mediaEl.hidden = false;
      } else {
        mediaEl.hidden = true;
      }
    }

    const pointsEl = document.getElementById('modalPoints');
    pointsEl.innerHTML = '';
    project.points.forEach((point) => {
      const li = document.createElement('li');
      li.textContent = point;
      pointsEl.appendChild(li);
    });

    const tagsEl = document.getElementById('modalTags');
    tagsEl.innerHTML = '';
    project.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = tag;
      tagsEl.appendChild(span);
    });

    const actionsEl = document.getElementById('modalActions');
    actionsEl.innerHTML = '';
    project.links.forEach((item) => {
      const a = document.createElement('a');
      a.href = item.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = 'btn btn-primary btn-sm';
      a.textContent = item.label;
      actionsEl.appendChild(a);
    });

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose?.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.project-details-btn').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.dataset.project));
  });

  modalClose?.addEventListener('click', closeProjectModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeProjectModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      closeMobileDrawer();
    }
  });

  // 7. Toast & Copy Buttons
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied "${value}" to clipboard`);
      } catch {
        showToast('Copy unavailable in this browser context');
      }
    });
  });

  // 8. Print Resume
  printResumeBtn?.addEventListener('click', () => {
    window.print();
  });

  // 9. Contact Form Submission (mailto fallback + validation)
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    const email = document.getElementById('senderEmail').value.trim();
    const subject = document.getElementById('messageSubject').value.trim();
    const message = document.getElementById('messageBody').value.trim();

    if (!name || !email || !subject || !message) {
      formFeedback.textContent = 'Please fill in all fields before sending.';
      formFeedback.className = 'form-feedback is-error';
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      formFeedback.textContent = 'Please enter a valid email address.';
      formFeedback.className = 'form-feedback is-error';
      return;
    }

    const mailtoSubject = encodeURIComponent(`[Portfolio] ${subject}`);
    const mailtoBody = encodeURIComponent(
      `From: ${name} (${email})\n\n${message}`
    );

    formFeedback.textContent =
      'Message ready! Opening your email client to send directly to rwrwhsn11@gmail.com.';
    formFeedback.className = 'form-feedback is-success';
    showToast('Opening your email app...');

    window.location.href = `mailto:rwrwhsn11@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    contactForm.reset();
  });

  // 10. Footer Year
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }
})();

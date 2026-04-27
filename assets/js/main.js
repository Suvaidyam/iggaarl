// Natural Farming Website - Main JS

(function () {
  'use strict';

  // Preloader
  window.addEventListener('load', () => {
    const pre = document.getElementById('preloader');
    if (pre) {
      setTimeout(() => pre.classList.add('hidden'), 400);
    }
  });

  // Scroll-to-top
  const scrollBtn = document.getElementById('scrollTop');
  if (scrollBtn) {
    window.addEventListener('scroll', () => {
      scrollBtn.classList.toggle('show', window.scrollY > 300);
    });
    scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // AOS Init
  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 700, easing: 'ease-in-out', once: true, offset: 60 });
  }

  // Mobile nav toggle
  const menuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuClose = document.getElementById('menuClose');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => mobileMenu.classList.add('open'));
    if (menuClose) menuClose.addEventListener('click', () => mobileMenu.classList.remove('open'));
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));
  }

  // Counter animation (stats)
  function animateCounters() {
    document.querySelectorAll('[data-count]').forEach(el => {
      const target = parseInt(el.dataset.count, 10);
      const duration = 1800;
      const step = Math.ceil(target / (duration / 16));
      let current = 0;
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current.toLocaleString() + (el.dataset.suffix || '');
        if (current >= target) clearInterval(timer);
      }, 16);
    });
  }

  // Trigger counters when stats section is visible
  const statsSection = document.querySelector('.stats-section');
  if (statsSection && 'IntersectionObserver' in window) {
    let fired = false;
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !fired) { fired = true; animateCounters(); }
    }, { threshold: 0.3 });
    obs.observe(statsSection);
  }

  // Gallery filter
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const filter = this.dataset.filter;
      document.querySelectorAll('.gallery-item').forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Read More toggle
  document.querySelectorAll('.readMore-text').forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const parent = this.closest('.read-more')?.previousElementSibling;
      if (parent && parent.classList.contains('read-more-content')) {
        parent.style.display = parent.style.display === 'none' ? '' : 'none';
        this.textContent = parent.style.display === 'none' ? 'Read More' : 'Read Less';
      }
    });
  });

  // Navbar active link on scroll
  const navLinks = document.querySelectorAll('.main-nav .nav-link[href^="#"]');
  if (navLinks.length) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      document.querySelectorAll('section[id]').forEach(section => {
        if (scrollY >= section.offsetTop - 140) {
          navLinks.forEach(l => l.classList.remove('active'));
          const active = document.querySelector(`.main-nav .nav-link[href="#${section.id}"]`);
          if (active) active.classList.add('active');
        }
      });
    });
  }

  // Tab switching (library tabs)
  document.querySelectorAll('[data-tab]').forEach(btn => {
    btn.addEventListener('click', function () {
      const target = this.dataset.tab;
      document.querySelectorAll('[data-tab-panel]').forEach(p => p.classList.remove('active'));
      document.querySelectorAll('[data-tab]').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const panel = document.querySelector(`[data-tab-panel="${target}"]`);
      if (panel) panel.classList.add('active');
    });
  });

  // Announcements dropdown
  const announcementBtn = document.getElementById('announcementBtn');
  const announcementMenu = document.getElementById('announcementMenu');
  if (announcementBtn && announcementMenu) {
    announcementBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      announcementMenu.classList.toggle('show');
    });
    document.addEventListener('click', () => announcementMenu.classList.remove('show'));
  }

})();

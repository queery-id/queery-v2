/**
 * Queery.my.id V2 - Main JavaScript
 * Handles navigation, mobile menu, and interactive elements
 */

// Mobile Menu Toggle
class MobileMenu {
  constructor() {
    this.menuBtn = document.querySelector('.mobile-menu-btn');
    this.menu = document.querySelector('.mobile-menu');
    this.mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    this.isOpen = false;

    this.init();
  }

  init() {
    if (!this.menuBtn || !this.menu) return;

    this.menuBtn.addEventListener('click', () => this.toggle());

    // Close menu when clicking on a link
    this.mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => this.close());
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (this.isOpen &&
        !this.menu.contains(e.target) &&
        !this.menuBtn.contains(e.target)) {
        this.close();
      }
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen) {
        this.close();
      }
    });
  }

  toggle() {
    this.isOpen ? this.close() : this.open();
  }

  open() {
    this.isOpen = true;
    this.menu.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.isOpen = false;
    this.menu.classList.remove('is-open');
    document.body.style.overflow = '';
  }
}

// Active Navigation Link
class ActiveNav {
  constructor() {
    this.currentPage = window.location.pathname.split('/').pop() || 'index.html';
    this.navLinks = document.querySelectorAll('.nav-link');
    this.mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    this.init();
  }

  init() {
    this.setActive(this.navLinks);
    this.setActive(this.mobileNavLinks);
  }

  setActive(links) {
    links.forEach(link => {
      const href = link.getAttribute('href');
      if (href === this.currentPage ||
        (this.currentPage === '' && href === 'index.html') ||
        (this.currentPage === 'index.html' && href === 'index.html')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }
}

// Smooth Scroll for Anchor Links
class SmoothScroll {
  constructor() {
    this.init();
  }

  init() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }
}

// Scroll Animations
class ScrollAnimation {
  constructor() {
    this.elements = document.querySelectorAll('.fade-up, .fade-in, .slide-in-left, .slide-in-right');
    this.init();
  }

  init() {
    if (!('IntersectionObserver' in window)) {
      this.elements.forEach(el => el.classList.add('animate'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: '0px',
      threshold: 0.15
    });

    this.elements.forEach(el => observer.observe(el));
  }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  new MobileMenu();
  new ActiveNav();
  new SmoothScroll();
  new ScrollAnimation();
});

// Prevent flash of unstyled content
document.documentElement.classList.add('js-loaded');

// MARVEXA interactivity: mobile nav, smooth scroll, basic form validation

document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const header = document.querySelector('.site-header');
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.nav-menu a[href^="#"]'));

  // Hamburger menu toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close on link click (mobile)
    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('open')) {
          navMenu.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // Smooth scroll with offset for sticky header
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId && targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const headerHeight = header ? header.offsetHeight : 0;
          const elementTop = target.getBoundingClientRect().top + window.scrollY;
          const offsetTop = elementTop - (headerHeight + 8);
          window.scrollTo({ top: offsetTop, behavior: 'smooth' });
        }
      }
    });
  });

  // Header scroll state
  const onScrollHeader = () => {
    const scrolled = window.scrollY > 8;
    header && header.classList.toggle('scrolled', scrolled);
  };
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  // Active nav highlighting
  const setActiveLink = () => {
    let currentId = '';
    const offset = (header ? header.offsetHeight : 0) + 20;
    sections.forEach((sec) => {
      const top = sec.offsetTop - offset;
      if (window.scrollY >= top) currentId = sec.id;
    });
    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      const isActive = href === `#${currentId}`;
      link.classList.toggle('active', isActive);
    });
  };
  setActiveLink();
  window.addEventListener('scroll', setActiveLink, { passive: true });

  // Reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach((el) => io.observe(el));
  // Form validation
  const form = document.getElementById('contactForm');
  if (form) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');

    function isValidEmail(value) {
      // Simple email pattern for basic validation
      return /.+@.+\..+/.test(String(value).toLowerCase());
    }

    function setError(el, msg) {
      const errorEl = el === nameInput ? nameError : el === emailInput ? emailError : messageError;
      if (errorEl) errorEl.textContent = msg;
      el.setAttribute('aria-invalid', 'true');
    }

    function clearError(el) {
      const errorEl = el === nameInput ? nameError : el === emailInput ? emailError : messageError;
      if (errorEl) errorEl.textContent = '';
      el.removeAttribute('aria-invalid');
    }

    form.addEventListener('submit', (e) => {
      let hasError = false;

      // Name
      if (!nameInput.value.trim()) {
        setError(nameInput, 'Please enter your name.');
        hasError = true;
      } else {
        clearError(nameInput);
      }

      // Email
      if (!emailInput.value.trim()) {
        setError(emailInput, 'Please enter your email.');
        hasError = true;
      } else if (!isValidEmail(emailInput.value)) {
        setError(emailInput, 'Please enter a valid email address.');
        hasError = true;
      } else {
        clearError(emailInput);
      }

      // Message
      if (!messageInput.value.trim()) {
        setError(messageInput, 'Please enter a message.');
        hasError = true;
      } else {
        clearError(messageInput);
      }

      if (hasError) {
        e.preventDefault();
        return;
      }

      // Simulate submission (no backend). Show success and reset.
      e.preventDefault();
      alert('Thank you! Your message has been sent.');
      form.reset();
      [nameInput, emailInput, messageInput].forEach(clearError);
    });
  }
});



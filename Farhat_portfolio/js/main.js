/* ===================================================================
   Farhat Tyagi — main.js
   Handles: navbar scroll state, mobile menu, smooth active-link,
            scroll reveal, contact form validation + mailto fallback.
=================================================================== */
(function () {
  'use strict';

  /* ---------- Current year in footer ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Navbar scroll state ---------- */
  var navbar = document.getElementById('navbar');
  var onScroll = function () {
    if (window.scrollY > 30) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('navLinks');
  var toggleMenu = function (open) {
    var isOpen = typeof open === 'boolean' ? open : !navLinks.classList.contains('open');
    navLinks.classList.toggle('open', isOpen);
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen && window.innerWidth <= 720 ? 'hidden' : '';
  };
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () { toggleMenu(); });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { toggleMenu(false); });
    });
    // Close on resize to desktop
    window.addEventListener('resize', function () {
      if (window.innerWidth > 720) toggleMenu(false);
    });
    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) toggleMenu(false);
    });
  }

  /* ---------- Active link on scroll (scroll spy) ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll('section[id]'));
  var navAnchors = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
  var spy = function () {
    var pos = window.scrollY + 120;
    var current = sections
      .filter(function (s) { return s.offsetTop <= pos; })
      .pop();
    if (!current) return;
    var id = current.id;
    navAnchors.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + id);
    });
  };
  spy();
  window.addEventListener('scroll', spy, { passive: true });

  /* ---------- Scroll reveal (IntersectionObserver) ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          // small stagger for grouped items
          setTimeout(function () { entry.target.classList.add('visible'); }, i * 60);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---------- Contact form validation + mailto fallback ---------- */
  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');
  if (form) {
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    var setInvalid = function (field, invalid) {
      field.closest('.field').classList.toggle('invalid', invalid);
    };

    var validate = function () {
      var name = form.name;
      var email = form.email;
      var message = form.message;
      var ok = true;

      if (!name.value.trim()) { setInvalid(name, true); ok = false; } else setInvalid(name, false);
      if (!EMAIL_RE.test(email.value.trim())) { setInvalid(email, true); ok = false; } else setInvalid(email, false);
      if (!message.value.trim()) { setInvalid(message, true); ok = false; } else setInvalid(message, false);

      return ok;
    };

    // Clear invalid state as the user types
    ['name', 'email', 'message'].forEach(function (n) {
      if (form[n]) form[n].addEventListener('input', function () { setInvalid(form[n], false); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      note.className = 'form-note';
      note.textContent = '';

      if (!validate()) {
        note.classList.add('error');
        note.textContent = 'Please fill in your name, a valid email, and a message.';
        return;
      }

      var name = encodeURIComponent(form.name.value.trim());
      var email = encodeURIComponent(form.email.value.trim());
      var service = encodeURIComponent(form.service.value || 'Not specified');
      var message = encodeURIComponent(form.message.value.trim());
      var subject = encodeURIComponent('Project enquiry from ' + form.name.value.trim());
      var body = encodeURIComponent(
        'Name: ' + form.name.value.trim() + '\n' +
        'Email: ' + form.email.value.trim() + '\n' +
        'Service: ' + (form.service.value || 'Not specified') + '\n\n' +
        form.message.value.trim()
      );

      // mailto fallback — opens the visitor's email client pre-filled.
      // To capture real submissions without opening a client, see README → "Going live with the form".
      window.location.href = 'mailto:Farhattyagi@gmail.com?subject=' + subject + '&body=' + body;

      note.classList.add('success');
      note.textContent = 'Thanks! Your email app should now open with the details pre-filled.';
      form.reset();
      // keep variables referenced (defensive)
      void name; void email; void service; void message;
    });
  }
})();

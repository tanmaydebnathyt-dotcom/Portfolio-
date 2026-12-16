// Aurora International School — demo site behaviour (no backend, no data is sent anywhere)
(function () {
  'use strict';

  // Mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.getElementById('primary-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      menu.classList.toggle('open', !open);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        toggle.click(); toggle.focus();
      }
    });
  }

  // Photo fallback: if a stock image file is not yet in assets/images, show a labelled slot instead of a broken icon
  document.querySelectorAll('.photo img').forEach(function (img) {
    var mark = function () { img.parentElement.classList.add('missing'); };
    if (img.complete && img.naturalWidth === 0) mark();
    img.addEventListener('error', mark);
  });

  // Gallery filters
  var filters = document.querySelectorAll('.filter');
  var items = document.querySelectorAll('.gallery .photo');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-filter');
      filters.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      items.forEach(function (it) {
        it.hidden = !(cat === 'all' || it.getAttribute('data-cat') === cat);
      });
    });
  });

  // Lightbox
  var lb = document.getElementById('lightbox');
  if (lb) {
    var lbImg = lb.querySelector('img');
    var lbCap = lb.querySelector('figcaption');
    var lastFocus = null;
    items.forEach(function (it) {
      it.setAttribute('tabindex', '0');
      it.setAttribute('role', 'button');
      var open = function () {
        lastFocus = it;
        lbImg.src = it.querySelector('img').src;
        lbImg.alt = it.querySelector('img').alt;
        lbCap.textContent = it.getAttribute('data-caption') || '';
        lb.classList.add('open');
        lb.querySelector('.lb-close').focus();
      };
      it.addEventListener('click', open);
      it.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
    var close = function () { lb.classList.remove('open'); if (lastFocus) lastFocus.focus(); };
    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lb.classList.contains('open')) close(); });
  }

  // Forms: validation + demo submission (nothing is sent or stored)
  var rules = {
    name: { test: function (v) { return v.trim().length >= 2; }, msg: 'Please enter a name of at least 2 characters.' },
    email: { test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); }, msg: 'Please enter a valid email address.' },
    phone: { test: function (v) { return /^[+]?[0-9\s-]{10,15}$/.test(v.trim()); }, msg: 'Please enter a valid 10-digit phone number.' },
    required: { test: function (v) { return v.trim().length > 0; }, msg: 'This field is required.' },
    message: { test: function (v) { return v.trim().length >= 10; }, msg: 'Please write at least 10 characters.' }
  };

  document.querySelectorAll('form[data-demo-form]').forEach(function (form) {
    var status = form.querySelector('.form-status');
    form.setAttribute('novalidate', '');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null, ok = true;
      form.querySelectorAll('[data-rule]').forEach(function (input) {
        var wrap = input.closest('.field');
        var errEl = wrap.querySelector('.err');
        var keys = input.getAttribute('data-rule').split(' ');
        var msg = '';
        keys.forEach(function (k) {
          if (msg) return;
          var r = rules[k];
          if (!r.test(input.value)) msg = r.msg;
        });
        if (input.type === 'checkbox') {
          msg = input.checked ? '' : 'Please confirm this demonstration notice.';
        }
        errEl.textContent = msg;
        wrap.classList.toggle('invalid', !!msg);
        input.setAttribute('aria-invalid', String(!!msg));
        if (msg) { ok = false; if (!firstBad) firstBad = input; }
      });
      if (!ok) {
        status.className = 'form-status bad';
        status.textContent = 'Please correct the highlighted fields and try again.';
        firstBad.focus();
        return;
      }
      status.className = 'form-status ok';
      status.textContent = 'Thank you. This is a demonstration form, so nothing was sent or saved. In a live site, the school office would reply within two working days.';
      form.reset();
    });
  });

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();

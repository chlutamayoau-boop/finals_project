document.addEventListener('DOMContentLoaded', function () {

  /* ── 1. PRELOADER ── */
  var preloader = document.getElementById('preloader');

  window.addEventListener('load', function () {
    setTimeout(function () {
      preloader.classList.add('hide');
    }, 1200);
  });


  /* ── 2. MOBILE NAV TOGGLE ── */
  var hamburger = document.getElementById('hamburger');
  var navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', function () {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
    });
  });


  /* ── 3. NAVBAR SCROLL + ACTIVE LINK ── */
  var navbar   = document.getElementById('navbar');
  var sections = document.querySelectorAll('section[id]');
  var navItems = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', function () {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    setActive();
  });

  function setActive() {
    var current = '';
    sections.forEach(function (sec) {
      if (window.scrollY >= sec.offsetTop - 140) {
        current = sec.getAttribute('id');
      }
    });
    navItems.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }

  setActive();


  /* ── 4. SCROLL REVEAL + SKILL BARS ── */
  var revealEls = document.querySelectorAll('.reveal');

  var revealIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('show');

      entry.target.querySelectorAll('.sl-fill').forEach(function (bar) {
        setTimeout(function () {
          bar.style.transform = 'scaleX(' + bar.dataset.w + ')';
        }, 300);
      });

      revealIO.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  revealEls.forEach(function (el) { revealIO.observe(el); });


  /* ── 5. TYPED ROLE TEXT ── */
  var roles    = ['UI/UX Designer', 'Web Developer', 'HCI Enthusiast', 'Creative Coder'];
  var roleEl   = document.getElementById('roleText');
  var rIdx     = 0;
  var cIdx     = 0;
  var deleting = false;
  var delay    = 120;

  function typeRole() {
    var current = roles[rIdx];
    if (!deleting) {
      roleEl.textContent = current.substring(0, cIdx + 1);
      cIdx++;
      if (cIdx === current.length) {
        deleting = true;
        delay = 1800;
      } else {
        delay = 120;
      }
    } else {
      roleEl.textContent = current.substring(0, cIdx - 1);
      cIdx--;
      if (cIdx === 0) {
        deleting = false;
        rIdx = (rIdx + 1) % roles.length;
        delay = 400;
      } else {
        delay = 60;
      }
    }
    setTimeout(typeRole, delay);
  }

  setTimeout(typeRole, 1500);


  /* ── 6. NUMBER COUNTER ANIMATION ── */
  var counters = document.querySelectorAll('.c-num');
  var counted  = false;

  var counterIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting || counted) return;
      counted = true;

      counters.forEach(function (counter) {
        var target = parseInt(counter.getAttribute('data-target'), 10);
        var current = 0;
        var step = Math.ceil(target / 30);

        var timer = setInterval(function () {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          counter.textContent = current;
        }, 50);
      });

      counterIO.disconnect();
    });
  }, { threshold: 0.5 });

  var counterSection = document.querySelector('.counter-row');
  if (counterSection) counterIO.observe(counterSection);


  /* ── 7. CONTACT FORM ── */
  var form      = document.getElementById('contactForm');
  var submitBtn = document.getElementById('submitBtn');
  var successEl = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      setTimeout(function () {
        successEl.style.display = 'block';
        form.reset();
        submitBtn.textContent = 'Send Message ✉️';
        submitBtn.disabled = false;
        setTimeout(function () {
          successEl.style.display = 'none';
        }, 4000);
      }, 1200);
    });
  }


  /* ── 8. SMOOTH SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });


  /* ── 9. FOOTER YEAR ── */
  var footCopy = document.getElementById('footCopy');
  if (footCopy) {
    footCopy.textContent =
      'Copyright ' + new Date().getFullYear() +
      ' Zabat, Leonor — ITE 399 Final Project';
  }


  /* ── 10. STICKER PARALLAX ON MOUSE MOVE ── */
  document.addEventListener('mousemove', function (e) {
    var stickers = document.querySelectorAll('.sticker');
    var x = (e.clientX / window.innerWidth - 0.5) * 10;
    var y = (e.clientY / window.innerHeight - 0.5) * 10;

    stickers.forEach(function (s, i) {
      var factor = (i + 1) * 0.5;
      s.style.transform = 'translate(' + (x * factor) + 'px, ' + (y * factor) + 'px)';
    });
  });

});

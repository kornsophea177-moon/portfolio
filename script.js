(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');

  menuButton?.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.classList.toggle('active', isOpen);
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton?.classList.remove('active');
      menuButton?.setAttribute('aria-expanded', 'false');
      menuButton?.setAttribute('aria-label', 'Open navigation');
    });
  });

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Typewriter effect for the rotating role and the system console.
  function typeLoop(element, phrases, speed = 48, pause = 1250) {
    if (!element) return;
    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      if (prefersReducedMotion) {
        element.textContent = phrases[0];
        return;
      }
      const phrase = phrases[phraseIndex];
      charIndex += deleting ? -1 : 1;
      element.textContent = phrase.slice(0, Math.max(0, charIndex));

      let delay = deleting ? 25 : speed;
      if (!deleting && charIndex >= phrase.length) {
        deleting = true;
        delay = pause;
      } else if (deleting && charIndex <= 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 280;
      }
      window.setTimeout(tick, delay);
    };
    tick();
  }

  typeLoop(
    document.getElementById('rotating-role'),
    ['Product-minded engineer', 'Flutter & Dart specialist', 'Mobile app problem solver'],
    54,
    1450
  );

  typeLoop(
    document.getElementById('terminal-typed'),
    [
      'loading developer profile ........ OK',
      'modules: flutter / dart / android',
      'api connection: REST / JSON / READY',
      'mode: open to projects and opportunities'
    ],
    34,
    1900
  );

  document.getElementById('print-cv-btn')?.addEventListener('click', () => window.print());

  // Hero USER_PROFILE photo slideshow
  const slideshow = document.getElementById('profile-slideshow');
  if (slideshow) {
    const slides = Array.from(slideshow.querySelectorAll('.slide'));
    const dots = Array.from(slideshow.querySelectorAll('.slide-dot'));
    let activeSlide = 0;
    let slideTimer = null;

    const showSlide = (index) => {
      activeSlide = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle('is-active', i === activeSlide));
      dots.forEach((dot, i) => {
        const isCurrent = i === activeSlide;
        dot.classList.toggle('is-active', isCurrent);
        dot.setAttribute('aria-selected', String(isCurrent));
      });
    };

    const startTimer = () => {
      if (prefersReducedMotion || slides.length < 2) return;
      stopTimer();
      slideTimer = window.setInterval(() => showSlide(activeSlide + 1), 4000);
    };

    const stopTimer = () => {
      if (slideTimer) {
        window.clearInterval(slideTimer);
        slideTimer = null;
      }
    };

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        showSlide(Number(dot.dataset.slide || 0));
        startTimer();
      });
    });

    slideshow.addEventListener('mouseenter', stopTimer);
    slideshow.addEventListener('mouseleave', startTimer);
    startTimer();
  }

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  const form = document.getElementById('contact-form');
  const formNote = document.getElementById('form-note');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const type = String(formData.get('type') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const subject = encodeURIComponent(`${type} inquiry from ${name}`);
    const body = encodeURIComponent(`Hi Korn,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}\nProject type: ${type}`);
    window.location.href = `mailto:kornsophea91@gmail.com?subject=${subject}&body=${body}`;
    if (formNote) formNote.textContent = 'Your email application should open with the message prepared. Review it there and send when ready.';
  });
})();

(function () {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  const hasGsap = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';

  document.documentElement.classList.add('js-ready');

  function splitWords(element) {
    const words = element.textContent.trim().split(/\s+/);
    element.innerHTML = words.map((word) => `<span class="word-wrap"><span class="word-inner">${word}</span></span>`).join(' ');
  }

  function splitRevealWords(element) {
    const words = element.textContent.trim().split(/\s+/);
    element.innerHTML = words.map((word) => `<span class="word">${word}</span>`).join(' ');
  }

  function initMenu() {
    const toggle = $('[data-menu-toggle]');
    const nav = $('[data-nav]');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      document.body.classList.toggle('menu-open');
      toggle.setAttribute('aria-label', document.body.classList.contains('menu-open') ? 'Fechar menu' : 'Abrir menu');
    });

    $$('a', nav).forEach((link) => {
      link.addEventListener('click', () => document.body.classList.remove('menu-open'));
    });
  }

  function initCursor() {
    const dot = $('.cursor-dot');
    const ring = $('.cursor-ring');
    if (!dot || !ring || window.matchMedia('(max-width: 760px)').matches || !hasGsap) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

    window.addEventListener('mousemove', (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      gsap.to(dot, { x: mouseX, y: mouseY, duration: 0.08, ease: 'power3.out' });
      gsap.to(ring, { x: mouseX, y: mouseY, duration: 0.36, ease: 'power3.out' });
    });

    $$('a, button, .service-item, .work-card, .package-card').forEach((item) => {
      item.addEventListener('mouseenter', () => ring.classList.add('is-hover'));
      item.addEventListener('mouseleave', () => ring.classList.remove('is-hover'));
    });
  }

  function initMagneticButtons() {
    if (!hasGsap || window.matchMedia('(max-width: 760px)').matches) return;
    $$('.magnetic').forEach((button) => {
      button.addEventListener('mousemove', (event) => {
        const rect = button.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        gsap.to(button, { x: x * 0.18, y: y * 0.32, duration: 0.35, ease: 'power3.out' });
      });
      button.addEventListener('mouseleave', () => {
        gsap.to(button, { x: 0, y: 0, duration: 0.55, ease: 'elastic.out(1, .35)' });
      });
    });
  }

  function initCounters() {
    if (!hasGsap) {
      $$('[data-count]').forEach((el) => (el.textContent = el.dataset.count));
      return;
    }

    $$('[data-count]').forEach((counter) => {
      const target = Number(counter.dataset.count || 0);
      const state = { value: 0 };
      ScrollTrigger.create({
        trigger: counter,
        start: 'top 84%',
        once: true,
        onEnter: () => {
          gsap.to(state, {
            value: target,
            duration: 1.2,
            ease: 'power3.out',
            onUpdate: () => {
              counter.textContent = Math.round(state.value);
            },
          });
        },
      });
    });
  }

  function initHeaderTheme() {
    const header = $('[data-header]');
    if (!header || !hasGsap) return;

    $$('[data-theme]').forEach((section) => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 60px',
        end: 'bottom 60px',
        onEnter: () => header.classList.toggle('on-light', section.dataset.theme === 'light'),
        onEnterBack: () => header.classList.toggle('on-light', section.dataset.theme === 'light'),
      });
    });
  }

  function initAnimations() {
    if (!hasGsap) {
      $('.loader')?.remove();
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    $$('.split-title').forEach(splitWords);
    $$('.reveal-words').forEach(splitRevealWords);

    const loaderTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    loaderTl
      .from('.loader__label, .loader__small', { y: 26, opacity: 0, duration: 0.7, stagger: 0.06 })
      .from('.loader__word', { yPercent: 110, rotate: 4, duration: 1 }, 0.08)
      .from('.loader__line', { scaleX: 0, duration: 0.9 }, 0.2)
      .to('.loader__word', { yPercent: -105, rotate: -3, duration: 0.75, delay: 0.15 })
      .to('.loader', { yPercent: -100, duration: 1, ease: 'power4.inOut' }, '-=.35')
      .from('.site-header', { y: -80, opacity: 0, duration: 0.8 }, '-=.35')
      .from('.hero .word-inner', { yPercent: 115, rotate: 3, duration: 1.2, stagger: 0.055 }, '-=.55')
      .from('.hero__kicker, .hero__aside', { y: 40, opacity: 0, duration: 0.9, stagger: 0.08 }, '-=.8')
      .from('.hero__orb--one', { scale: 0, x: -120, duration: 1.1 }, '-=1')
      .from('.hero__orb--two', { scale: 0, rotate: 180, duration: 1.1 }, '-=.95');

    gsap.to('.progress-bar', {
      width: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,
      },
    });

    gsap.to('.hero__headline', {
      scale: 0.62,
      yPercent: -24,
      opacity: 0.18,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    gsap.to('.hero__type', {
      xPercent: -62,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    gsap.to('.hero__orb--one', {
      scale: 2.4,
      x: '42vw',
      y: '-20vh',
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    gsap.to('.hero__orb--two', {
      rotate: 360,
      y: '20vh',
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    $$('.reveal-text, .reveal-line').forEach((el) => {
      gsap.from(el, {
        y: 52,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 82%',
        },
      });
    });

    gsap.from('.manifesto__lead', {
      opacity: 0,
      y: 90,
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.manifesto__lead',
        start: 'top 80%',
      },
    });

    gsap.from('.manifesto__statement', {
      xPercent: -12,
      opacity: 0,
      duration: 1.2,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.manifesto__statement',
        start: 'top 80%',
      },
    });

    gsap.to('.red-ball', {
      scale: 1.7,
      rotate: 180,
      ease: 'none',
      scrollTrigger: {
        trigger: '.manifesto',
        start: 'top center',
        end: 'bottom top',
        scrub: true,
      },
    });

    if (!window.matchMedia('(max-width: 1100px)').matches) {
      const chapters = $$('.chapter');
      ScrollTrigger.create({
        trigger: '.bond',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4,
        onUpdate: (self) => {
          const index = Math.min(chapters.length - 1, Math.floor(self.progress * chapters.length));
          chapters.forEach((chapter, chapterIndex) => {
            chapter.classList.toggle('is-active', chapterIndex === index);
          });
        },
      });

      chapters.forEach((chapter, index) => {
        gsap.to(chapter, {
          opacity: index === 0 ? 1 : 0,
          ease: 'none',
        });
      });

      gsap.to('.bond__circle', {
        scale: 1.8,
        borderRadius: '28%',
        ease: 'none',
        scrollTrigger: {
          trigger: '.bond',
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });

      gsap.to('.bond__ring', {
        rotate: 360,
        scale: 1.22,
        ease: 'none',
        scrollTrigger: {
          trigger: '.bond',
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });

      gsap.to('.bond__tag--a', { x: 80, y: 40, ease: 'none', scrollTrigger: { trigger: '.bond', start: 'top top', end: 'bottom bottom', scrub: true } });
      gsap.to('.bond__tag--b', { x: -80, y: 80, ease: 'none', scrollTrigger: { trigger: '.bond', start: 'top top', end: 'bottom bottom', scrub: true } });
      gsap.to('.bond__tag--c', { x: 100, y: -60, ease: 'none', scrollTrigger: { trigger: '.bond', start: 'top top', end: 'bottom bottom', scrub: true } });
      gsap.to('.bond__tag--d', { x: -100, y: -30, ease: 'none', scrollTrigger: { trigger: '.bond', start: 'top top', end: 'bottom bottom', scrub: true } });
    }

    $$('.service-item').forEach((item, index) => {
      gsap.from(item, {
        xPercent: index % 2 === 0 ? -8 : 8,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 82%',
        },
      });
    });

    if (!window.matchMedia('(max-width: 1100px)').matches) {
      const track = $('.work-track');
      const work = $('.work');
      if (track && work) {
        const getDistance = () => -(track.scrollWidth - window.innerWidth + 120);
        gsap.to(track, {
          x: getDistance,
          ease: 'none',
          scrollTrigger: {
            trigger: work,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      }
    }

    $$('.work-card').forEach((card) => {
      gsap.from(card, {
        y: 80,
        rotate: 2,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 90%',
        },
      });

      card.addEventListener('mousemove', (event) => {
        if (window.matchMedia('(max-width: 760px)').matches) return;
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        gsap.to(card, { rotateY: x * 5, rotateX: y * -5, duration: 0.5, ease: 'power3.out' });
      });
      card.addEventListener('mouseleave', () => gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.7, ease: 'power3.out' }));
    });

    gsap.from('.clients__phrase span', {
      yPercent: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.12,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.clients__phrase',
        start: 'top 82%',
      },
    });

    gsap.from('.logo-cloud span', {
      opacity: 0,
      y: 30,
      stagger: 0.05,
      duration: 0.6,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.logo-cloud',
        start: 'top 82%',
      },
    });

    gsap.to('.about__text .word', {
      opacity: 1,
      y: 0,
      stagger: 0.045,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.about__text',
        start: 'top 72%',
        end: 'bottom 40%',
        scrub: 1,
      },
    });

    gsap.to('.process-line span', {
      width: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: '.process-timeline',
        start: 'top 70%',
        end: 'bottom 45%',
        scrub: true,
      },
    });

    $$('.process-step, .package-card').forEach((el, index) => {
      gsap.from(el, {
        y: 68,
        opacity: 0,
        duration: 0.85,
        delay: index * 0.03,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
        },
      });
    });

    gsap.from('.contact__title', {
      y: 90,
      opacity: 0,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.contact',
        start: 'top 76%',
      },
    });

    gsap.from('.contact__card', {
      scale: 0.88,
      rotate: -3,
      opacity: 0,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.contact__card',
        start: 'top 82%',
      },
    });

    initHeaderTheme();
    ScrollTrigger.refresh();
  }

  initMenu();
  initCursor();
  initMagneticButtons();
  initCounters();
  initAnimations();
})();

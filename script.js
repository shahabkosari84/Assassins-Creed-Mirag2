(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const themeIcon = toggle.querySelector('.theme-icon');
  const themeLabel = toggle.querySelector('.theme-label');
  const savedTheme = localStorage.getItem('mirage-theme');
  if (savedTheme) root.dataset.theme = savedTheme;
  const paintTheme = () => {
    const dark = root.dataset.theme === 'dark';
    themeIcon.textContent = dark ? '☾' : '☼';
    themeLabel.textContent = dark ? 'DARK MODE' : 'LIGHT MODE';
    document.querySelector('meta[name="theme-color"]').content = dark ? '#11120f' : '#f2eadb';
  };
  paintTheme();
  toggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('mirage-theme', root.dataset.theme);
    paintTheme();
  });

  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  const backTop = document.getElementById('backTop');
  const aura = document.querySelector('.cursor-aura');
  let scrollTick = false;
  const onScroll = () => {
    if (!scrollTick) {
      requestAnimationFrame(() => {
        backTop.classList.toggle('visible', window.scrollY > 600);
        const hero = document.querySelector('.hero-image');
        if (window.innerWidth > 640 && window.scrollY < window.innerHeight) {
          hero.style.transform = `translateY(${window.scrollY * .13}px)`;
        }
        scrollTick = false;
      });
      scrollTick = true;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  if (window.matchMedia('(pointer:fine)').matches) {
    window.addEventListener('pointermove', e => {
      aura.style.left = `${e.clientX}px`;
      aura.style.top = `${e.clientY}px`;
    }, { passive: true });
  } else aura.remove();
})();

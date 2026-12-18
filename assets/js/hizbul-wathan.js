    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const searchToggle = document.getElementById('searchToggle');
    const searchPanel = document.getElementById('searchPanel');
    const searchInput = document.getElementById('siteSearch');
    const searchable = [...document.querySelectorAll('[data-searchable]')];
    const backTop = document.getElementById('backTop');

    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.innerHTML = `<i class="icon-${isOpen ? 'x' : 'menu'}"></i>`;
    });
    navLinks.addEventListener('click', event => {
      if (event.target.closest('a')) {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.innerHTML = '<i class="icon-menu"></i>';
      }
    });
    searchToggle.addEventListener('click', () => {
      searchPanel.classList.toggle('open');
      if (searchPanel.classList.contains('open')) searchInput.focus();
      else searchInput.value = '';
      searchable.forEach(section => section.hidden = false);
    });
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.trim().toLocaleLowerCase('id');
      searchable.forEach(section => {
        const content = `${section.dataset.searchable} ${section.textContent}`.toLocaleLowerCase('id');
        section.hidden = query.length > 0 && !content.includes(query);
      });
    });
    document.getElementById('themeToggle').addEventListener('click', () => {
      document.body.classList.toggle('dark');
      const dark = document.body.classList.contains('dark');
      document.getElementById('themeToggle').innerHTML = `<i class="icon-${dark ? 'moon' : 'sun'}"></i>`;
      document.getElementById('themeToggle').setAttribute('aria-label', dark ? 'Ganti ke tema terang' : 'Ganti ke tema gelap');
    });
    window.addEventListener('scroll', () => backTop.classList.toggle('visible', window.scrollY > 420), { passive: true });
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.getElementById('year').textContent = new Date().getFullYear();

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

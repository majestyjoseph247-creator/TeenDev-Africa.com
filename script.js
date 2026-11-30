const toggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.nav-links');
    const themeSwitch = document.querySelector('.theme-switch');
    const themeLabel = document.querySelector('.theme-label');
    const savedTheme = localStorage.getItem('teendev-theme');
    if (savedTheme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    function syncThemeSwitch() {
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      themeSwitch.setAttribute('aria-pressed', String(dark));
      themeSwitch.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      themeLabel.textContent = dark ? 'Dark' : 'Light';
    }
    syncThemeSwitch();
    themeSwitch.addEventListener('click', () => {
      const dark = document.documentElement.getAttribute('data-theme') !== 'dark';
      if (dark) document.documentElement.setAttribute('data-theme', 'dark');
      else document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('teendev-theme', dark ? 'dark' : 'light');
      syncThemeSwitch();
    });
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? '×' : '☰';
    });
    document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = '☰';
    }));
    document.querySelectorAll('.faq-question').forEach(button => button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const isOpen = item.classList.toggle('open');
      button.setAttribute('aria-expanded', String(isOpen));
    }));
    document.getElementById('year').textContent = new Date().getFullYear();
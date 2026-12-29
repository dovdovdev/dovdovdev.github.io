{
  const nav = document.querySelector('.nav');
  const onScroll = () => nav && nav.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, {passive: true});
  onScroll();

  const year = String(new Date().getFullYear());
  document.querySelectorAll('.yr').forEach(el => { el.textContent = year; });

  document.querySelectorAll('.copy').forEach(btn => {
    btn.addEventListener('click', async () => {
      const mail = btn.closest('.mailbox')?.querySelector('.mail');
      if (!mail) return;
      try {
        await navigator.clipboard.writeText(mail.textContent.trim());
        btn.textContent = 'Copied';
      } catch (e) {
        const r = document.createRange();
        r.selectNodeContents(mail);
        const s = window.getSelection();
        s.removeAllRanges();
        s.addRange(r);
        btn.textContent = 'Selected, press copy';
      }
      setTimeout(() => { btn.textContent = 'Copy address'; }, 2200);
    });
  });
}
{
  const root = document.documentElement;
  const dark = window.matchMedia('(prefers-color-scheme: dark)');
  const current = () => root.dataset.theme || (dark.matches ? 'dark' : 'light');
  const label = btn => btn.setAttribute('aria-label', current() === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  document.querySelectorAll('.theme').forEach(btn => {
    label(btn);
    btn.addEventListener('click', () => {
      const next = current() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      document.querySelectorAll('.theme').forEach(label);
    });
  });
  dark.addEventListener('change', () => document.querySelectorAll('.theme').forEach(label));
}

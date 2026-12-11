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

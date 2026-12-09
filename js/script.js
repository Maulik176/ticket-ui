// Fit the phone frame to the window on desktop.
const device = document.getElementById('device');
function fit() {
  if (innerWidth <= 500) { device.style.transform = ''; return; }
  const s = Math.min(1, (innerHeight - 32) / 876, (innerWidth - 32) / 417);
  device.style.transform = `scale(${s})`;
}
addEventListener('resize', fit); fit();

// Collapsing header on the ticket page.
const sc = document.getElementById('ticketScroll');
const tbBg = document.getElementById('tbBg');
const tbTitle = document.getElementById('tbTitle');
const clamp = v => Math.max(0, Math.min(1, v));
function onScroll() {
  const y = sc.scrollTop;
  tbBg.style.opacity = clamp((y - 70) / 70);
  const t = clamp((y - 130) / 45);
  tbTitle.style.opacity = t;
  tbTitle.style.transform = `translateY(${(1 - t) * 6}px)`;
}
sc.addEventListener('scroll', onScroll, { passive: true }); onScroll();

// Screen navigation: ticket -> event -> poster viewer.
function go(view) {
  document.body.classList.toggle('at-event', view === 'event');
  document.body.classList.toggle('at-viewer', view === 'viewer');
}

// Thumbs up / down toggle.
function rate(btn) {
  const was = btn.classList.contains('on');
  btn.parentElement.querySelectorAll('.thumb-btn').forEach(b => b.classList.remove('on'));
  if (!was) btn.classList.add('on');
}

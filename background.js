chrome.action.onClicked.addListener((tab) =>
  chrome.scripting.executeScript({ target: { tabId: tab.id }, func: reel })
);

function reel() {
  if (window.__reel) return window.__reel.stop(); // click again to stop

  // Clean look for video: hide scrollbars and cursor, disable CSS smooth-scroll fights
  const style = document.createElement('style');
  style.textContent = `html,body{scrollbar-width:none!important;scroll-behavior:auto!important}
    ::-webkit-scrollbar{display:none!important}*{cursor:none!important}`;
  document.head.append(style);

  // Autoplay media, restart CSS/Web animations, load lazy images up front
  document.querySelectorAll('video').forEach((v) => { v.muted = true; v.loop = true; v.play().catch(() => {}); });
  document.getAnimations().forEach((a) => { try { a.currentTime = 0; a.play(); } catch {} });
  document.querySelectorAll('img[loading="lazy"]').forEach((i) => (i.loading = 'eager'));

  // Pick the real scroller (window, or the biggest scrollable container for app-style pages)
  const root = document.scrollingElement;
  const el = root.scrollHeight > innerHeight + 10 ? root :
    [...document.querySelectorAll('*')]
      .filter((e) => e.scrollHeight > e.clientHeight + 10 && /auto|scroll/.test(getComputedStyle(e).overflowY))
      .sort((a, b) => b.clientHeight - a.clientHeight)[0] || root;

  const from = el.scrollTop;
  const max = () => el.scrollHeight - el.clientHeight; // re-read each frame: pages grow as they load
  const duration = Math.min(Math.max(((max() - from) / 300) * 1000, 4000), 40000); // ~300px/s, 4–40s
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2); // easeInOutCubic
  let raf, t0;

  const step = (now) => {
    t0 ??= now;
    const t = Math.min((now - t0) / duration, 1);
    el.scrollTop = from + (max() - from) * ease(t);
    if (t < 1) raf = requestAnimationFrame(step);
    else setTimeout(stop, 1500); // hold on the final frame, then restore cursor
  };

  const onKey = (e) => e.key === 'Escape' && stop();
  function stop() {
    cancelAnimationFrame(raf);
    style.remove();
    removeEventListener('keydown', onKey);
    delete window.__reel;
  }

  addEventListener('keydown', onKey);
  window.__reel = { stop };
  setTimeout(() => (raf = requestAnimationFrame(step)), 800); // short beat to start recording on
}

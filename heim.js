/* Eigene Webseite: Startbild, Hinweis auf den Home-Bildschirm und Spielen ohne Internet */
(() => {
  const KEY = 'cheesyroll3d.heim.v1', APPLE = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  const installed = navigator.standalone === true || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;

  /* Offline-Speicher. Neue Fassungen werden beim Öffnen und bei jeder Rückkehr zum Spiel gesucht. */
  const mine = new URL(document.currentScript.src).searchParams.get('v');
  if ('serviceWorker' in navigator && isSecureContext) {
    const sw = navigator.serviceWorker, known = !!sw.controller;
    sw.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
      const look = () => { if (!document.hidden) reg.update().catch(() => {}); };
      look();
      document.addEventListener('visibilitychange', look);
    }).catch(() => {});
    // iOS hält das Spiel oft tagelang im Hintergrund offen. Ist inzwischen eine neue Fassung geladen, im Menü neu starten, nie mitten im Level.
    if (known) sw.addEventListener('controllerchange', async () => {
      if ((await caches.keys()).pop() === `cheesyroll-${mine}`) return;   // zuletzt angelegt = neueste Fassung
      const swap = () => { if (document.body.dataset.screen === 'menu') location.reload(); };
      new MutationObserver(swap).observe(document.body, { attributes: true, attributeFilter: ['data-screen'] });
      swap();
    });
  }

  /* Startbild für genau dieses iPhone, hoch und quer. Ohne Bild zeigt iOS beim Öffnen eine leere Fläche. */
  function startImages() {
    const icon = new Image();
    icon.onload = () => {
      const short = Math.min(screen.width, screen.height), long = Math.max(screen.width, screen.height), ratio = devicePixelRatio || 1;
      for (const [w, h, way] of [[short, long, 'portrait'], [long, short, 'landscape']]) {
        const c = document.createElement('canvas'), g = c.getContext('2d'), s = short * 0.3;
        c.width = w * ratio;
        c.height = h * ratio;
        g.scale(ratio, ratio);
        g.fillStyle = '#0c1728';
        g.fillRect(0, 0, w, h);
        g.save();
        g.beginPath();
        if (g.roundRect) g.roundRect((w - s) / 2, (h - s) / 2, s, s, s * 0.22); else g.rect((w - s) / 2, (h - s) / 2, s, s);
        g.clip();
        g.drawImage(icon, (w - s) / 2, (h - s) / 2, s, s);
        g.restore();
        const link = document.createElement('link');
        link.rel = 'apple-touch-startup-image';
        link.media = `screen and (device-width: ${short}px) and (device-height: ${long}px) and (-webkit-device-pixel-ratio: ${ratio}) and (orientation: ${way})`;
        link.href = c.toDataURL('image/png');
        document.head.append(link);
      }
    };
    icon.src = 'icon-512.png';
  }

  let seen = false;
  try { seen = !!localStorage.getItem(KEY); } catch (err) { /* ohne Speicher erscheint der Hinweis jedes Mal */ }

  /** install: Android bietet einen echten Installationsdialog an, auf dem iPhone geht es nur über das Teilen-Menü. */
  function tip(install) {
    if (installed || seen || document.getElementById('heim')) return;
    const el = document.createElement('aside');
    el.id = 'heim';
    el.setAttribute('aria-label', 'Randlos spielen');
    el.innerHTML = `<img src="icon-180.png" alt=""><div><b>Randlos spielen</b>${install ? 'Ohne Adressleiste, direkt vom Startbildschirm.'
      : 'Teilen <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M8 6.5 12 3l4 3.5M7 10H5v11h14V10h-2"/></svg> antippen (eventuell unter •••), dann „Zum Home-Bildschirm“.'}</div><button type="button" class="zu" aria-label="Hinweis schließen">OK</button>${install ? '<button type="button" class="ja">Installieren</button>' : ''}`;
    const close = () => { el.remove(); seen = true; try { localStorage.setItem(KEY, '1'); } catch (err) { /* egal */ } };
    el.querySelector('.zu').addEventListener('click', close);
    if (install) el.querySelector('.ja').addEventListener('click', () => { close(); install.prompt(); });
    document.body.append(el);
  }

  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); tip(e); });
  addEventListener('load', () => { if (APPLE && !installed) { startImages(); tip(null); } });
})();

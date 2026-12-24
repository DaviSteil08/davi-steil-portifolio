/* Página independente do estudo de caso (riseup.html). */
import { connectRiseUpContent, renderRiseUpContent } from './apps/riseup-content.js';
import { applyTheme, getTheme } from './core/preferences.js';
import { startClock } from './shell/clock.js';
import { copyEmail } from './shell/feedback.js';
import { createLightbox } from './shell/lightbox.js';
import { paintWallpaper } from './shell/wallpaper.js';
import { find } from './core/dom.js';

applyTheme(getTheme());
paintWallpaper(find('.wallpaper'));
startClock();

const lightbox = createLightbox();
const host = find('#riseupStandalone');
host.innerHTML = renderRiseUpContent({ standalone: true });
connectRiseUpContent(host, { copyEmail, openLightbox: lightbox.open });

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') lightbox.close();
});

document.documentElement.dataset.ready = 'true';

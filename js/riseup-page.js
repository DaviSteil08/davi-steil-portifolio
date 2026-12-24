/* Página independente do estudo de caso (riseup.html). */
import { connectRiseUpContent, renderRiseUpContent } from './apps/riseup-content.js';
import { applyTheme, getTheme } from './core/preferences.js';
import { startClock } from './shell/clock.js';
import { copyEmail } from './shell/feedback.js';
import { createLightbox } from './shell/lightbox.js';

applyTheme(getTheme());
startClock();

const lightbox = createLightbox();
const host = document.getElementById('riseupStandalone');
host.innerHTML = renderRiseUpContent({ standalone: true });
connectRiseUpContent(host, { copyEmail, openLightbox: lightbox.open });

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') lightbox.close();
});

/* Shared bottom-of-page contact section. Social accounts remain unlinked until confirmed. */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    if (document.querySelector('.site-socials')) return;
    var section = document.createElement('section');
    section.className = 'site-socials';
    section.setAttribute('aria-labelledby', 'site-socials-title');
    section.innerHTML = '<div class="site-socials-inner">' +
      '<div><p class="site-socials-kicker">STAY IN TOUCH</p><h2 id="site-socials-title">Our Socials</h2><p>Questions or ideas for Team HiFi? We would love to hear from you.</p></div>' +
      '<div class="site-socials-actions"><a class="social-pill contact-pill" href="https://forms.gle/Ao6K81wJy7AWZ5ac8" target="_blank" rel="noopener noreferrer">Contact us <span aria-hidden="true">↗</span></a>' +
      '<div class="social-platforms" aria-label="Social profiles coming soon">' +
      '<button class="social-pill" type="button" disabled aria-label="YouTube profile coming soon" title="YouTube profile coming soon"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21.6 7.3a2.7 2.7 0 0 0-1.9-1.9C18 5 12 5 12 5s-6 0-7.7.4a2.7 2.7 0 0 0-1.9 1.9C2 9 2 12 2 12s0 3 .4 4.7a2.7 2.7 0 0 0 1.9 1.9C6 19 12 19 12 19s6 0 7.7-.4a2.7 2.7 0 0 0 1.9-1.9C22 15 22 12 22 12s0-3-.4-4.7ZM10 15.3V8.7l5.7 3.3L10 15.3Z"/></svg>YouTube <small>soon</small></button>' +
      '<button class="social-pill" type="button" disabled aria-label="Instagram profile coming soon" title="Instagram profile coming soon"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2"/></svg>Instagram <small>soon</small></button>' +
      '<button class="social-pill" type="button" disabled aria-label="Threads profile coming soon" title="Threads profile coming soon"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M16.5 10.1c-.2-2.2-1.8-3.5-4.2-3.5-2.7 0-4.6 1.8-4.6 5.4 0 3.7 1.8 5.4 4.6 5.4 2.6 0 4.3-1.4 4.3-3.3 0-1.6-1.4-2.7-3.5-2.7-1.8 0-2.8.8-2.8 2.1 0 1.1.8 1.8 2 1.8 1.8 0 3-1.7 3-3.8 0-3.8-2.4-6.2-5.9-6.2-4.1 0-6.7 2.8-6.7 7.2 0 4.5 2.7 7.3 6.8 7.3 3.9 0 6.8-2.8 6.8-6.9 0-2.5-1.1-4.3-3.1-5.3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>Threads <small>soon</small></button>' +
      '</div></div><p class="site-socials-credit">Brought to you by PASUM students, Team HiFi.</p></div>';
    document.body.appendChild(section);
  });
})();

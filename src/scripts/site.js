// While the phone menu is open, the page behind must not scroll. This stops the
// scrolling itself: hiding the page's overflow made phones lay out the whole page again and pause.
let panel = null;
const holdPage = (e) => {
  if (panel === menu && getComputedStyle(menuButton).display === 'none') return; // window widened: normal menu
  if (panel.contains(e.target) && panel.scrollHeight > panel.clientHeight) return;
  if (e.cancelable) e.preventDefault();
};
const setPanel = (next) => {
  if (!!next !== !!panel) for (const type of ['wheel', 'touchmove']) document[next ? 'addEventListener' : 'removeEventListener'](type, holdPage, { passive: false });
  panel = next;
};

// The header gets lower once the page is scrolled (sizes in global.css)
const bar = document.querySelector('.bar');
const setBar = () => bar.classList.toggle('low', scrollY > 40);
setBar();
window.addEventListener('scroll', setBar, { passive: true });

// Phone menu
const menu = document.getElementById('menu');
const nav = document.querySelector('nav');
const menuButton = nav.querySelector('button');
// The pages in the menu are fetched when it opens, so a tapped page arrives almost at once.
let fetched = false;
const fetchPages = () => {
  if (fetched || navigator.connection?.saveData) return;
  fetched = true;
  for (const a of menu.querySelectorAll('a:not([download])')) {
    if (a.pathname === location.pathname) continue;
    const hint = document.createElement('link');
    hint.rel = 'prefetch';
    hint.href = a.href;
    document.head.append(hint);
  }
};
const root = document.documentElement;
const setMenu = (open) => {
  if (open) {
    fetchPages();
    root.classList.add('glass'); // the header's part in the page change would switch off the panel's blur
  }
  nav.classList.toggle('open', open);
  root.classList.toggle('menu-open', open); // dims the page behind
  if (open !== (panel === menu)) setPanel(open ? menu : null);
  menuButton.setAttribute('aria-expanded', open);
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
};
menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
// A tapped page is highlighted at once and the menu stays open until that page arrives.
// Closing it first showed the old page again while a phone was still loading the new one.
const here = menu.querySelector('[aria-current]');
const hereValue = here?.getAttribute('aria-current');
const mark = (link, value) => {
  menu.querySelector('[aria-current]')?.removeAttribute('aria-current');
  link?.setAttribute('aria-current', value);
};
// The tapped tile pops and shows a line filling up until its page arrives (in global.css).
const setGoing = (link) => {
  menu.querySelector('.going')?.classList.remove('going');
  menu.classList.toggle('leaving', !!link);
  link?.classList.add('going');
};
nav.addEventListener('click', (e) => {
  const link = e.target.closest('a');
  if (!link || !nav.classList.contains('open')) return;
  if (link.hasAttribute('download') || link.pathname === location.pathname || e.ctrlKey || e.metaKey || e.shiftKey) { setMenu(false); return; }
  const tile = menu.contains(link) ? link : null;
  mark(tile, 'page');
  setGoing(tile);
});
// Just before the next page is shown, the header and the open menu are taken out of the page, to move on their own.
window.addEventListener('pageswap', (e) => { if (e.viewTransition) root.classList.add('swap'); });
// The Back button can bring this page back as it was left, with the menu open.
window.addEventListener('pageshow', (e) => { if (e.persisted) { root.classList.remove('swap'); setMenu(false); mark(here, hereValue); setGoing(null); } });
document.addEventListener('click', (e) => { if (!nav.contains(e.target)) setMenu(false); });
nav.addEventListener('focusout', (e) => { if (e.relatedTarget && !nav.contains(e.relatedTarget)) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuButton.focus(); }
});

// The Projects page shows the first five projects, and a button for the rest (the hiding is in global.css).
const moreApps = document.querySelector('.more-apps');
if (moreApps) {
  const apps = moreApps.previousElementSibling;
  const showAll = () => apps.classList.add('all');
  const showLinked = () => {
    const card = document.getElementById(location.hash.slice(1));
    if (!card?.matches('.app:nth-child(n + 6)')) return;
    showAll();
    card.scrollIntoView();
  };
  moreApps.addEventListener('click', () => {
    showAll();
    apps.children[5].querySelector('a').focus({ preventScroll: true });
    history.replaceState({ allApps: true }, ''); // so Back from a project finds the full list again
  });
  if (history.state?.allApps) showAll();
  showLinked();
  window.addEventListener('hashchange', showLinked);
}

// Contact form: builds an email in the visitor's own email application
const EMAIL = 'akbarmomin0103@gmail.com';
const MAX_LINK = 2000; // Windows silently ignores longer mailto links
const form = document.getElementById('hire');
if (form) {
  const status = form.querySelector('[role=status]');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    for (const field of form.querySelectorAll('input, textarea')) field.value = field.value.trim();
    if (!form.reportValidity()) return; // a field held only spaces
    const value = (name) => form.elements[name].value;
    const body = [value('message'), '', value('name'), value('email'), value('company')].join('\n').trim().replace(/\r?\n/g, '\r\n');
    const link = `mailto:${EMAIL}?subject=${encodeURIComponent('Job opportunity: ' + value('role'))}&body=${encodeURIComponent(body)}`;
    if (link.length > MAX_LINK) {
      status.textContent = `This message is too long to open in an email application. Please shorten it, or copy it into an email to ${EMAIL}.`;
      return;
    }
    const a = document.createElement('a');
    a.href = link;
    a.click();
    status.textContent = `If your email application did not open, please write to ${EMAIL}.`;
  });
}

// Text slides in when it is scrolled to. Parts already on screen are animated by the stylesheet alone.
if (window.IntersectionObserver && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const parts = '.band + section > .wrap > *, .head > *, .stack > *, .tech > *, .about-card, .work > *, .sites > *, .repos > *, .services > *, .job, .panel > *';
  // The large top margin also shows parts that a fast scroll has already passed.
  const watcher = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.replace('wait', 'in');
      watcher.unobserve(target);
    }
  }, { rootMargin: '99999px 0px -6% 0px' });
  for (const part of document.querySelectorAll(parts)) {
    if (part.parentElement.closest(parts) || part.getBoundingClientRect().top < innerHeight) continue;
    part.classList.add('wait');
    watcher.observe(part);
  }
}

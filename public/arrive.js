// Runs before the page is first drawn. A page that comes in with the blur (global.css) skips its own text animation.
addEventListener('pagereveal', (e) => { if (e.viewTransition) document.documentElement.classList.add('came'); });

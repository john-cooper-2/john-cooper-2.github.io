// Light/dark mode.
// Loaded in <head>, so the right colours are set before the page draws (no flash).
// The choice is saved under the same name the portfolio site uses ("theme-mode"), so on
// john-cooper-2.github.io the visualizer opens in whichever mode the visitor picked there.
// With nothing saved, it follows the device's light/dark setting.
(function theme() {
  const KEY = 'theme-mode';
  const root = document.documentElement;
  const load = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const save = (value) => { try { localStorage.setItem(KEY, value); } catch (e) { /* storage blocked */ } };

  const saved = load();
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = saved === 'light' || saved === 'dark' ? saved : (prefersDark ? 'dark' : 'light');

  const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';

  // The button shows what you'd switch to: a sun in dark mode, a moon in light mode.
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('theme-toggle');
    if (!button) return;
    const show = () => {
      const dark = root.dataset.theme === 'dark';
      button.innerHTML = dark ? SUN : MOON;
      button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
      button.setAttribute('aria-label', button.title);
    };
    button.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      save(root.dataset.theme);
      show();
    });
    show();
  });
})();

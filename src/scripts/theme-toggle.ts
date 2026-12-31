// Light/dark switch. The choice is remembered in this browser only.

const root = document.documentElement;
const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');

function current(): 'light' | 'dark' {
  const set = root.getAttribute('data-theme');
  if (set === 'light' || set === 'dark') return set;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function label() {
  if (!button) return;
  const next = current() === 'dark' ? 'light' : 'dark';
  button.setAttribute('aria-label', `Switch to ${next} mode`);
}

button?.addEventListener('click', () => {
  const next = current() === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  try {
    localStorage.setItem('hoard-theme', next);
  } catch {
    /* storage blocked: the choice simply lasts for this page */
  }
  label();
});

label();

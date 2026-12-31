// Search and category filter for the catalog.
// Works on the entries already in the page; no data is fetched.

const form = document.querySelector<HTMLFormElement>('[data-search-form]');
const input = document.querySelector<HTMLInputElement>('[data-search]');
const chips = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-chip]'));
const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-card]'));
const count = document.querySelector<HTMLElement>('[data-count]');
const emptyLive = document.querySelector<HTMLElement>('[data-empty="live"]');
const soonSection = document.querySelector<HTMLElement>('[data-section="soon"]');
const reset = document.querySelector<HTMLButtonElement>('[data-reset]');
const results = document.getElementById('display');

let category = 'all';

function apply() {
  const words = (input?.value ?? '').toLowerCase().split(/\s+/).filter(Boolean);
  let shown = 0;
  let shownSoon = 0;

  for (const card of cards) {
    const text = card.querySelector<HTMLElement>('[data-search-text]')?.dataset.searchText ?? '';
    const inCategory = category === 'all' || card.dataset.category === category;
    const visible = inCategory && words.every((w) => text.includes(w));
    card.hidden = !visible;
    if (!visible) continue;
    shown += 1;
    if (soonSection?.contains(card)) shownSoon += 1;
  }

  if (count) count.textContent = shown === cards.length ? '' : `Showing ${shown} of ${cards.length} entries`;
  if (emptyLive) emptyLive.hidden = shown - shownSoon !== 0;
  if (soonSection) soonSection.hidden = shownSoon === 0;
}

function setCategory(next: string) {
  category = next;
  for (const chip of chips) {
    chip.setAttribute('aria-pressed', String(chip.dataset.chip === next));
  }
  apply();
}

input?.addEventListener('input', apply);

// The Search button (or Enter) brings the results into view; filtering has already happened.
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  apply();
  results?.scrollIntoView({ block: 'start' });
});

for (const chip of chips) {
  chip.addEventListener('click', () => setCategory(chip.dataset.chip ?? 'all'));
}

reset?.addEventListener('click', () => {
  if (input) input.value = '';
  setCategory('all');
  input?.focus();
});

// "/" jumps to search, unless the visitor is already typing somewhere.
document.addEventListener('keydown', (event) => {
  if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
  const target = event.target as HTMLElement | null;
  if (target && (target.isContentEditable || /^(input|textarea|select)$/i.test(target.tagName))) return;
  event.preventDefault();
  input?.focus();
});

// A search arriving in the address (?q=...) is applied on load.
const asked = new URLSearchParams(location.search).get('q');
if (asked && input) input.value = asked;

apply();

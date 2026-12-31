// Search and category filter for the catalog grid.
// Works on the cards already in the page; no data is fetched.

const input = document.querySelector<HTMLInputElement>('[data-search]');
const chips = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-chip]'));
const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-card]'));
const count = document.querySelector<HTMLElement>('[data-count]');
const empty = document.querySelector<HTMLElement>('[data-empty]');
const reset = document.querySelector<HTMLButtonElement>('[data-reset]');

let category = 'all';

function apply() {
  const words = (input?.value ?? '').toLowerCase().split(/\s+/).filter(Boolean);
  let shown = 0;

  for (const card of cards) {
    const text = card.querySelector<HTMLElement>('[data-search-text]')?.dataset.searchText ?? '';
    const inCategory = category === 'all' || card.dataset.category === category;
    const matches = words.every((w) => text.includes(w));
    const visible = inCategory && matches;
    card.hidden = !visible;
    if (visible) shown += 1;
  }

  if (count) {
    count.textContent =
      shown === cards.length ? `${shown} entries` : `${shown} of ${cards.length} entries`;
  }
  if (empty) empty.hidden = shown !== 0;
}

function setCategory(next: string) {
  category = next;
  for (const chip of chips) {
    chip.setAttribute('aria-pressed', String(chip.dataset.chip === next));
  }
  apply();
}

input?.addEventListener('input', apply);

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

apply();

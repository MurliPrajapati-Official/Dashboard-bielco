import { openMenu, DEFAULT_CARD_MENU } from './menus.js';

export function setupDelegatedListeners() {
  // Toggle switches
  document.addEventListener('click', (e) => {
    const toggle = e.target.closest('.toggle');
    if (toggle) {toggle.classList.toggle('on');}
  });

  // Todo checkboxes — toggle .done on the cb + row, then refresh any
  // `[data-todo-counter]` element inside the parent card so the "X of Y
  // remaining" subtitle stays in sync with the actual checkboxes.
  document.addEventListener('click', (e) => {
    const cb = e.target.closest('.todo-cb');
    if (!cb) {return;}
    cb.classList.toggle('done');
    const row = cb.closest('.todo-row');
    if (row) {row.classList.toggle('done');}
    // Update counter text within the same card.
    const card = cb.closest('.card');
    if (!card) {return;}
    const counter = card.querySelector('[data-todo-counter]');
    if (!counter) {return;}
    const all = card.querySelectorAll('.todo-row');
    const done = card.querySelectorAll('.todo-row.done');
    const remaining = all.length - done.length;
    // Format: "<remaining> of <total> remaining" — matches existing copy.
    counter.textContent = `${remaining} of ${all.length} remaining`;
  });

  // Tab groups: works for any container of .chart-tab buttons (chart cards,
  // calendar view switcher, generic tab strips). Adds .active to the clicked
  // tab and removes it from siblings in the same parent.
  document.addEventListener('click', (e) => {
    const tab = e.target.closest('.chart-tab');
    if (!tab) {return;}
    tab.parentElement.querySelectorAll('.chart-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
  });

  // Button groups with [data-group]: radio-style single-select. Click sets
  // .active on the clicked button and clears its siblings in the same group.
  // Opt-in via data-group so plain action button groups are unaffected.
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-group[data-group] > .btn');
    if (!btn) {return;}
    btn.parentElement.querySelectorAll('.btn').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');
  });

  // Card option buttons → popover menu.
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.card-opt-btn');
    if (!btn) {return;}
    // Skip if the click was already handled (e.g. calendar prev/next).
    if (e.defaultPrevented) {return;}
    e.preventDefault();
    openMenu(btn, DEFAULT_CARD_MENU);
  });

  // Chip dismiss (× icon) and chip toggle.
  document.addEventListener('click', (e) => {
    const closer = e.target.closest('.chip-close');
    if (closer) {
      const chip = closer.closest('.chip');
      if (chip) {
        chip.style.transition = 'opacity 150ms, transform 150ms';
        chip.style.opacity = '0';
        chip.style.transform = 'scale(0.85)';
        setTimeout(() => chip.remove(), 160);
      }
      return;
    }
    const chip = e.target.closest('.chip');
    if (chip) {chip.classList.toggle('active');}
  });

  // Form submit — let HTML5 validation run, then fake-submit on valid forms.
  // Lazy-imports the toast helper so the dependency stays out of the entry chunk.
  document.addEventListener('submit', (e) => {
    const form = e.target;
    if (!(form instanceof HTMLFormElement)) {return;}
    // Native :invalid forms still get the browser's validation UI before we
    // see the submit event, so reaching here means the form is already valid.
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"], input[type="submit"]');
    const label = (submitBtn?.textContent || submitBtn?.value || 'Saved').trim();
    import('./toast.js').then(({ showToast }) => showToast(`${label} ✓`, { variant: 'success' }));
    if (form.dataset.resetOnSubmit !== 'false') {form.reset();}
  });
}

// System follows prefers-color-scheme in src/input.css. No stored override.
const appearance = document.querySelector('#appearance');
appearance?.addEventListener('change', () => {
  if (appearance.value === 'system') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = appearance.value;
});

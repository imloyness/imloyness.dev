const root = document.documentElement;
const themeColor = document.querySelector('meta[name="theme-color"]');
const themes = [
  'light',
  'dark',
  'light-medium-contrast',
  'dark-medium-contrast',
  'light-high-contrast',
  'dark-high-contrast'
];
const colorSchemePreference = window.matchMedia('(prefers-color-scheme: dark)');
const contrastPreference = window.matchMedia('(prefers-contrast: more)');
const useSystemTheme = root.dataset.theme === 'system';

function applyTheme() {
  const requestedTheme = useSystemTheme
    ? `${colorSchemePreference.matches ? 'dark' : 'light'}${contrastPreference.matches ? '-high-contrast' : ''}`
    : root.dataset.theme;
  const selectedTheme = themes.includes(requestedTheme) ? requestedTheme : 'light';

  root.classList.remove(...themes);
  root.classList.add(selectedTheme);
  themeColor.content = selectedTheme.startsWith('dark') ? '#121318' : '#faf8ff';
}

applyTheme();

if (useSystemTheme) {
  colorSchemePreference.addEventListener('change', applyTheme);
  contrastPreference.addEventListener('change', applyTheme);
}

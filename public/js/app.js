import '@material/web/all.js';
import { styles as typescaleStyles } from '@material/web/typography/md-typescale-styles.js';

document.adoptedStyleSheets.push(typescaleStyles.styleSheet);
document.getElementById('pageContent').classList.add('is-entered');

const root = document.documentElement;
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
  const theme = useSystemTheme
    ? `${colorSchemePreference.matches ? 'dark' : 'light'}${contrastPreference.matches ? '-high-contrast' : ''}`
    : root.dataset.theme;
  const selectedTheme = themes.includes(theme) ? theme : 'light';

  root.classList.remove(...themes);
  root.classList.add(selectedTheme);
}

applyTheme();

if (useSystemTheme) {
  colorSchemePreference.addEventListener('change', applyTheme);
  contrastPreference.addEventListener('change', applyTheme);
}

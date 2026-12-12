// Light / dark mode
const root = document.documentElement;
const themeButton = document.getElementById('theme');
let dark = window.matchMedia('(prefers-color-scheme: dark)').matches;

function applyTheme() {
  root.dataset.theme = dark ? 'dark' : 'light';
  themeButton.textContent = dark ? 'Light mode' : 'Dark mode';
}
themeButton.addEventListener('click', () => { dark = !dark; applyTheme(); });
applyTheme();

// Filter projects by language
const filterButtons = document.querySelectorAll('[data-filter]');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const choice = button.dataset.filter;
    filterButtons.forEach(b => b.setAttribute('aria-pressed', b === button));
    document.querySelectorAll('.project').forEach(project => {
      project.hidden = choice !== 'all' && project.dataset.lang !== choice;
    });
  });
});

// Click a screenshot to enlarge it, click again to close
const viewer = document.getElementById('viewer');
document.querySelectorAll('.shots img').forEach(img => {
  img.addEventListener('click', () => {
    viewer.querySelector('img').src = img.src;
    viewer.querySelector('img').alt = img.alt;
    viewer.showModal();
  });
});
viewer.addEventListener('click', () => viewer.close());

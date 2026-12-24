// Move focus to the target sheet when a tab is used, so keyboard users land in the section.
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const target = document.querySelector(tab.getAttribute('href'));
    if (target) setTimeout(() => target.focus({ preventScroll: true }), 0);
  });
});

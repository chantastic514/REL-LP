const spotlightForm = document.querySelector('#spotlight-form');
const spotlightSubmit = document.querySelector('#spotlight-submit');

spotlightSubmit.type = 'submit';
spotlightForm.addEventListener('submit', event => {
  event.preventDefault();
  const status = spotlightForm.querySelector('[role="status"]');
  status.hidden = false;
  status.textContent = spotlightForm.dataset.previewMessage;
});

function openLegacySection() {
  const section = window.location.hash;
  if (['#apropos', '#about', '#comparateur', '#entreprise', '#contact', '#temoignages'].includes(section)) {
    window.location.replace(spotlightForm.dataset.aboutPath + section);
  } else if (section === '#spotlight') {
    window.scrollTo(0, 0);
  }
}
openLegacySection();
window.addEventListener('hashchange', openLegacySection);

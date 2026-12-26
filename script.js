// Keep the mobile navigation and its accessibility state in sync.
const menu = document.getElementById('menu');
const nav = document.getElementById('nav');

function setMenuOpen(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}

menu.addEventListener('click', () => {
  setMenuOpen(!nav.classList.contains('open'));
});

nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenuOpen(false);
    menu.focus();
  }
});

// The form is a demonstration only. Never claim a message was sent or erase it.
const contactForm = document.getElementById('f');
const formStatus = document.getElementById('thanks');
contactForm.querySelector('button[type="submit"]').disabled = false;
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formStatus.hidden = false;
});

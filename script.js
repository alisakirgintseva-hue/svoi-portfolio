const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.nav-link, .nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
form.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !email || !message) {
    status.textContent = 'Заполни, пожалуйста, все поля.';
    status.style.color = '#ffb2a8';
    return;
  }
  if (!emailIsValid || !email.includes('@')) {
    status.textContent = 'Проверь email: укажи корректный адрес с символом @.';
    status.style.color = '#ffb2a8';
    return;
  }
  status.textContent = 'Форма заполнена корректно! Для реальной отправки подключи обработчик формы.';
  status.style.color = '#b8f36b';
  form.reset();
});

// Подсветка текущего пункта меню при прокрутке.
const sections = document.querySelectorAll('main section[id]');
const links = document.querySelectorAll('.nav-link');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => observer.observe(section));

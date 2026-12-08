const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => nav.classList.remove('open')));

document.querySelectorAll('.order').forEach(btn => btn.addEventListener('click', () => {
  document.getElementById('comment').value = 'Интересует: ' + btn.dataset.product;
  document.getElementById('contacts').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => document.querySelector('#form input[name="name"]').focus(), 700);
}));


document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('formOk').hidden = false;
  e.target.reset();
});


document.getElementById('year').textContent = new Date().getFullYear();
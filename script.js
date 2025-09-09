//  Toggle menu mobile
const navBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

navBtn.addEventListener('click', () => {
  nav.classList.toggle('open');
});

//  Validazione form contatti
const form = document.getElementById('contact-form');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nome = form.nome.value.trim();
  const email = form.email.value.trim();

  if (!nome || !email) {
    alert('Compila i campi obbligatori');
    return;
  }

  alert('Messaggio inviato');
  form.reset();
});

//  Imposta l’anno corrente nel footer
document.getElementById('year').textContent = new Date().getFullYear();


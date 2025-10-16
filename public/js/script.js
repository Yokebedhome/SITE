// Bienvenue sur le site vitrine!
console.log("Bienvenue sur le site vitrine!");

document.addEventListener("DOMContentLoaded", function () {
  // Diaporama automatique
  let currentIndex = 0;
  const slides = document.querySelectorAll('.slide');

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove('active');
      if (i === index) {
        slide.classList.add('active');
}
});
}

  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
}

  showSlide(currentIndex);
  setInterval(nextSlide, 4000); // toutes les 4 secondes

  // Compatibilité tactile pour les boutons
  const buttons = document.querySelectorAll("button");

  buttons.forEach(button => {
    button.addEventListener("touchstart", () => {
      button.style.backgroundColor = "#06c00f";
});

    button.addEventListener("touchend", () => {
      setTimeout(() => {
        button.style.backgroundColor = "#db0813";
}, 200);
});

    button.addEventListener("mouseleave", () => {
      button.style.backgroundColor = "#db0813";
});
});
});
function loginWith(provider) {
  alert(`Connexion avec ${provider} non encore implémentée.`);
}

document.getElementById('email-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const email = document.getElementById('email').value;
  alert(`Email saisi: ${email}`);
  // Ici tu peux rediriger ou envoyer à ton backend
});

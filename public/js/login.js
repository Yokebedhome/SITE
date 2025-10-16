function loginWith(provider) {
  alert(`Connexion avec ${provider} en cours...`);
}

// Gestion du formulaire email
document.getElementById('email-form').addEventListener('submit', async function (e) {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();

  if (!email) {
    alert("Veuillez saisir une adresse e-mail valide.");
    return;
}

  alert(`Email saisi: ${email}`);

  // Exemple d'envoi au backend
  try {
    const res = await fetch("http://localhost:5000/api/auth/email-login", {
      method: "POST",
      headers: { "Content-Type": "application/json"},
      body: JSON.stringify({ email})
});

    const data = await res.json();
    if (res.ok) {
      alert("Email envoyé ou reconnu!");
      // Redirection ou suite logique ici
} else {
      alert(data.message || "Erreur lors de la connexion.");
}
} catch (err) {
    console.error("Erreur serveur:", err);
    alert("Erreur de connexion au serveur.");
}
});

// Animation de l’image
const image = document.querySelector('.left-section img');

setInterval(() => {
  image.classList.add("rotate-animation");

  setTimeout(() => {
    image.classList.remove("rotate-animation");
}, 1000);
}, 4000);

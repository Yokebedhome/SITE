// Liste fictive des produits (à remplacer par une vraie base de données plus tard)
const products = [
  { id: 1, name: "Chaussures sport", price: 49.99, description: "Chaussures légères et confortables pour le sport."},
  { id: 2, name: "Montre connectée", price: 89.99, description: "Montre intelligente avec suivi de santé et notifications."},
  { id: 3, name: "Sac à dos", price: 39.99, description: "Sac à dos robuste pour le quotidien ou les voyages."}
];

// Récupère l'ID depuis l'URL
const urlParams = new URLSearchParams(window.location.search);
const productId = parseInt(urlParams.get("id"));

// Recherche du produit correspondant
const product = products.find(p => p.id === productId);

// Pré-remplissage du formulaire
if (product) {
  document.getElementById("product-name").value = product.name;
  document.getElementById("product-price").value = product.price;
  document.getElementById("product-description").value = product.description;
} else {
  alert("Produit introuvable.");
}

// Gestion de la soumission du formulaire
document.getElementById("edit-product-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const updatedName = document.getElementById("product-name").value;
  const updatedPrice = parseFloat(document.getElementById("product-price").value);
  const updatedDescription = document.getElementById("product-description").value;
  const mediaFiles = document.getElementById("product-media").files;

  if (mediaFiles.length> 5) {
    alert("Tu peux ajouter jusqu'à 5 fichiers maximum.");
    return;
}

  // Simule l'enregistrement
  console.log("Produit modifié:", {
    id: productId,
    name: updatedName,
    price: updatedPrice,
    description: updatedDescription,
    mediaFiles
});

  alert("Modifications enregistrées!");
});

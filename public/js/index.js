document.addEventListener('DOMContentLoaded', () => {
  const productList = document.getElementById('product-list');

  if (!productList) return;

  // Chargement des produits depuis localStorage
  const products = JSON.parse(localStorage.getItem("products")) || [];

  // Nettoyage de la liste
  productList.innerHTML = '';

  // Affichage des produits
  products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" class="product-image">
      <div class="info">
        <h3>${product.name}</h3>
        <p>Prix: ${product.price}</p>
      </div>
    `;

    productList.appendChild(card);
});

  // Optionnel: afficher un message si aucun produit
  if (products.length === 0) {
    productList.innerHTML = `<p>Aucun produit disponible pour le moment.</p>`;
}
});
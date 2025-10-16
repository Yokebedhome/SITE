// Statistiques fictives
document.getElementById("product-count").textContent = "128";
document.getElementById("order-count").textContent = "56";
document.getElementById("user-count").textContent = "342";

// Chargement des produits depuis localStorage
const products = JSON.parse(localStorage.getItem("products")) || [];

const tableBody = document.getElementById("product-table-body");

products.forEach(product => {
  const row = document.createElement("tr");

  row.innerHTML = `
    <td><img src="${product.image}" alt="${product.name}" class="product-thumb"></td>
    <td>${product.name}</td>
    <td>${product.price}</td>
    <td>${product.stock?? "N/A"}</td>
    <td>
      <a href="../views/modifier.html?id=${product.id}">Modifier</a> |
      <a href="#" onclick="deleteProduct(${product.id})">Supprimer</a>
    </td>
  `;

  tableBody.appendChild(row);
});

// Fonction de suppression (à compléter)
function deleteProduct(id) {
  const updatedProducts = products.filter(p => p.id!== id);
  localStorage.setItem("products", JSON.stringify(updatedProducts));
  location.reload();
}

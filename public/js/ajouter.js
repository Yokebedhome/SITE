document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("add-product-form");

  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Récupération des champs
    const name = document.getElementById("product-name").value.trim();
    const price = parseFloat(document.getElementById("product-price").value);
    const description = document.getElementById("product-description").value.trim();
    const mediaFiles = document.getElementById("product-media").files;

    if (!name || isNaN(price) ||!description) {
      alert("Veuillez remplir tous les champs correctement.");
      return;
}

    if (mediaFiles.length> 5) {
      alert("Vous pouvez ajouter jusqu'à 5 fichiers maximum.");
      return;
}

    // Fonction pour enregistrer le produit
    const saveProduct = (mediaUrl = "") => {
      const newProduct = {
        id: Date.now(),
        name,
        price: price.toFixed(2) + " FCFA",
        description,
        image: mediaUrl
};

      const existingProducts = JSON.parse(localStorage.getItem("products")) || [];
      existingProducts.push(newProduct);
      localStorage.setItem("products", JSON.stringify(existingProducts));

      alert("Produit ajouté avec succès!");
      window.location.href = "../views/admin.html";
};

    // Lecture du fichier si présent
    if (mediaFiles.length> 0) {
      const reader = new FileReader();
      reader.onload = function () {
        saveProduct(reader.result);
};
      reader.readAsDataURL(mediaFiles[0]);
} else {
      saveProduct(); // sans image
}
});
});

const express = require("express");
const Product = require("../models/Product");
const router = express.Router();

// Ajouter un produit
router.post("/", async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
});

// Récupérer tous les produits
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// Supprimer un produit
router.delete("/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Produit supprimé"});
});

module.exports = router;
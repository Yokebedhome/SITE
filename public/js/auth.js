const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

router.post("/login", async (req, res) => {
  const { email, password} = req.body;

  // Vérification des champs requis
  if (!email ||!password) {
    return res.status(400).json({ message: "Email et mot de passe requis."});
}

  try {
    // Recherche de l'utilisateur par email
    const user = await User.findOne({ email});
    if (!user) {
      return res.status(401).json({ message: "Utilisateur introuvable."});
}

    // Vérification du mot de passe
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ message: "Mot de passe incorrect."});
}

    // Création du token JWT
    const token = jwt.sign(
      { id: user._id, role: user.role},
      process.env.JWT_SECRET,
      { expiresIn: "1h"}
);

    // Réponse avec le token
    res.json({ token});
} catch (err) {
    console.error("Erreur lors de la connexion:", err);
    res.status(500).json({ message: "Erreur serveur."});
}
});

module.exports = router;
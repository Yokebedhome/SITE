# 🛍 RabazarShop
<p align="center">
  <img src="https://raw.githubusercontent.com/Yokebedhome/SITE/main/public/images/logo.jpg" alt="RabazarShop Logo" width="200"/>
</p>
RabazarShop est une plateforme e-commerce simple et moderne construite avec **Node.js**, **Express.js**, **MongoDB**, et un frontend en **HTML/CSS/JavaScript**. Elle permet aux utilisateurs de se connecter, de naviguer dans les produits, et aux administrateurs de gérer le contenu via un tableau de bord sécurisé.

---

## 🚀 Fonctionnalités

- Authentification par email et mot de passe
- Connexion avec Google, Facebook, LinkedIn (prévue)
- Interface admin sécurisée avec JWT
- Ajout et gestion de produits
- Animation dynamique sur la page d’accueil

---

## 🛠 Technologies utilisées

- Backend: Node.js, Express.js, MongoDB, Mongoose
- Frontend: HTML, CSS, JavaScript
- Authentification: JWT, bcrypt
- Déploiement: GitHub (et bientôt Railway / Render)

---

## 📦 Installation locale

bash
git clone https://github.com/Yokebedhome/SITE.git
cd SITE
npm install
npm run dev


Crée un fichier `.env` avec:


PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key


---

*📁 Structure du projet*


/public         → Fichiers frontend (HTML, CSS, JS)
/routes         → Routes Express (auth, produits)
/models         → Schémas Mongoose
server.js       → Point d’entrée du backend


---

*👨‍💻 Auteur*

Développé avec ❤ par [Yokebedhome](https://github.com/Yokebedhome)

---

*📜 Licence*

Ce projet est open-source sous licence MIT.

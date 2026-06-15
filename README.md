# aigle-royal-site

# L'AIGLE ROYAL - Site d'Information Agricole (Papayes Calina)

Ce projet est une application web d'information simple et légère construite nativement avec **Node.js** (sans framework). Il sert de vitrine digitale pour l'entreprise d'agrobusiness **L'AIGLE ROYAL**, spécialisée dans la production et la distribution de papayes de variété **Calina IPB9**.

L'objectif de ce projet était de maîtriser les concepts fondamentaux du développement backend : la création d'un serveur HTTP, la gestion du système de fichiers (`fs`) et la mise en place d'un routage d'URL de base.

---

## 🚀 Fonctionnalités et Routage

Le serveur écoute sur le port `8080` et distribue dynamiquement les pages HTML en fonction de l'URL demandée :

*   **`http://localhost:8080/`** : Page d'accueil (`index.html`) présentant la marque *Calina Fruits* et son slogan.
*   **`http://localhost:8080/about`** : Page "Qui sommes-nous" (`about.html`) détaillant la vision technologique et les ambitions de l'exploitation.
*   **`http://localhost:8080/contact-me`** : Page de contact (`contact-me.html`) pour les partenaires commerciaux, grossistes et distributeurs.
*   **Gestion de l'erreur 404** : Toute URL non répertoriée renvoie vers une page d'erreur personnalisée (`404.html`) sur le thème agricole, avec un code de statut HTTP `404`.

---

## 📂 Structure du Projet

```text
l-aigle-royal-site/
├── index.js          # Code du serveur Node.js et logique de routage
├── index.html        # Page d'accueil
├── about.html        # Histoire et vision du projet
├── contact-me.html   # Informations de contact
├── 404.html          # Page d'erreur 404 thématique
├── package.json      # Configuration du projet Node.js
└── README.md         # Documentation du projet
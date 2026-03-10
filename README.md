# Location Saisonnière

![Demo](public/images/index.gif)

Une application web moderne de location saisonnière permettant de rechercher et filtrer des propriétés disponibles.

## 🚀 Fonctionnalités

- **Catalogue de propriétés** : Affichage de maisons, appartements et cottages
- **Système de filtrage avancé** :
  - Filtrer par disponibilité
  - Filtrer par prix avec slider interactif
  - Afficher toutes les propriétés
- **Interface responsive** : Design adapté à tous les écrans
- **Animations fluides** : Transitions et effets GSAP professionnels
- **Badge de disponibilité** : Bandeau rouge diagonal pour les propriétés disponibles

## 🛠️ Technologies

- **React 19** - Framework JavaScript
- **Vite 7** - Build tool ultra-rapide
- **Tailwind CSS 4** - Framework CSS utility-first
- **DaisyUI 5** - Composants UI pour Tailwind
- **GSAP 3** - Animations haute performance
- **Lucide React** - Icônes modernes

## 📦 Installation

```bash
# Cloner le projet
git clone <url-du-repo>
cd location-saisonniere

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

## 🎯 Scripts disponibles

```bash
npm run dev      # Lance le serveur de développement
npm run build    # Compile le projet pour la production
npm run preview  # Prévisualise la version de production
npm run lint     # Vérifie le code avec ESLint
```

## 🎨 Personnalisation

Les couleurs principales sont configurées dans `src/index.css` :

```css
@theme {
  --color-primary: #16A34A;  /* Vert principal */
  --color-noir: #262637;      /* Noir personnalisé */
}
```

## 📁 Structure du projet

```
src/
├── components/
│   ├── property/
│   │   ├── PropertyItem.jsx    # Carte de propriété
│   │   └── PropertyList.jsx    # Liste et filtres
│   ├── Header.jsx              # En-tête
│   ├── Footer.jsx              # Pied de page
│   └── Title.jsx               # Titre principal
├── data/
│   └── properties.js           # Données des propriétés
├── App.jsx                     # Composant racine
└── index.css                   # Styles globaux
```

## 📄 Licence

Projet privé

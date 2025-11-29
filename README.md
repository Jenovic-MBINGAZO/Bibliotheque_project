# 📚 Système de Gestion de Bibliothèque

Application JavaScript de gestion de bibliothèque développée dans le cadre d'un Travail Pratique d'Algorithmique Orientée Objet (L2 LMD 2025-2026).

## 🎯 Objectif

Modéliser et implémenter un système de gestion de bibliothèque utilisant les concepts fondamentaux de la Programmation Orientée Objet :
- **Encapsulation**
- **Héritage**
- **Polymorphisme**
- **Classes et Objets**

## 📋 Fonctionnalités

### Classe `Book` (Livre de base)
- Attributs encapsulés : titre, auteur, disponibilité, ID
- Méthodes : `borrow()`, `returnBook()`, `getInfo()`
- Méthode statique de recherche : `search()`

### Classe `TextBook` (Héritage de `Book`)
- Hérite de toutes les propriétés et méthodes de `Book`
- Attributs supplémentaires : matière, niveau, ISBN
- Polymorphisme : surcharge de la méthode `getInfo()`
- Méthode spécifique : `getCategory()`

### Classe `Member` (Membre)
- Attributs encapsulés : nom, ID unique, liste des livres empruntés
- Méthodes : `borrowBook()`, `returnBook()`, `getInfo()`

### Classe `Library` (Bibliothèque)
- Gestion centralisée des livres et membres
- Fonctionnalités :
  - Ajout de livres (`addBook()`)
  - Enregistrement de membres (`registerMember()`)
  - Recherche de livres (`searchBooks()`)
  - Recherche de membres (`findMemberById()`, `findMemberByName()`)
  - Gestion des emprunts (`borrowBook()`, `returnBook()`)
  - Statistiques (`getStatistics()`)
  - Génération de rapports (`generateReport()`)

## 🚀 Utilisation

### Dans le navigateur

1. Ouvrez le fichier `demo.html` dans votre navigateur
2. Cliquez sur "Initialiser la démonstration" pour charger les données
3. Utilisez les boutons pour tester les différentes fonctionnalités

### Dans Node.js

```javascript
const { Book, TextBook, Member, Library } = require('./index.js');

// Créer une bibliothèque
const library = new Library("Ma Bibliothèque");

// Ajouter des livres
const book = new Book("Le Petit Prince", "Antoine de Saint-Exupéry");
const textbook = new TextBook(
    "Algorithmique",
    "Jean Dupont",
    "Informatique",
    "L2",
    "978-1234567890"
);

library.addBook(book);
library.addBook(textbook);

// Enregistrer un membre
const member = new Member("Jean Martin");
library.registerMember(member);

// Emprunter un livre
library.borrowBook(member.id, book.id);

// Rechercher des livres
const results = library.searchBooks({ author: "Antoine" });

// Afficher les statistiques
console.log(library.getStatistics());

// Générer un rapport
console.log(library.generateReport());
```

### Exécuter les tests

```bash
node test.js
```

## 📊 Concepts OOP Implémentés

### 1. Encapsulation
Les propriétés sont privées (utilisant le préfixe `#` en JavaScript) et ne peuvent être accessibles que via des méthodes publiques (getters).

```javascript
class Book {
    #title;  // Propriété privée
    #author;
    
    get title() { return this.#title; }  // Accès contrôlé
}
```

### 2. Héritage
La classe `TextBook` hérite de `Book` et étend ses fonctionnalités.

```javascript
class TextBook extends Book {
    constructor(title, author, subject, level, isbn) {
        super(title, author);  // Appel du constructeur parent
        this.#subject = subject;
    }
}
```

### 3. Polymorphisme
La méthode `getInfo()` est surchargée dans `TextBook` pour afficher des informations supplémentaires.

```javascript
// Dans Book
getInfo() {
    return `Livre: "${this.#title}" par ${this.#author}`;
}

// Dans TextBook
getInfo() {
    return `${super.getInfo()} | Matière: ${this.#subject}`;
}
```

## 📁 Structure des fichiers

```
Tp-kesthia/
├── index.js      # Code principal avec toutes les classes
├── demo.html     # Interface de démonstration dans le navigateur
├── test.js       # Fichier de tests pour Node.js
└── README.md     # Documentation du projet
```

## 🧪 Tests

Le fichier `test.js` contient des tests couvrant :
- Création de livres et membres
- Héritage avec TextBook
- Emprunt et retour de livres
- Recherche de livres
- Polymorphisme
- Encapsulation
- Statistiques

## 📝 Notes techniques

- Utilisation des champs privés JavaScript (`#`) pour l'encapsulation
- Compatible avec Node.js et les navigateurs modernes
- Gestion d'erreurs pour les opérations invalides
- ID uniques générés automatiquement

## 👤 Auteur

Développé dans le cadre du Travail Pratique d'Algorithmique Orientée Objet - L2 LMD 2025-2026


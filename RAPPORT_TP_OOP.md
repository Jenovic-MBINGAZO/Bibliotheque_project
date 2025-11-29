# RAPPORT DE TRAVAIL PRATIQUE
## Algorithmique Orientée Objet

**Titre du projet :** Système de Gestion de Bibliothèque  
**Langage de programmation :** JavaScript (ES6+)  
**Concepts abordés :** Encapsulation, Héritage, Polymorphisme, Classes et Objets  
**Année académique :** L2 LMD - 2025-2026

---

## TABLE DES MATIÈRES

1. [Introduction](#1-introduction)
2. [Contexte et Objectifs](#2-contexte-et-objectifs)
3. [Architecture du Système](#3-architecture-du-système)
4. [Concepts de la Programmation Orientée Objet](#4-concepts-de-la-programmation-orientée-objet)
5. [Analyse Détaillée du Code](#5-analyse-détaillée-du-code)
6. [Interface Utilisateur](#6-interface-utilisateur)
7. [Tests et Validation](#7-tests-et-validation)
8. [Résultats et Discussion](#8-résultats-et-discussion)
9. [Conclusion](#9-conclusion)
10. [Références](#10-références)

---

## 1. INTRODUCTION

Ce travail pratique consiste en la conception et l'implémentation d'un système de gestion de bibliothèque en JavaScript. L'objectif principal est de démontrer la maîtrise des concepts fondamentaux de la Programmation Orientée Objet (POO) : l'encapsulation, l'héritage et le polymorphisme.

Le système développé permet de gérer l'ensemble des opérations courantes d'une bibliothèque : l'ajout et la recherche de livres, l'enregistrement de membres, ainsi que la gestion des emprunts et des retours.

---

## 2. CONTEXTE ET OBJECTIFS

### 2.1 Contexte

La Programmation Orientée Objet est un paradigme de programmation qui organise le code autour de concepts du monde réel. Elle facilite la modélisation, la réutilisabilité et la maintenance du code grâce à des principes structurants.

### 2.2 Objectifs

Les objectifs de ce projet sont multiples :

- **Objectif technique :** Implémenter un système fonctionnel utilisant les principes OOP
- **Objectif pédagogique :** Démontrer la compréhension de l'encapsulation, l'héritage et le polymorphisme
- **Objectif pratique :** Créer une application utilisable avec une interface conviviale
- **Objectif de modélisation :** Concevoir une architecture cohérente et extensible

### 2.3 Spécifications Fonctionnelles

Le système doit permettre :

1. **Gestion des livres :**
   - Ajouter des livres ordinaires (titre, auteur)
   - Ajouter des manuels scolaires (avec attributs supplémentaires)
   - Rechercher des livres par différents critères
   - Suivre la disponibilité des livres

2. **Gestion des membres :**
   - Enregistrer de nouveaux membres
   - Suivre les emprunts de chaque membre
   - Identifier chaque membre de manière unique

3. **Gestion des opérations :**
   - Effectuer des emprunts (avec validation)
   - Effectuer des retours de livres
   - Consulter les statistiques de la bibliothèque
   - Générer des rapports complets

---

## 3. ARCHITECTURE DU SYSTÈME

### 3.1 Vue d'Ensemble

Le système est organisé autour de quatre classes principales qui interagissent entre elles :

```
┌─────────────┐
│   Library   │  (Classe principale - Gestion centralisée)
└──────┬──────┘
       │
       ├─────────────────┬──────────────────┐
       │                 │                  │
┌──────▼──────┐   ┌──────▼──────┐   ┌──────▼──────┐
│    Book     │   │   Member    │   │  TextBook   │
│   (Base)    │   │             │   │ (Hérite de  │
│             │   │             │   │    Book)    │
└─────────────┘   └─────────────┘   └─────────────┘
```

### 3.2 Diagramme de Classes (UML Simplifié)

```
┌─────────────────────────────────────────────────────────┐
│                        Book                             │
├─────────────────────────────────────────────────────────┤
│ - #title: String                                        │
│ - #author: String                                       │
│ - #isAvailable: Boolean                                 │
│ - #id: String                                           │
├─────────────────────────────────────────────────────────┤
│ + constructor(title, author, id?)                       │
│ + get title(): String                                   │
│ + get author(): String                                  │
│ + get isAvailable(): Boolean                            │
│ + get id(): String                                      │
│ + borrow(): Boolean                                     │
│ + returnBook(): void                                    │
│ + getInfo(): String                                     │
│ + static search(books, criteria): Book[]                │
└─────────────────────────────────────────────────────────┘
                            ▲
                            │ hérite
                            │
┌─────────────────────────────────────────────────────────┐
│                      TextBook                           │
├─────────────────────────────────────────────────────────┤
│ - #subject: String                                      │
│ - #level: String                                        │
│ - #isbn: String                                         │
├─────────────────────────────────────────────────────────┤
│ + constructor(title, author, subject, level, isbn, id?) │
│ + get subject(): String                                 │
│ + get level(): String                                   │
│ + get isbn(): String                                    │
│ + getInfo(): String         (surcharge)                 │
│ + getCategory(): String                                 │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                       Member                            │
├─────────────────────────────────────────────────────────┤
│ - #name: String                                         │
│ - #id: String                                           │
│ - #borrowedBooks: Book[]                                │
├─────────────────────────────────────────────────────────┤
│ + constructor(name, id?)                                │
│ + get name(): String                                    │
│ + get id(): String                                      │
│ + get borrowedBooks(): Book[]                           │
│ + borrowBook(book: Book): Boolean                       │
│ + returnBook(book: Book): Boolean                       │
│ + getInfo(): String                                     │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                       Library                           │
├─────────────────────────────────────────────────────────┤
│ - #name: String                                         │
│ - #books: Book[]                                        │
│ - #members: Member[]                                    │
├─────────────────────────────────────────────────────────┤
│ + constructor(name?)                                    │
│ + get name(): String                                    │
│ + get books(): Book[]                                   │
│ + get members(): Member[]                               │
│ + addBook(book: Book): Book                             │
│ + registerMember(member: Member): Member                │
│ + searchBooks(criteria): Book[]                         │
│ + findBookById(id): Book | undefined                    │
│ + findMemberById(id): Member | undefined                │
│ + findMemberByName(name): Member[]                      │
│ + borrowBook(memberId, bookId): Boolean                 │
│ + returnBook(memberId, bookId): Boolean                 │
│ + getStatistics(): Object                               │
│ + generateReport(): String                              │
└─────────────────────────────────────────────────────────┘
```

### 3.3 Relations entre Classes

- **Composition :** `Library` contient des collections de `Book` et `Member`
- **Héritage :** `TextBook` hérite de `Book` (relation "est-un")
- **Association :** `Member` peut emprunter plusieurs `Book`
- **Agrégation :** `Member` maintient une liste de `Book` empruntés

---

## 4. CONCEPTS DE LA PROGRAMMATION ORIENTÉE OBJET

### 4.1 Encapsulation

#### Définition

L'encapsulation est le mécanisme qui consiste à regrouper les données et les méthodes qui les manipulent dans une même entité (classe), tout en restreignant l'accès direct aux données.

#### Implémentation

Dans notre système, l'encapsulation est réalisée grâce aux **propriétés privées** introduites en JavaScript ES2022 avec le préfixe `#` :

```javascript
class Book {
    #title;          // Propriété privée
    #author;         // Propriété privée
    #isAvailable;    // Propriété privée
    #id;             // Propriété privée

    constructor(title, author) {
        this.#title = title;
        this.#author = author;
        this.#isAvailable = true;
        this.#id = this.generateId();
    }

    // Accès contrôlé via getters
    get title() {
        return this.#title;
    }

    get author() {
        return this.#author;
    }

    get isAvailable() {
        return this.#isAvailable;
    }
}
```

#### Avantages

1. **Protection des données :** Les propriétés ne peuvent être modifiées que via des méthodes spécifiques
2. **Validation :** Les modifications peuvent être validées avant d'être appliquées
3. **Maintenance :** Les changements internes n'affectent pas le code utilisant la classe
4. **Abstraction :** L'utilisateur de la classe n'a pas besoin de connaître l'implémentation interne

#### Exemple d'utilisation

```javascript
const book = new Book("1984", "George Orwell");
console.log(book.title);        // ✅ Accès autorisé via getter
// book.#title = "Nouveau titre"; // ❌ Erreur : propriété privée inaccessible
```

### 4.2 Héritage

#### Définition

L'héritage permet à une classe (classe fille) d'hériter des propriétés et méthodes d'une autre classe (classe mère), tout en pouvant ajouter ou modifier des fonctionnalités.

#### Implémentation

Dans notre système, la classe `TextBook` hérite de la classe `Book` :

```javascript
class Book {
    constructor(title, author, id = null) {
        this.#title = title;
        this.#author = author;
        this.#isAvailable = true;
        this.#id = id || this.generateId();
    }
}

class TextBook extends Book {
    #subject;
    #level;
    #isbn;

    constructor(title, author, subject, level, isbn, id = null) {
        super(title, author, id);  // Appel du constructeur parent
        this.#subject = subject;
        this.#level = level;
        this.#isbn = isbn;
    }
}
```

#### Principe de Substitution de Liskov

Tout objet de type `TextBook` peut être utilisé partout où un objet de type `Book` est attendu :

```javascript
const textbook = new TextBook(
    "Algorithmique",
    "Jean Dupont",
    "Informatique",
    "L2",
    "978-1234567890"
);

// TextBook peut être ajouté comme un Book
library.addBook(textbook);  // ✅ Fonctionne car TextBook IS-A Book
```

#### Avantages

1. **Réutilisabilité :** Évite la duplication de code
2. **Extensibilité :** Facile d'ajouter de nouveaux types de livres
3. **Maintenance :** Modifications dans la classe parente bénéficient automatiquement aux classes filles
4. **Modélisation :** Représente fidèlement la relation "est-un" du monde réel

### 4.3 Polymorphisme

#### Définition

Le polymorphisme permet à différentes classes d'implémenter une même méthode avec des comportements différents, tout en conservant la même interface.

#### Implémentation : Surcharge de Méthode

Dans notre système, la méthode `getInfo()` est définie dans `Book` et surchargée dans `TextBook` :

```javascript
// Dans la classe Book
getInfo() {
    return `Livre: "${this.#title}" par ${this.#author} - ${this.#isAvailable ? 'Disponible' : 'Emprunté'}`;
}

// Dans la classe TextBook (surcharge)
getInfo() {
    return `${super.getInfo()} | Matière: ${this.#subject}, Niveau: ${this.#level}, ISBN: ${this.#isbn}`;
}
```

#### Exemple de Polymorphisme en Action

```javascript
const books = [
    new Book("1984", "George Orwell"),
    new TextBook("Algorithmique", "Jean Dupont", "Informatique", "L2", "978-123")
];

// Même appel de méthode, résultats différents
books.forEach(book => {
    console.log(book.getInfo());
    // Book: "1984" par George Orwell - Disponible
    // Livre: "Algorithmique" par Jean Dupont - Disponible | Matière: Informatique, Niveau: L2, ISBN: 978-123
});
```

#### Avantages

1. **Flexibilité :** Traiter différents types d'objets de manière uniforme
2. **Extensibilité :** Ajouter de nouveaux comportements sans modifier le code existant
3. **Abstraction :** L'appelant n'a pas besoin de connaître le type exact de l'objet

### 4.4 Classes et Objets

#### Concepts

- **Classe :** Modèle ou template définissant la structure et le comportement d'un type d'objet
- **Objet :** Instance concrète d'une classe avec des valeurs spécifiques
- **Instanciation :** Processus de création d'un objet à partir d'une classe

#### Dans notre système

```javascript
// Définition de la classe
class Book {
    // ...
}

// Création d'objets (instances)
const book1 = new Book("Le Petit Prince", "Saint-Exupéry");
const book2 = new Book("1984", "Orwell");

// Chaque objet a ses propres valeurs
console.log(book1.title);  // "Le Petit Prince"
console.log(book2.title);  // "1984"
```

---

## 5. ANALYSE DÉTAILLÉE DU CODE

### 5.1 Classe Book

#### Responsabilités

- Stocker les informations d'un livre (titre, auteur, disponibilité)
- Gérer l'état d'emprunt/retour
- Fournir des informations sur le livre

#### Méthodes Clés

**`borrow()` :** Marque le livre comme emprunté
```javascript
borrow() {
    if (this.#isAvailable) {
        this.#isAvailable = false;
        return true;
    }
    return false;  // Livre déjà emprunté
}
```

**`returnBook()` :** Marque le livre comme disponible
```javascript
returnBook() {
    this.#isAvailable = true;
}
```

**`generateId()` :** Génère un identifiant unique
```javascript
generateId() {
    return 'BOOK_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}
```

### 5.2 Classe TextBook

#### Responsabilités Spécifiques

- Hérite de toutes les fonctionnalités de `Book`
- Ajoute des informations spécifiques aux manuels scolaires
- Surcharge `getInfo()` pour afficher des informations enrichies

#### Polymorphisme en Action

```javascript
getInfo() {
    // Appel de la méthode parente + ajout d'informations
    return `${super.getInfo()} | Matière: ${this.#subject}, Niveau: ${this.#level}, ISBN: ${this.#isbn}`;
}
```

### 5.3 Classe Member

#### Responsabilités

- Représenter un membre de la bibliothèque
- Gérer la liste des livres empruntés
- Valider les opérations d'emprunt et de retour

#### Méthodes Importantes

**`borrowBook(book)` :** Emprunte un livre
```javascript
borrowBook(book) {
    if (!(book instanceof Book)) {
        throw new Error('L\'objet doit être une instance de Book');
    }
    
    if (book.borrow()) {
        this.#borrowedBooks.push(book);
        return true;
    }
    return false;  // Livre non disponible
}
```

**`returnBook(book)` :** Retourne un livre
```javascript
returnBook(book) {
    const index = this.#borrowedBooks.findIndex(b => b.id === book.id);
    if (index !== -1) {
        this.#borrowedBooks.splice(index, 1);
        book.returnBook();
        return true;
    }
    return false;
}
```

### 5.4 Classe Library

#### Responsabilités

- Centraliser la gestion de tous les livres et membres
- Fournir des méthodes de recherche
- Gérer les opérations d'emprunt et de retour
- Générer des statistiques et rapports

#### Méthodes de Recherche

**`searchBooks(criteria)` :** Recherche multi-critères
```javascript
searchBooks(criteria = {}) {
    return Book.search(this.#books, criteria);
}
```

**Utilisation :**
```javascript
// Recherche par auteur
library.searchBooks({ author: "Orwell" });

// Recherche de livres disponibles
library.searchBooks({ available: true });

// Recherche combinée
library.searchBooks({ title: "Petit", available: true });
```

#### Gestion des Statistiques

```javascript
getStatistics() {
    return {
        totalBooks: this.#books.length,
        availableBooks: this.#books.filter(book => book.isAvailable).length,
        borrowedBooks: totalBooks - availableBooks,
        totalMembers: this.#members.length,
        activeBorrowers: this.#members.filter(m => m.borrowedBooks.length > 0).length
    };
}
```

---

## 6. INTERFACE UTILISATEUR

### 6.1 Conception

L'interface utilisateur a été développée en HTML/CSS/JavaScript vanilla pour garantir la portabilité et éviter les dépendances externes.

### 6.2 Fonctionnalités de l'Interface

1. **Création de bibliothèque :** Formulaire simple avec champ de nom
2. **Ajout de livres :** Formulaires séparés pour livres ordinaires et manuels scolaires
3. **Gestion des membres :** Formulaire d'enregistrement avec génération automatique d'ID
4. **Opérations d'emprunt/retour :** Sélecteurs dynamiques mis à jour en temps réel
5. **Recherche :** Interface multi-critères avec filtres combinables
6. **Statistiques :** Affichage en temps réel dans des cartes visuelles
7. **Console de sortie :** Zone de texte avec historique des opérations

### 6.3 Design

L'interface utilise une palette de couleurs sobre :
- Fond principal : `#1A1A1A` (noir profond)
- Couleur d'accent : `#8B4513` (marron/brun)
- Texte : `#F0F0F0` (blanc cassé)

Cette palette assure un bon contraste et une lisibilité optimale.

### 6.4 Validation et Gestion d'Erreurs

Toutes les opérations sont validées :
- Vérification de l'existence de la bibliothèque
- Validation des champs obligatoires
- Messages d'erreur clairs et informatifs
- Messages de succès pour confirmer les opérations

---

## 7. TESTS ET VALIDATION

### 7.1 Tests Fonctionnels

#### Test 1 : Création et Ajout de Livres

```javascript
const library = new Library("Test Library");
const book = new Book("Test Book", "Test Author");
library.addBook(book);

// Vérification
assert(library.books.length === 1);
assert(library.books[0].title === "Test Book");
```

#### Test 2 : Héritage et Polymorphisme

```javascript
const textbook = new TextBook("Test", "Author", "Math", "L1", "123");
library.addBook(textbook);

// Vérification de l'héritage
assert(textbook instanceof Book);  // ✅

// Vérification du polymorphisme
const info = textbook.getInfo();
assert(info.includes("Matière"));  // ✅ Informations supplémentaires
```

#### Test 3 : Emprunt et Retour

```javascript
const member = new Member("John Doe");
library.registerMember(member);

// Emprunt
const success = library.borrowBook(member.id, book.id);
assert(success === true);
assert(book.isAvailable === false);

// Retour
const returned = library.returnBook(member.id, book.id);
assert(returned === true);
assert(book.isAvailable === true);
```

#### Test 4 : Validation des Emprunts

```javascript
// Tentative d'emprunter un livre déjà emprunté
library.borrowBook(member1.id, book.id);
const result = library.borrowBook(member2.id, book.id);

assert(result === false);  // ✅ Correctement bloqué
```

### 7.2 Tests d'Encapsulation

```javascript
const book = new Book("Test", "Author");

// Test d'accès via getter (autorisé)
assert(typeof book.title === "string");  // ✅

// Test d'accès direct (devrait être impossible)
// book.#title = "Hack";  // ❌ Erreur de syntaxe - propriété privée
```

### 7.3 Tests de Recherche

```javascript
// Recherche par auteur
const results = library.searchBooks({ author: "Orwell" });
assert(results.length >= 1);
assert(results.every(book => book.author.includes("Orwell")));

// Recherche de livres disponibles
const available = library.searchBooks({ available: true });
assert(available.every(book => book.isAvailable === true));
```

---

## 8. RÉSULTATS ET DISCUSSION

### 8.1 Résultats Obtenus

Le système développé répond à toutes les spécifications :

1. ✅ **Gestion complète des livres** : Ajout, recherche, suivi de disponibilité
2. ✅ **Gestion des membres** : Enregistrement, suivi des emprunts
3. ✅ **Opérations validées** : Emprunts et retours avec vérifications
4. ✅ **Concepts OOP implémentés** : Encapsulation, héritage, polymorphisme
5. ✅ **Interface utilisable** : Interface web intuitive et fonctionnelle

### 8.2 Points Forts

1. **Architecture claire :** Séparation des responsabilités bien définie
2. **Encapsulation rigoureuse :** Protection efficace des données
3. **Extensibilité :** Facile d'ajouter de nouveaux types de livres
4. **Code maintenable :** Structure modulaire et bien documentée
5. **Interface intuitive :** Expérience utilisateur agréable

### 8.3 Limitations et Améliorations Possibles

#### Limitations actuelles

1. **Persistance :** Les données sont perdues au rechargement de la page
   - *Amélioration possible :* Intégration d'une base de données ou localStorage

2. **Gestion avancée :** Pas de système de réservation ou de pénalités
   - *Amélioration possible :* Ajouter une classe `Reservation` et `Fine`

3. **Sécurité :** Pas d'authentification ou de gestion des rôles
   - *Amélioration possible :* Système d'utilisateurs avec rôles (admin, membre)

4. **Interface :** Interface basique sans animations ou effets
   - *Amélioration possible :* Framework moderne (React, Vue) pour une meilleure UX

#### Suggestions d'Extension

1. **Types de livres supplémentaires :**
   ```javascript
   class ReferenceBook extends Book { /* Livres de référence non empruntables */ }
   class DigitalBook extends Book { /* Livres numériques avec URL */ }
   ```

2. **Système de notifications :**
   - Rappels d'échéance d'emprunt
   - Notifications de disponibilité

3. **Statistiques avancées :**
   - Livres les plus empruntés
   - Historique des emprunts
   - Graphiques et visualisations

---

## 9. CONCLUSION

Ce travail pratique a permis de mettre en application les concepts fondamentaux de la Programmation Orientée Objet dans un contexte réel de développement d'application.

### 9.1 Objectifs Atteints

- ✅ **Compréhension des concepts OOP :** Encapsulation, héritage et polymorphisme sont correctement implémentés
- ✅ **Application pratique :** Système fonctionnel répondant aux spécifications
- ✅ **Modélisation :** Architecture cohérente et extensible
- ✅ **Code qualité :** Structure claire, commentée et maintenable

### 9.2 Apprentissages

1. **Encapsulation :** Importance de protéger les données pour maintenir l'intégrité du système
2. **Héritage :** Puissance de la réutilisabilité de code et de l'extensibilité
3. **Polymorphisme :** Flexibilité apportée par le traitement uniforme d'objets différents
4. **Architecture :** Nécessité d'une conception réfléchie avant l'implémentation

### 9.3 Perspectives

Ce projet constitue une base solide pour des développements futurs plus complexes. Les concepts maîtrisés ici sont applicables à des systèmes de plus grande envergure et constituent un fondement essentiel pour la programmation orientée objet moderne.

---

## 10. RÉFÉRENCES

### 10.1 Documentation Technique

- MDN Web Docs. (2024). *Classes JavaScript*. https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Classes
- MDN Web Docs. (2024). *Private class fields*. https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_class_fields
- ECMAScript Language Specification. (2022). *ECMAScript 2022 Language Specification*.

### 10.2 Ressources Pédagogiques

- Gamma, E., Helm, R., Johnson, R., & Vlissides, J. (1994). *Design Patterns: Elements of Reusable Object-Oriented Software*. Addison-Wesley.
- Martin, R. C. (2002). *Agile Software Development, Principles, Patterns, and Practices*. Prentice Hall.
- Liskov, B. (1987). *Data Abstraction and Hierarchy*. SIGPLAN Notices.

### 10.3 Standards et Bonnes Pratiques

- JavaScript Style Guide - Google JavaScript Style Guide
- Clean Code Principles - Robert C. Martin
- SOLID Principles - Object-Oriented Design

---

## ANNEXES

### Annexe A : Structure des Fichiers

```
Tp-kesthia/
├── index.js              # Code source principal (classes OOP)
├── demo.html             # Interface utilisateur web
├── test.js               # Script de tests automatisés
├── package.json          # Configuration Node.js
├── README.md             # Documentation utilisateur
├── demonstration.md      # Guide de démonstration
├── texte-presentation.txt # Script de présentation
└── RAPPORT_TP_OOP.md     # Ce rapport
```

### Annexe B : Exemples d'Utilisation

#### Exemple 1 : Création Basique

```javascript
// Création d'une bibliothèque
const library = new Library("Bibliothèque Universitaire");

// Ajout d'un livre
const book = new Book("Le Petit Prince", "Saint-Exupéry");
library.addBook(book);

// Enregistrement d'un membre
const member = new Member("Jean Dupont");
library.registerMember(member);

// Emprunt
library.borrowBook(member.id, book.id);
```

#### Exemple 2 : Héritage

```javascript
// Création d'un manuel scolaire
const textbook = new TextBook(
    "Algorithmique",
    "Jean Dupont",
    "Informatique",
    "L2",
    "978-1234567890"
);

library.addBook(textbook);

// Polymorphisme : même méthode, résultat différent
console.log(book.getInfo());      // Informations de base
console.log(textbook.getInfo());  // Informations enrichies
```

#### Exemple 3 : Recherche

```javascript
// Recherche simple
const results = library.searchBooks({ author: "Orwell" });

// Recherche combinée
const available = library.searchBooks({
    title: "Petit",
    available: true
});

// Statistiques
const stats = library.getStatistics();
console.log(`${stats.totalBooks} livres, ${stats.availableBooks} disponibles`);
```

---

**FIN DU RAPPORT**

*Document généré dans le cadre du Travail Pratique d'Algorithmique Orientée Objet - L2 LMD 2025-2026*


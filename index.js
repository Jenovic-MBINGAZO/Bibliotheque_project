// ==========================================
// GESTION DE BIBLIOTHÈQUE - SYSTÈME OOP
// ==========================================

// ====================
// CLASSE BOOK (BASE)
// ====================
/**
 * Classe Book - Représente un livre dans la bibliothèque
 * Encapsulation : Les propriétés sont privées (préfixe #)
 */
class Book {
    #title;
    #author;
    #isAvailable;
    #id;

    constructor(title, author, id = null) {
        this.#title = title;
        this.#author = author;
        this.#isAvailable = true; // Disponible par défaut
        this.#id = id || this.generateId();
    }

    // Méthodes d'accès (getters) - Encapsulation
    get title() {
        return this.#title;
    }

    get author() {
        return this.#author;
    }

    get isAvailable() {
        return this.#isAvailable;
    }

    get id() {
        return this.#id;
    }

    // Méthodes pour gérer la disponibilité
    borrow() {
        if (this.#isAvailable) {
            this.#isAvailable = false;
            return true;
        }
        return false;
    }

    returnBook() {
        this.#isAvailable = true;
    }

    // Génération d'ID unique
    generateId() {
        return 'BOOK_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    // Méthode polymorphe - peut être surchargée dans les classes filles
    getInfo() {
        return `Livre: "${this.#title}" par ${this.#author} - ${this.#isAvailable ? 'Disponible' : 'Emprunté'}`;
    }

    // Méthode statique pour rechercher par critères
    static search(books, criteria) {
        return books.filter(book => {
            return (
                (!criteria.title || book.title.toLowerCase().includes(criteria.title.toLowerCase())) &&
                (!criteria.author || book.author.toLowerCase().includes(criteria.author.toLowerCase())) &&
                (criteria.available === undefined || book.isAvailable === criteria.available)
            );
        });
    }
}

// ====================
// CLASSE TEXTBOOK (HÉRITAGE)
// ====================
/**
 * Classe TextBook - Hérite de Book
 * Illustre l'héritage et le polymorphisme
 */
class TextBook extends Book {
    #subject;
    #level;
    #isbn;

    constructor(title, author, subject, level, isbn, id = null) {
        super(title, author, id); // Appel du constructeur parent
        this.#subject = subject;
        this.#level = level;
        this.#isbn = isbn;
    }

    // Getters pour les nouvelles propriétés
    get subject() {
        return this.#subject;
    }

    get level() {
        return this.#level;
    }

    get isbn() {
        return this.#isbn;
    }

    // Polymorphisme : surcharge de la méthode getInfo()
    getInfo() {
        return `${super.getInfo()} | Matière: ${this.#subject}, Niveau: ${this.#level}, ISBN: ${this.#isbn}`;
    }

    // Méthode spécifique aux manuels scolaires
    getCategory() {
        return `Manuel scolaire - ${this.#subject} (${this.#level})`;
    }
}

// ====================
// CLASSE MEMBER
// ====================
/**
 * Classe Member - Représente un membre de la bibliothèque
 * Encapsulation : Propriétés privées
 */
class Member {
    #name;
    #id;
    #borrowedBooks;

    constructor(name, id = null) {
        this.#name = name;
        this.#id = id || this.generateId();
        this.#borrowedBooks = []; // Liste des livres empruntés
    }

    // Getters
    get name() {
        return this.#name;
    }

    get id() {
        return this.#id;
    }

    get borrowedBooks() {
        return [...this.#borrowedBooks]; // Retourne une copie pour l'encapsulation
    }

    // Génération d'ID unique
    generateId() {
        return 'MEMBER_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    // Emprunter un livre
    borrowBook(book) {
        if (!(book instanceof Book)) {
            throw new Error('L\'objet doit être une instance de Book');
        }
        
        if (book.borrow()) {
            this.#borrowedBooks.push(book);
            return true;
        }
        return false; // Livre non disponible
    }

    // Retourner un livre
    returnBook(book) {
        const index = this.#borrowedBooks.findIndex(b => b.id === book.id);
        if (index !== -1) {
            this.#borrowedBooks.splice(index, 1);
            book.returnBook();
            return true;
        }
        return false; // Le membre n'a pas emprunté ce livre
    }

    // Obtenir les informations du membre
    getInfo() {
        return `Membre: ${this.#name} (ID: ${this.#id}) - ${this.#borrowedBooks.length} livre(s) emprunté(s)`;
    }
}

// ====================
// CLASSE LIBRARY
// ====================
/**
 * Classe Library - Gère la bibliothèque entière
 * Centralise la gestion des livres et des membres
 */
class Library {
    #books;
    #members;
    #name;

    constructor(name = "Bibliothèque Centrale") {
        this.#name = name;
        this.#books = [];
        this.#members = [];
    }

    // Getters
    get name() {
        return this.#name;
    }

    get books() {
        return [...this.#books]; // Copie pour l'encapsulation
    }

    get members() {
        return [...this.#members]; // Copie pour l'encapsulation
    }

    // Ajouter un livre
    addBook(book) {
        if (!(book instanceof Book)) {
            throw new Error('L\'objet doit être une instance de Book ou d\'une classe héritée');
        }
        this.#books.push(book);
        return book;
    }

    // Enregistrer un nouveau membre
    registerMember(member) {
        if (!(member instanceof Member)) {
            throw new Error('L\'objet doit être une instance de Member');
        }
        
        // Vérifier si le membre existe déjà
        if (this.#members.find(m => m.id === member.id)) {
            throw new Error('Ce membre est déjà enregistré');
        }
        
        this.#members.push(member);
        return member;
    }

    // Rechercher des livres
    searchBooks(criteria = {}) {
        return Book.search(this.#books, criteria);
    }

    // Rechercher un livre par ID
    findBookById(id) {
        return this.#books.find(book => book.id === id);
    }

    // Rechercher un membre par ID
    findMemberById(id) {
        return this.#members.find(member => member.id === id);
    }

    // Rechercher un membre par nom
    findMemberByName(name) {
        return this.#members.filter(member => 
            member.name.toLowerCase().includes(name.toLowerCase())
        );
    }

    // Emprunter un livre (via la bibliothèque)
    borrowBook(memberId, bookId) {
        const member = this.findMemberById(memberId);
        const book = this.findBookById(bookId);

        if (!member) {
            throw new Error('Membre non trouvé');
        }
        if (!book) {
            throw new Error('Livre non trouvé');
        }

        return member.borrowBook(book);
    }

    // Retourner un livre (via la bibliothèque)
    returnBook(memberId, bookId) {
        const member = this.findMemberById(memberId);
        const book = this.findBookById(bookId);

        if (!member) {
            throw new Error('Membre non trouvé');
        }
        if (!book) {
            throw new Error('Livre non trouvé');
        }

        return member.returnBook(book);
    }

    // Obtenir les statistiques de la bibliothèque
    getStatistics() {
        const totalBooks = this.#books.length;
        const availableBooks = this.#books.filter(book => book.isAvailable).length;
        const borrowedBooks = totalBooks - availableBooks;
        const totalMembers = this.#members.length;
        const activeBorrowers = this.#members.filter(m => m.borrowedBooks.length > 0).length;

        return {
            totalBooks,
            availableBooks,
            borrowedBooks,
            totalMembers,
            activeBorrowers
        };
    }

    // Afficher un rapport complet
    generateReport() {
        const stats = this.getStatistics();
        let report = `\n=== RAPPORT DE LA ${this.#name.toUpperCase()} ===\n\n`;
        report += `STATISTIQUES:\n`;
        report += `   - Total de livres: ${stats.totalBooks}\n`;
        report += `   - Livres disponibles: ${stats.availableBooks}\n`;
        report += `   - Livres empruntés: ${stats.borrowedBooks}\n`;
        report += `   - Total de membres: ${stats.totalMembers}\n`;
        report += `   - Membres actifs: ${stats.activeBorrowers}\n\n`;

        report += `LISTE DES LIVRES:\n`;
        this.#books.forEach((book, index) => {
            report += `   ${index + 1}. ${book.getInfo()}\n`;
        });

        report += `\nLISTE DES MEMBRES:\n`;
        this.#members.forEach((member, index) => {
            report += `   ${index + 1}. ${member.getInfo()}\n`;
        });

        return report;
    }
}

// ====================
// EXPORT DES CLASSES
// ====================
// Pour utilisation dans Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Book, TextBook, Member, Library };
}

// Pour utilisation dans le navigateur
if (typeof window !== 'undefined') {
    window.Book = Book;
    window.TextBook = TextBook;
    window.Member = Member;
    window.Library = Library;
}


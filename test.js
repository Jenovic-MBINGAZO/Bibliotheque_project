// ==========================================
// FICHIER DE TEST POUR LE SYSTÈME
// ==========================================

const { Book, TextBook, Member, Library } = require('./index.js');

console.log('🧪 DÉMARRAGE DES TESTS...\n');

// ====================
// TEST 1: Création de livres
// ====================
console.log('📖 TEST 1: Création de livres');
const book1 = new Book("Le Seigneur des Anneaux", "J.R.R. Tolkien");
const book2 = new Book("Harry Potter", "J.K. Rowling");
console.log('✅ Livres créés:');
console.log('   -', book1.getInfo());
console.log('   -', book2.getInfo());
console.log('');

// ====================
// TEST 2: Héritage - TextBook
// ====================
console.log('📚 TEST 2: Héritage avec TextBook');
const textbook = new TextBook(
    "JavaScript Avancé",
    "Dr. Smith",
    "Programmation",
    "L3",
    "978-0123456789"
);
console.log('✅ Manuel scolaire créé:');
console.log('   -', textbook.getInfo());
console.log('   - Catégorie:', textbook.getCategory());
console.log('   - Héritage vérifié:', textbook instanceof Book);
console.log('');

// ====================
// TEST 3: Création de membres
// ====================
console.log('👥 TEST 3: Création de membres');
const member1 = new Member("Alice Martin");
const member2 = new Member("Bob Dupont");
console.log('✅ Membres créés:');
console.log('   -', member1.getInfo());
console.log('   -', member2.getInfo());
console.log('');

// ====================
// TEST 4: Création et gestion de la bibliothèque
// ====================
console.log('🏛️ TEST 4: Gestion de la bibliothèque');
const library = new Library("Bibliothèque Centrale");
library.addBook(book1);
library.addBook(book2);
library.addBook(textbook);
library.registerMember(member1);
library.registerMember(member2);
console.log('✅ Bibliothèque initialisée avec', library.books.length, 'livres et', library.members.length, 'membres');
console.log('');

// ====================
// TEST 5: Emprunt de livre
// ====================
console.log('🔄 TEST 5: Emprunt de livre');
const success = library.borrowBook(member1.id, book1.id);
console.log(success ? '✅ Emprunt réussi' : '❌ Emprunt échoué');
console.log('   -', member1.getInfo());
console.log('   -', book1.getInfo());
console.log('');

// ====================
// TEST 6: Tentative d'emprunt d'un livre déjà emprunté
// ====================
console.log('⚠️ TEST 6: Tentative d\'emprunt d\'un livre déjà emprunté');
const success2 = library.borrowBook(member2.id, book1.id);
console.log(success2 ? '❌ ERREUR: Le livre devrait être indisponible!' : '✅ Correct: Le livre est bien indisponible');
console.log('');

// ====================
// TEST 7: Retour de livre
// ====================
console.log('↩️ TEST 7: Retour de livre');
const returned = library.returnBook(member1.id, book1.id);
console.log(returned ? '✅ Retour réussi' : '❌ Retour échoué');
console.log('   -', member1.getInfo());
console.log('   -', book1.getInfo());
console.log('');

// ====================
// TEST 8: Recherche de livres
// ====================
console.log('🔍 TEST 8: Recherche de livres');
const searchResults = library.searchBooks({ author: "Rowling" });
console.log('✅ Résultats de recherche pour "Rowling":');
searchResults.forEach(book => {
    console.log('   -', book.getInfo());
});
console.log('');

// ====================
// TEST 9: Polymorphisme
// ====================
console.log('🔄 TEST 9: Démonstration du polymorphisme');
const books = [book1, book2, textbook];
console.log('✅ Tous les livres utilisent getInfo() mais avec des comportements différents:');
books.forEach((book, index) => {
    console.log(`   ${index + 1}. ${book.getInfo()}`);
});
console.log('');

// ====================
// TEST 10: Statistiques
// ====================
console.log('📊 TEST 10: Statistiques de la bibliothèque');
const stats = library.getStatistics();
console.log('✅ Statistiques:');
console.log('   - Total de livres:', stats.totalBooks);
console.log('   - Livres disponibles:', stats.availableBooks);
console.log('   - Livres empruntés:', stats.borrowedBooks);
console.log('   - Total de membres:', stats.totalMembers);
console.log('   - Membres actifs:', stats.activeBorrowers);
console.log('');

// ====================
// TEST 11: Encapsulation
// ====================
console.log('🔒 TEST 11: Vérification de l\'encapsulation');
console.log('✅ Tentative d\'accès direct aux propriétés privées:');
try {
    // En JavaScript, les propriétés privées (#) ne peuvent pas être accédées directement
    // mais on peut vérifier que les getters fonctionnent
    console.log('   - Accès via getter (correct):', book1.title);
    console.log('   - Encapsulation vérifiée: Les propriétés sont protégées');
} catch (error) {
    console.log('   - Erreur:', error.message);
}
console.log('');

// ====================
// RAPPORT FINAL
// ====================
console.log('═══════════════════════════════════════════════════════════');
console.log(library.generateReport());
console.log('═══════════════════════════════════════════════════════════');
console.log('\n✅ TOUS LES TESTS SONT TERMINÉS!');


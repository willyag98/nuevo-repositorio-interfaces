interface Book {
 title: string;
 author: string;
 pages: number;
 isbn: string;
}

function printBookInfo(book: Book) {
  console.log(`Title: ${book.title}`);
  console.log(`Author: ${book.author}`);
  console.log(`Pages: ${book.pages}`);
  console.log(`ISBN: ${book.isbn}`);
}
const book: Book = {
  title: 'Robin Hood',
  author: 'Howard Pyle', // Agrega el nombre del autor
  pages: 200, // Agrega el número de páginas
  isbn: '123-4567890123' // Agrega un ISBN válido
};


printBookInfo(book);
// Initial sample books
let books = [
  { title: "Atomic Habits", authorName: "James Clear", releaseYear: 2018, pages: 320 },
  { title: "Deep Work", authorName: "Cal Newport", releaseYear: 2016, pages: 296 },
  { title: "The 48 Laws of Power", authorName: "Robert Greene", releaseYear: 1998, pages: 452 }
];

// DOM elements
const bookList = document.getElementById("bookList");
const totalBooks = document.getElementById("totalBooks");
const authorInput = document.getElementById("authorInput");
const filterBtn = document.getElementById("filterBtn");
const clearFilterBtn = document.getElementById("clearFilterBtn");
const authorBooks = document.getElementById("authorBooks");
const addBookForm = document.getElementById("addBookForm");
const titleInput = document.getElementById("titleInput");
const authorNameInput = document.getElementById("authorNameInput");
const releaseYearInput = document.getElementById("releaseYearInput");
const totalPagesEl = document.getElementById("totalPages");

// Utility: render books into a list
function renderBooks(list, target) {
  target.innerHTML = "";
  list.forEach(book => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span><strong>${book.title}</strong> <small>by ${book.authorName}</small></span>
      <small>${book.releaseYear}</small>
    `;
    target.appendChild(li);
  });
}

// Utility: calculate total pages
function getTotalPages(arr) {
  return arr.reduce((sum, book) => sum + (book.pages || 0), 0);
}

// Show all books
function refreshAllBooks() {
  renderBooks(books, bookList);
  totalBooks.textContent = books.length;
  totalPagesEl.textContent = getTotalPages(books) + " pages";
}

// Filter books by author
function getBooksByAuthor(booksArr, author) {
  return booksArr.filter(b =>
    b.authorName.toLowerCase().includes(author.toLowerCase())
  );
}

// Sort callback
function sortByYear(book1, book2) {
  if (book1.releaseYear < book2.releaseYear) return -1;
  if (book1.releaseYear > book2.releaseYear) return 1;
  return 0;
}

// Event: filter
filterBtn.addEventListener("click", () => {
  const query = authorInput.value.trim();
  if (!query) return;

  let filtered = getBooksByAuthor(books, query);
  filtered.sort(sortByYear);
  renderBooks(filtered, authorBooks);

  if (filtered.length === 0) {
    authorBooks.innerHTML = `<li>No books found for "${query}"</li>`;
  }
});

// Event: clear filter
clearFilterBtn.addEventListener("click", () => {
  authorInput.value = "";
  authorBooks.innerHTML = "";
});

// Event: add book
addBookForm.addEventListener("submit", () => {
  const title = titleInput.value.trim();
  const authorName = authorNameInput.value.trim();
  const releaseYear = parseInt(releaseYearInput.value);

  if (!title || !authorName || isNaN(releaseYear)) return;

  const newBook = { title, authorName, releaseYear, pages: Math.floor(Math.random() * 500) + 100 };
  books.push(newBook);

  refreshAllBooks();
  addBookForm.reset();
});

// Initialize on load
refreshAllBooks();

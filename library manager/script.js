const library = [
  {
    title: 'Your Next Five Moves: Master the Art of Business Strategy',
    author: 'Patrick Bet-David and Greg Dinkin',
    about: 'A book on how to plan ahead',
    pages: 320,
  },

  {
    title: 'Choose Your Enemies Wisely: Business Planning for the Audacious Few',
    author: 'Patrick Bet-David',
    about:
      "A book that emphasizes the importance of identifying and understanding one's adversaries to succeed in the business world",
    pages: 304,
  },
  {
    title: 'The Embedded Entrepreneur',
    author: 'Arvid Kahl',
    about: 'A book focusing on how to build an audience-driven business',
    pages: 308,
  },
  {
    title: 'How to Be a Coffee Bean: 111 Life-Changing Ways to Create Positive Change',
    author: 'Jon Gordon',
    about: 'A book about effective ways to lead a coffee bean lifestyle',
    pages: 256,
  },
  {
    title: 'The Creative Mindset: Mastering the Six Skills That Empower Innovation',
    author: 'Jeff DeGraff and Staney DeGraff',
    about: 'A book on how to develop creativity and  innovation skills',
    pages: 168,
  },
  {
    title: 'Rich Dad Poor Dad',
    author: 'Robert Kiyosaki and Sharon Lechter',
    about: 'A book about financial literacy, financial independence, and building wealth. ',
    pages: 336,
  },
  {
    title: 'Zero to Sold',
    author: 'Arvid Kahl',
    about: 'A book on how to bootstrap a business',
    pages: 500,
  },
  {
    title: "Your Next Five Moves: Master the Art of Business Strategy",
    author: "Patrick Bet-David and Greg Dinkin",
    about: "A book on how to plan ahead",
    pages: 320
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    about: "How tiny changes make a big difference",
    pages: 288
  },
  {
    title: "Clear Thinking",
    author: "Shane Parrish",
    about: "How to think better and avoid mental traps",
    pages: 304
  }
];

// Functions
function getBookInformation(catalog) {
  return catalog.map(book => `${book.title} by ${book.author}`);
}

function getBooksByAuthor(books, authorName) {
  return books.filter(book => book.author.toLowerCase() === authorName.toLowerCase());
}

function getTotalPages(books) {
  return books.reduce((total, book) => total + book.pages, 0);
}

// DOM elements
const bookList = document.getElementById("bookList");
const authorInput = document.getElementById("authorInput");
const filterBtn = document.getElementById("filterBtn");
const authorBooks = document.getElementById("authorBooks");
const totalPagesEl = document.getElementById("totalPages");

// Display all books
function displayBooks() {
  bookList.innerHTML = "";
  getBookInformation(library).forEach(info => {
    let li = document.createElement("li");
    li.textContent = info;
    bookList.appendChild(li);
  });
}

// Display books by author
function displayBooksByAuthor() {
  const name = authorInput.value.trim();
  authorBooks.innerHTML = "";

  if (name === "") {
    authorBooks.innerHTML = "<li>Please enter an author name.</li>";
    return;
  }

  const results = getBooksByAuthor(library, name);
  if (results.length === 0) {
    authorBooks.innerHTML = `<li>No books found by "${name}".</li>`;
  } else {
    results.forEach(book => {
      let li = document.createElement("li");
      li.textContent = `${book.title} by ${book.author}`;
      authorBooks.appendChild(li);
    });
  }
}

// Show total pages
function displayTotalPages() {
  totalPagesEl.textContent = getTotalPages(library);
}

// Event listener
filterBtn.addEventListener("click", displayBooksByAuthor);

// Initialize
displayBooks();
displayTotalPages();
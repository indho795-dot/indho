      // ====== Classes ======
class Book {
  constructor(title, author, year) {
    this.title = title;
    this.author = author;
    this.year = year;
  }

  getDetails() {
    return `${this.title} by ${this.author}, published in ${this.year}`;
  }
}

class EBook extends Book {
  constructor(title, author, year, fileSize) {
    super(title, author, year);
    this.fileSize = fileSize;
  }

  getDetails() {
    return `${this.title} by ${this.author}, published in ${this.year} | File size: ${this.fileSize} MB`;
  }
}

// ====== DOM Elements ======
const form = document.getElementById("bookForm");
const bookType = document.getElementById("bookType");
const fileSizeBox = document.getElementById("fileSizeBox");
const library = document.getElementById("libraryBooks");

const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const yearInput = document.getElementById("year");
const fileSizeInput = document.getElementById("fileSize");

// ====== Show / Hide File Size ======
bookType.addEventListener("change", () => {
  fileSizeBox.style.display = bookType.value === "EBook" ? "block" : "none";
});

// ====== Display Book ======
function displayBook(book) {
  const div = document.createElement("div");
  div.textContent = book.getDetails();
  library.appendChild(div);
}

// ====== Form Submit ======
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = titleInput.value.trim();
  const author = authorInput.value.trim();
  const year = yearInput.value.trim();

  if (!title || !author || !year) {
    alert("Fadlan dhammaan xogta buuxi");
    return;
  }

  if (bookType.value === "Book") {
    const book = new Book(title, author, year);
    displayBook(book);
  } else {
    const size = fileSizeInput.value || "0";
    const ebook = new EBook(title, author, year, size);
    displayBook(ebook);
  }

  form.reset();
  fileSizeBox.style.display = "none";
});
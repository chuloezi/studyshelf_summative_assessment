// Page elements
const searchForm = document.getElementById("searchForm");
const searchButton = searchForm.querySelector("button[type='submit']");
const searchInput = document.getElementById("searchInput");
const message = document.getElementById("message");
const results = document.getElementById("results");
const controls = document.getElementById("controls");
const resultsHeading = document.getElementById("resultsHeading");
const resultsCount = document.getElementById("resultsCount");
const yearFilter = document.getElementById("yearFilter");
const sortSelect = document.getElementById("sortSelect");
const savedBooksContainer = document.getElementById("savedBooks");
const savedMessage = document.getElementById("savedMessage");
const savedCount = document.getElementById("savedCount");
const clearShelfButton = document.getElementById("clearShelfButton");
const topicButtons = document.querySelectorAll(".topic-button");

let searchResults = [];
let savedBooks = JSON.parse(localStorage.getItem("studyshelfBooks")) || [];

// Page events
searchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  searchBooks();
});

yearFilter.addEventListener("change", showFilteredBooks);
sortSelect.addEventListener("change", showFilteredBooks);
clearShelfButton.addEventListener("click", clearShelf);

topicButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    searchInput.value = button.textContent.trim();
    searchBooks();
  });
});

// Search and API functions
async function searchBooks() {
  const query = searchInput.value.trim();

  if (query === "") {
    showMessage("Please enter a book title, author, or subject.");
    return;
  }

  yearFilter.value = "0";
  sortSelect.value = "relevance";

  showMessage("Searching for books...");
  searchButton.disabled = true;
  searchButton.textContent = "Searching...";

  results.innerHTML = "";
  resultsCount.textContent = "";
  controls.classList.add("hidden");
  resultsHeading.classList.add("hidden");

  try {
    const url =
      "https://openlibrary.org/search.json?q=" +
      encodeURIComponent(query) +
      "&limit=24";

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("The book request was unsuccessful.");
    }

    const data = await response.json();

    if (!data.docs || data.docs.length === 0) {
      showMessage(
        "No books were found. Try a shorter title or a more general subject."
      );
      return;
    }

    searchResults = data.docs.map(makeSimpleBookObject);

    showMessage("");
    controls.classList.remove("hidden");
    resultsHeading.classList.remove("hidden");
    showFilteredBooks();
  } catch (error) {
    console.error(error);
    showMessage(
      "Sorry, StudyShelf could not load the books right now. Please try again."
    );
  } finally {
    searchButton.disabled = false;
    searchButton.textContent = "Search";
  }
}

function makeSimpleBookObject(book) {
  let coverImage = "";

  if (book.cover_i) {
    coverImage =
      "https://covers.openlibrary.org/b/id/" +
      book.cover_i +
      "-M.jpg";
  }

  let detailsLink = "#";

  if (book.key) {
    detailsLink = "https://openlibrary.org" + book.key;
  }

  return {
    id: book.key || book.title,
    title: book.title || "Title unavailable",
    authors: book.author_name
      ? book.author_name.join(", ")
      : "Author unavailable",
    publishedDate: book.first_publish_year
      ? String(book.first_publish_year)
      : "Date unavailable",
    year: book.first_publish_year || 0,
    description: makeBookDescription(book),
    image: coverImage,
    previewLink: detailsLink
  };
}

function makeBookDescription(book) {
  if (book.subject && book.subject.length > 0) {
    const subjects = book.subject.slice(0, 3).join(", ");
    return "Subjects: " + subjects;
  }

  return "More information is available on Open Library.";
}

// Display and filtering functions
function showFilteredBooks() {
  const chosenYear = Number(yearFilter.value);
  const chosenSort = sortSelect.value;

  let booksToShow = searchResults.filter(function (book) {
    return chosenYear === 0 || book.year >= chosenYear;
  });

  booksToShow = [...booksToShow];

  if (chosenSort === "newest") {
    booksToShow.sort(function (a, b) {
      return b.year - a.year;
    });
  } else if (chosenSort === "oldest") {
    booksToShow.sort(function (a, b) {
      if (a.year === 0) return 1;
      if (b.year === 0) return -1;
      return a.year - b.year;
    });
  } else if (chosenSort === "title") {
    booksToShow.sort(function (a, b) {
      return a.title.localeCompare(b.title);
    });
  }

  resultsCount.textContent =
    booksToShow.length === 1
      ? "1 book found"
      : booksToShow.length + " books found";

  displayBooks(booksToShow, results, false);

  if (booksToShow.length === 0) {
    results.innerHTML =
      '<p class="empty-message">No books match this year filter.</p>';
  }
}

function displayBooks(books, container, isSavedSection) {
  container.innerHTML = "";

  books.forEach(function (book) {
    const card = document.createElement("article");
    card.className = "book-card";

    const imageHtml = book.image
      ? `<img src="${escapeHtml(book.image)}" alt="Cover of ${escapeHtml(book.title)}">`
      : `<div class="book-placeholder" aria-label="No cover available">No cover available</div>`;

    const actionButton = isSavedSection
      ? `<button class="remove-button" data-remove-id="${escapeHtml(book.id)}">Remove</button>`
      : `<button data-save-id="${escapeHtml(book.id)}">Save Book</button>`;

    card.innerHTML = `
      ${imageHtml}
      <h3>${escapeHtml(book.title)}</h3>
      <p><strong>Author:</strong> ${escapeHtml(book.authors)}</p>
      <p><strong>Published:</strong> ${escapeHtml(book.publishedDate)}</p>
      <p class="book-description">${escapeHtml(book.description)}</p>

      <div class="card-buttons">
        <a
          href="${escapeHtml(book.previewLink)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          View Details
        </a>
        ${actionButton}
      </div>
    `;

    const image = card.querySelector("img");

    if (image) {
      image.addEventListener("error", function () {
        const placeholder = document.createElement("div");
        placeholder.className = "book-placeholder";
        placeholder.textContent = "No cover available";
        image.replaceWith(placeholder);
      });
    }

    container.appendChild(card);
  });

  addBookButtonEvents();
}

function addBookButtonEvents() {
  document.querySelectorAll("[data-save-id]").forEach(function (button) {
    button.addEventListener("click", function () {
      saveBook(button.dataset.saveId);
    });
  });

  document.querySelectorAll("[data-remove-id]").forEach(function (button) {
    button.addEventListener("click", function () {
      removeBook(button.dataset.removeId);
    });
  });
}

// Saved shelf functions
function saveBook(bookId) {
  const selectedBook = searchResults.find(function (book) {
    return book.id === bookId;
  });

  const alreadySaved = savedBooks.some(function (book) {
    return book.id === bookId;
  });

  if (alreadySaved) {
    showMessage("You have already saved this book.");
    return;
  }

  if (selectedBook) {
    savedBooks.push(selectedBook);
    updateSavedBooks();

    showMessage(
      '"' + selectedBook.title + '" was added to your study shelf.'
    );
  }
}

function removeBook(bookId) {
  const removedBook = savedBooks.find(function (book) {
    return book.id === bookId;
  });

  savedBooks = savedBooks.filter(function (book) {
    return book.id !== bookId;
  });

  updateSavedBooks();

  if (removedBook) {
    showMessage(
      '"' + removedBook.title + '" was removed from your study shelf.'
    );
  }
}

function clearShelf() {
  if (savedBooks.length === 0) {
    return;
  }

  const shouldClear = window.confirm(
    "Are you sure you want to remove all saved books?"
  );

  if (shouldClear) {
    savedBooks = [];
    updateSavedBooks();
    showMessage("Your study shelf has been cleared.");
  }
}

function updateSavedBooks() {
  localStorage.setItem("studyshelfBooks", JSON.stringify(savedBooks));

  if (savedBooks.length === 0) {
    savedCount.textContent = "Books you have saved for later.";
    savedMessage.classList.remove("hidden");
    savedBooksContainer.innerHTML = "";
    clearShelfButton.classList.add("hidden");
  } else {
    savedCount.textContent =
      savedBooks.length === 1
        ? "1 book saved"
        : savedBooks.length + " books saved";

    savedMessage.classList.add("hidden");
    clearShelfButton.classList.remove("hidden");
    displayBooks(savedBooks, savedBooksContainer, true);
  }
}

// Small helper functions
function showMessage(text) {
  message.textContent = text;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

updateSavedBooks();

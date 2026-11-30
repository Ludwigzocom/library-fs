const getData = async (url) => {
  const response = await fetch(url);
  const data = await response.json();
  return data;
};

const updatePages = async (id, pages) => {
  const response = await fetch('/api/books/' + id, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pages: Number(pages) })
  });
  if (response.ok) {
    showBooks();
  }
};

const deleteBook = async (id) => {
  const response = await fetch('/api/books/' + id, {
    method: 'DELETE'
  });
  if (response.ok) {
    showBooks();
  }
};

const createBook = (book) => {
  const card = document.createElement('article');

  const title = document.createElement('h2');
  title.textContent = book.title;

  const info = document.createElement('p');
  info.textContent = book.author + ' · ' + book.genre;

  const pagesInput = document.createElement('input');
  pagesInput.type = 'number';
  pagesInput.value = book.pages;

  const saveButton = document.createElement('button');
  saveButton.textContent = 'Spara sidor';
  saveButton.addEventListener('click', () => {
    updatePages(book.id, pagesInput.value);
  });

  const deleteButton = document.createElement('button');
  deleteButton.textContent = 'Ta bort';
  deleteButton.addEventListener('click', () => {
    deleteBook(book.id);
  });

  card.append(title, info, pagesInput, saveButton, deleteButton);
  return card;
};

const showBooks = async () => {
  const booksElement = document.querySelector('#books');
  const books = await getData('/api/books');
  const cards = books.map(createBook);
  booksElement.textContent = '';
  booksElement.append(...cards);
};

const createOption = (item) => {
  const option = document.createElement('option');
  option.value = item.id;
  option.textContent = item.name;
  return option;
};

const showOptions = async (url, selector) => {
  const select = document.querySelector(selector);
  const items = await getData(url);
  select.append(...items.map(createOption));
};

const bookForm = document.querySelector('#book-form');
bookForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const book = {
    title: document.querySelector('#title').value,
    pages: Number(document.querySelector('#pages').value),
    authorId: Number(document.querySelector('#author').value),
    genreId: Number(document.querySelector('#genre').value)
  };
  const response = await fetch('/api/books', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(book)
  });
  const data = await response.json();
  const message = document.querySelector('#message');
  if (response.ok) {
    message.textContent = data.title + ' har lagts till.';
    bookForm.reset();
    showBooks();
  } else {
    message.textContent = data.error;
  }
});

showBooks();
showOptions('/api/authors', '#author');
showOptions('/api/genres', '#genre');

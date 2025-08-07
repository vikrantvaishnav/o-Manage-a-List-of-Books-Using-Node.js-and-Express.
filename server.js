import express from 'express';

const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// In-memory "database" for books
let books = [
  { id: '1', title: 'The Hitchhiker\'s Guide to the Galaxy', author: 'Douglas Adams' },
  { id: '2', title: '1984', author: 'George Orwell' },
  { id: '3', title: 'Pride and Prejudice', author: 'Jane Austen' },
];

// Helper to generate a unique ID
const generateId = () => {
  const maxId = books.length > 0
    ? Math.max(...books.map(book => Number(book.id)))
    : 0;
  return String(maxId + 1);
};

// GET all books
app.get('/books', (req, res) => {
  res.json(books);
});

// GET a single book by ID
app.get('/books/:id', (req, res) => {
  const { id } = req.params;
  const book = books.find(b => b.id === id);

  if (book) {
    res.json(book);
  } else {
    res.status(404).send('Book not found');
  }
});

// POST a new book
app.post('/books', (req, res) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).send('Title and author are required');
  }

  const newBook = {
    id: generateId(),
    title,
    author,
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT (update) a book by ID
app.put('/books/:id', (req, res) => {
  const { id } = req.params;
  const { title, author } = req.body;

  const bookIndex = books.findIndex(b => b.id === id);

  if (bookIndex !== -1) {
    if (!title && !author) {
      return res.status(400).send('At least one field (title or author) is required for update');
    }

    books[bookIndex] = {
      ...books[bookIndex],
      title: title || books[bookIndex].title,
      author: author || books[bookIndex].author,
    };
    res.json(books[bookIndex]);
  } else {
    res.status(404).send('Book not found');
  }
});

// DELETE a book by ID
app.delete('/books/:id', (req, res) => {
  const { id } = req.params;
  const initialLength = books.length;
  books = books.filter(b => b.id !== id);

  if (books.length < initialLength) {
    res.status(204).send(); // No Content
  } else {
    res.status(404).send('Book not found');
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
